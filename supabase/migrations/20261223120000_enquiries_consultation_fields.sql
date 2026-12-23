-- Free consultation (/free-consultation and the home band) sends two kinds of
-- enquiry: an instant call back and a booked appointment. The loan-page and
-- contact forms send 'application' and 'general'.
--   enquiry_type    callback | appointment | application | general
--   preferred_date  appointments only: the day chosen (next 14 days, never a Sunday)
--   preferred_slot  appointments only: '10-12' | '12-14' | '14-16' | '16-19' (24-hour, IST)
--   meeting_type    appointments only: 'phone' | 'office' | 'visit' (home or shop visit)
-- Rows are still inserted only by the website's server with the service role:
-- no new RLS policy (enquiries has none for anon or customers).
-- The admin project must receive this migration too (docs/TECH.md §9).

alter table public.enquiries
  add column if not exists enquiry_type text not null default 'general',
  add column if not exists preferred_date date,
  add column if not exists preferred_slot text,
  add column if not exists meeting_type text;

alter table public.enquiries
  add constraint enquiries_enquiry_type_check
    check (enquiry_type in ('callback', 'appointment', 'application', 'general')),
  add constraint enquiries_preferred_slot_check
    check (preferred_slot is null or preferred_slot in ('10-12', '12-14', '14-16', '16-19')),
  add constraint enquiries_meeting_type_check
    check (meeting_type is null or meeting_type in ('phone', 'office', 'visit')),
  -- An appointment always has its date, slot and meeting type.
  add constraint enquiries_appointment_fields_check
    check (
      enquiry_type <> 'appointment'
      or (preferred_date is not null and preferred_slot is not null and meeting_type is not null)
    );

-- Staff work through new call backs and upcoming appointments first.
create index if not exists enquiries_type_status_idx on public.enquiries (enquiry_type, status, created_at desc);
create index if not exists enquiries_appointment_date_idx on public.enquiries (preferred_date)
  where enquiry_type = 'appointment';
