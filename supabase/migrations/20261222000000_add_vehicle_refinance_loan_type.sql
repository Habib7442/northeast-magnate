-- Adds Vehicle Refinance (/loans/vehicle-refinance) to the shared loan_type enum.
-- The admin project must receive this migration too (docs/TECH.md §9).
-- ADD VALUE can't be used in the same transaction that adds it; keep this migration on its own.
alter type public.loan_type add value if not exists 'vehicle_refinance' after 'car_loan';
