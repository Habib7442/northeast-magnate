# DATABASE.md — Shared Supabase Schema

One database for both projects:
- **Website + Track my loan** (this repo): verifies tracking links, shows customer-facing loan data, accepts document uploads.
- **Admin panel** (separate repo): staff, leads, follow-ups, attendance, field visits, GPS.

All tables are listed here so both projects agree. This repo only needs the **customer policies** (§4). Staff policies are written in the admin project, but the helper functions below are shared.

Manage the schema with Supabase CLI migrations. Generate types with `supabase gen types typescript`.

## 1. Helper functions

```sql
-- Clerk user id from the JWT
create or replace function public.clerk_uid() returns text
language sql stable as $$ select nullif(auth.jwt()->>'sub','') $$;

-- App role from the custom Clerk claim (NOT 'role', which Supabase reserves)
create or replace function public.app_role() returns text
language sql stable as $$ select coalesce(auth.jwt()->>'app_role','') $$;

create or replace function public.is_staff() returns boolean
language sql stable as $$ select public.app_role() in ('admin','employee','field') $$;

create or replace function public.is_admin() returns boolean
language sql stable as $$ select public.app_role() = 'admin' $$;

-- customer id of the signed-in customer
create or replace function public.my_customer_id() returns uuid
language sql stable security definer set search_path = public as $$
  select id from customers where clerk_user_id = public.clerk_uid() limit 1
$$;
```

## 2. Enums

```sql
create type loan_type as enum ('home_loan','loan_against_property','business_loan','personal_loan','car_loan','vehicle_refinance','education_loan','construction_equipment_loan','home_loan_takeover','lap_takeover','balance_transfer','other');
create type application_status as enum ('enquiry','collecting_documents','submitted_to_lender','under_review','sanctioned','disbursed','closed','rejected');
create type document_status as enum ('pending','uploaded','verified','rejected');
create type lead_source as enum ('website','tracking','walk_in','referral','field','phone','whatsapp','other');
create type staff_role as enum ('admin','employee','field');
```

**`loan_type` and the website.** The website's form values are the enum names with `-` instead of `_` (`home-loan` → `home_loan`), plus `other` ("Not sure yet"). The enquiry API maps them before inserting into `enquiries.loan_type`.

| Enum value | Website | Added in |
|---|---|---|
| `home_loan`, `loan_against_property`, `business_loan`, `personal_loan`, `car_loan` | `/loans/{slug}` | initial schema |
| `vehicle_refinance` | `/loans/vehicle-refinance` | `20261222000000_add_vehicle_refinance_loan_type.sql` |
| `education_loan` | `/loans/education-loan` | `20261223000000_add_education_equipment_takeover_loan_types.sql` |
| `construction_equipment_loan` | `/loans/construction-equipment-loan` | same |
| `home_loan_takeover` | `/loans/existing-loan?tab=home` (takeover, top-up, ROI review), and the "Balance Transfer / Takeover" form option | same |
| `lap_takeover` | `/loans/existing-loan?tab=lap` | same |
| `balance_transfer` | **No longer used by the website.** Kept only for existing rows; `/loans/balance-transfer` 301-redirects to `/loans/existing-loan`. Staff can re-file old rows as `home_loan_takeover` / `lap_takeover`. | initial schema |
| `other` | "Not sure yet" / "General question" | initial schema |

Postgres can't drop an enum value, and new values can't be used in the transaction that adds them, so each enum change is its own migration (`alter type … add value if not exists`). The admin project must apply the same migrations.

## 3. Tables

```sql
-- Staff (admin project manages this)
create table staff (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text unique not null,
  full_name text not null,
  phone text,
  role staff_role not null,
  branch text,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Customers (borrowers)
create table customers (
  id uuid primary key default gen_random_uuid(),
  clerk_user_id text unique,            -- set only if the customer uses Google sign-in
  full_name text not null,
  phone text not null,                  -- E.164 +91XXXXXXXXXX
  email text,                           -- used to match Google sign-in (verified email)
  dob_hash text,                        -- sha256(DDMMYYYY + pepper): tracking-link identity check
  pan_last4_hash text,                  -- sha256(UPPER(last4) + pepper): fallback identity check
  city text,
  employment_type text,                 -- salaried | self_employed | business | other
  assigned_staff_id uuid references staff(id),
  consent_at timestamptz,
  consent_ip_hash text,
  deletion_requested_at timestamptz,
  created_by_staff_id uuid references staff(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index customers_phone_key on customers(phone);

-- Website enquiries (raw, before becoming a lead/customer)
create table enquiries (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text not null,
  city text,
  loan_type loan_type,
  approx_amount numeric(14,2),
  preferred_time text,                  -- loan-page form: Morning | Afternoon | Evening
  -- callback ("Call me now") | appointment ("Book an appointment") | application (loan-page form) | general (contact page)
  enquiry_type text not null default 'general'
    check (enquiry_type in ('callback','appointment','application','general')),
  preferred_date date,                  -- appointments: next 14 days, never a Sunday (checked by the API)
  preferred_slot text                   -- appointments: '10-12' | '12-14' | '14-16' | '16-19' (IST)
    check (preferred_slot is null or preferred_slot in ('10-12','12-14','14-16','16-19')),
  meeting_type text                     -- appointments: 'phone' | 'office' | 'visit' (home/shop)
    check (meeting_type is null or meeting_type in ('phone','office','visit')),
  message text,
  page_path text,
  utm jsonb,
  consent_at timestamptz not null,
  ip_hash text,
  status text not null default 'new',   -- new | contacted | converted | spam
  converted_customer_id uuid references customers(id),
  created_at timestamptz not null default now(),
  check (enquiry_type <> 'appointment'
         or (preferred_date is not null and preferred_slot is not null and meeting_type is not null))
);
create index enquiries_type_status_idx on enquiries (enquiry_type, status, created_at desc);
create index enquiries_appointment_date_idx on enquiries (preferred_date) where enquiry_type = 'appointment';
-- Migration: supabase/migrations/20261223120000_enquiries_consultation_fields.sql

-- Complaints from the /grievance form. Inserted only by the server (POST /api/grievance).
create table grievances (
  id uuid primary key default gen_random_uuid(),
  reference_no text not null unique,    -- set by a trigger: NM-G-2026-0001; restarts every year (IST)
  name text not null check (char_length(name) between 2 and 80),
  mobile text not null,
  email text check (char_length(email) <= 254),
  type text not null
    check (type in ('service','fees_refunds','privacy','wrong_information','bank','other')),
  reference text check (char_length(reference) <= 60),   -- loan or application reference, as typed
  message text not null check (char_length(message) between 1 and 2000),   -- Aadhaar / PAN / card numbers masked by the API
  status text not null default 'open'
    check (status in ('open','in_progress','resolved','closed')),
  consent_at timestamptz not null,
  created_at timestamptz not null default now(),
  acknowledged_at timestamptz,
  resolved_at timestamptz,
  response text                         -- the written reply given to the customer
);
create index grievances_status_idx on grievances (status, created_at);

-- Last complaint number used in each year. Only the trigger set_grievance_reference() writes it.
create table grievance_counters (
  year int primary key,
  last_number int not null
);
-- Migration (with the trigger): supabase/migrations/20261225120000_grievances.sql

-- Lenders (banks / NBFCs)
create table lenders (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  type text,                            -- bank | nbfc | hfc
  logo_path text,
  show_on_website boolean not null default false,
  is_active boolean not null default true
);

-- Loan applications (also used as prospect/lead pipeline by staff)
create table loan_applications (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id) on delete restrict,
  loan_type loan_type not null,
  requested_amount numeric(14,2),
  lender_id uuid references lenders(id),
  status application_status not null default 'enquiry',
  status_note_public text,              -- shown to the customer (plain words)
  logged_in_amount numeric(14,2),       -- INTERNAL (staff only)
  logged_in_at date,                    -- INTERNAL
  sanctioned_amount numeric(14,2),
  disbursed_amount numeric(14,2),
  disbursed_at date,
  internal_remarks text,                -- INTERNAL
  source lead_source not null default 'website',
  assigned_staff_id uuid references staff(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Status history (for the timeline)
create table application_status_history (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references loan_applications(id) on delete cascade,
  status application_status not null,
  note_public text,
  changed_by_staff_id uuid references staff(id),
  created_at timestamptz not null default now()
);

-- Required documents per application
create table document_requirements (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references loan_applications(id) on delete cascade,
  name text not null,                   -- e.g. "PAN card"
  description text,
  is_required boolean not null default true,
  sort_order int not null default 0
);

-- Uploaded documents
create table documents (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references loan_applications(id) on delete cascade,
  requirement_id uuid references document_requirements(id) on delete set null,
  customer_id uuid not null references customers(id),
  storage_path text not null,           -- private bucket path
  original_name text,
  mime_type text not null,
  size_bytes int not null,
  status document_status not null default 'uploaded',
  rejection_reason text,                -- shown to customer
  uploaded_by text not null,            -- 'customer' | 'staff'
  uploaded_by_staff_id uuid references staff(id),
  verified_by_staff_id uuid references staff(id),
  created_at timestamptz not null default now()
);

-- Tracking links (created/sent/revoked by the admin project; verified by this repo)
create table tracking_links (
  id uuid primary key default gen_random_uuid(),
  application_id uuid not null references loan_applications(id) on delete cascade,
  customer_id uuid not null references customers(id) on delete cascade,
  token_hash text not null unique,      -- sha256(token + pepper); raw token never stored
  check_method text not null default 'dob',  -- 'dob' | 'pan_last4'
  failed_attempts int not null default 0,
  locked_at timestamptz,
  expires_at timestamptz not null default now() + interval '90 days',
  revoked_at timestamptz,
  created_by_staff_id uuid references staff(id),
  last_used_at timestamptz,
  created_at timestamptz not null default now()
);
create index on tracking_links (application_id);

-- Sessions created after a successful identity check
create table tracking_sessions (
  id uuid primary key default gen_random_uuid(),
  session_hash text not null unique,    -- sha256(cookie value + pepper)
  tracking_link_id uuid not null references tracking_links(id) on delete cascade,
  expires_at timestamptz not null,
  ip_hash text,
  user_agent text,
  created_at timestamptz not null default now()
);

-- ===== Admin-project tables (listed for completeness) =====
create table follow_ups (
  id uuid primary key default gen_random_uuid(),
  application_id uuid references loan_applications(id) on delete cascade,
  customer_id uuid references customers(id),
  staff_id uuid not null references staff(id),
  type text not null,                   -- call | meeting | visit | whatsapp
  remark text,
  next_follow_up_at timestamptz,
  created_at timestamptz not null default now()
);

create table attendance (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid not null references staff(id),
  work_date date not null,
  punch_in_at timestamptz,
  punch_in_lat double precision, punch_in_lng double precision,
  punch_out_at timestamptz,
  punch_out_lat double precision, punch_out_lng double precision,
  auto_closed boolean not null default false,
  unique (staff_id, work_date)
);

create table field_visits (
  id uuid primary key default gen_random_uuid(),
  staff_id uuid not null references staff(id),
  customer_id uuid references customers(id),
  application_id uuid references loan_applications(id),
  visited_at timestamptz not null default now(),
  lat double precision not null, lng double precision not null, accuracy_m real,
  address_text text,
  purpose text,                         -- meeting | document_collection | follow_up | new_prospect
  outcome text,
  documents_collected text[],
  documents_pending text[],
  photo_paths text[]
);

create table location_pings (
  id bigint generated always as identity primary key,
  staff_id uuid not null references staff(id),
  captured_at timestamptz not null,
  lat double precision not null, lng double precision not null, accuracy_m real,
  source text not null                  -- punch_in | visit | punch_out | background
);
create index on location_pings (staff_id, captured_at);

create table audit_logs (
  id bigint generated always as identity primary key,
  actor_clerk_id text,
  actor_role text,
  action text not null,                 -- document.upload | document.view | document.delete | application.update | export ...
  entity text not null,
  entity_id text,
  meta jsonb,
  created_at timestamptz not null default now()
);

create table deletion_requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid not null references customers(id),
  requested_at timestamptz not null default now(),
  resolved_at timestamptz,
  resolution text
);
```

Add `updated_at` triggers on `customers` and `loan_applications`.

## 4. Row-level security: customer side (this repo)

Two kinds of customer access:
- **Google-signed-in customers** have a Clerk JWT, so the RLS policies below apply.
- **Tracking-link customers** have no JWT. Their reads happen on the server with the service role, filtered by `getTrackedAccess()` (TECH.md §4), returning whitelisted fields only. The `customer_applications` view and the `get_my_advisor()` function define which fields are safe; reuse the same field lists in the server DTOs.

```sql
alter table customers enable row level security;
alter table enquiries enable row level security;
alter table grievances enable row level security;
alter table grievance_counters enable row level security;
-- grievances / grievance_counters: NO policies, and all privileges revoked from anon and
-- authenticated. Only server code (service role) touches them.
alter table lenders enable row level security;
alter table loan_applications enable row level security;
alter table application_status_history enable row level security;
alter table document_requirements enable row level security;
alter table documents enable row level security;
alter table follow_ups enable row level security;
alter table attendance enable row level security;
alter table field_visits enable row level security;
alter table location_pings enable row level security;
alter table audit_logs enable row level security;
alter table deletion_requests enable row level security;
alter table tracking_links enable row level security;
alter table tracking_sessions enable row level security;
-- tracking_links / tracking_sessions: NO policies for anon or authenticated.
-- Only server code (service role) touches them.
alter table staff enable row level security;

-- Customers: read + update own row (limited columns enforced via a view or server action)
create policy cust_select_self on customers for select
  using (clerk_user_id = clerk_uid());
create policy cust_update_self on customers for update
  using (clerk_user_id = clerk_uid()) with check (clerk_user_id = clerk_uid());

-- Enquiries: NO anon/customer policies. Inserted only by server (service role).

-- Lenders: public can read the ones flagged for the website
create policy lenders_public on lenders for select using (show_on_website and is_active);

-- Applications: customer reads own (internal columns hidden via view below)
create policy app_select_own on loan_applications for select
  using (customer_id = my_customer_id());

create policy hist_select_own on application_status_history for select
  using (application_id in (select id from loan_applications where customer_id = my_customer_id()));

create policy req_select_own on document_requirements for select
  using (application_id in (select id from loan_applications where customer_id = my_customer_id()));

create policy doc_select_own on documents for select
  using (customer_id = my_customer_id());
-- Inserts/deletes of documents go through server routes (service role) after ownership checks.

create policy del_insert_own on deletion_requests for insert
  with check (customer_id = my_customer_id());
```

**Hide internal columns from customers.** Customers must never query `loan_applications` directly from the browser. Create a view and use it on the tracking pages:

```sql
create view customer_applications with (security_invoker = true) as
select id, customer_id, loan_type, requested_amount, lender_id, status, status_note_public,
       sanctioned_amount, disbursed_amount, disbursed_at, assigned_staff_id, created_at, updated_at
from loan_applications;
```

Also revoke column privileges on `logged_in_amount`, `logged_in_at` and `internal_remarks` from the `authenticated` role, and grant them back only through staff-side functions in the admin project (or rely on the admin project's server-side access).

Advisor info for the tracking pages: expose only `staff.full_name` (first name) and a work phone through a `security definer` function `get_my_advisor()` that returns those two fields for the signed-in customer's assigned staff. No direct `select` on `staff` for customers.

## 5. Storage

- Bucket `customer-documents`: **private**. No storage policies for anon or authenticated users. All access goes through server routes using signed URLs (TECH.md §5).
- Bucket `field-photos` (admin project): private.
- Bucket `public-assets`: public, only for lender logos marked `show_on_website`.

## 6. RLS test (must pass before launch)

Write a script (`scripts/rls-test.ts`) that:
1. Signs in as customer A and tries to select customer B's application, documents and requirements → expects 0 rows.
2. As customer A, selects `internal_remarks` / `logged_in_amount` → expects a permission error.
3. As anon, inserts into `enquiries` or `grievances`, or selects from `grievances` → expects an error.
4. As anon, lists the `customer-documents` bucket → expects an error.
5. As anon and as a customer, selects from `tracking_links` / `tracking_sessions` → expects 0 rows or an error.
6. Calls `/api/track/verify` with a wrong DOB 5 times → the link locks; the 6th attempt with the correct DOB still fails.
7. With a valid tracking session for application A, requests an upload URL for application B → expects 403.
