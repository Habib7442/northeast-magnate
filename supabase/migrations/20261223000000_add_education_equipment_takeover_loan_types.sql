-- Adds the new loan types to the shared loan_type enum:
--   education_loan               → /loans/education-loan
--   construction_equipment_loan  → /loans/construction-equipment-loan
--   home_loan_takeover           → /loans/existing-loan?tab=home (takeover, top-up, ROI review)
--   lap_takeover                 → /loans/existing-loan?tab=lap
-- 'balance_transfer' stays in the enum for existing rows, but the website no longer sends it.
-- The website's form values are these names with "-" instead of "_".
-- The admin project must receive this migration too (docs/TECH.md §9).
-- New enum values can't be used in the same transaction that adds them; keep this migration on its own.
alter type public.loan_type add value if not exists 'education_loan' after 'vehicle_refinance';
alter type public.loan_type add value if not exists 'construction_equipment_loan' after 'education_loan';
alter type public.loan_type add value if not exists 'home_loan_takeover' after 'construction_equipment_loan';
alter type public.loan_type add value if not exists 'lap_takeover' after 'home_loan_takeover';
