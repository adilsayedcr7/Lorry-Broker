-- ============================================================
-- ENHANCED SEED DATA V2
-- Focused on testing sorting, filtering and date logic
-- ============================================================

-- Add more Transporters with diverse dates
INSERT INTO transporters (id, name, phone, contact_person, fleet_size, avg_rating, kyc_status, account_status, total_trips, created_at, last_active_at)
VALUES
  (gen_random_uuid(), 'Eagle Eye Logistics', '+91 99000 11122', 'Arjun Singh', 12, 4.5, 'Approved', 'Active', 150, NOW() - INTERVAL '1 year', NOW() - INTERVAL '5 minutes'),
  (gen_random_uuid(), 'Blue Dart Kerala', '+91 98000 22233', 'Meera Nair', 85, 4.9, 'Approved', 'Active', 1200, NOW() - INTERVAL '2 years', NOW() - INTERVAL '1 hour'),
  (gen_random_uuid(), 'Local Haulers', '+91 97000 33344', 'Binu Thomas', 3, 3.1, 'Pending', 'Inactive', 5, NOW() - INTERVAL '5 days', NOW() - INTERVAL '4 days'),
  (gen_random_uuid(), 'Express Kerala', '+91 96000 44455', 'Saji Kurian', 25, 3.8, 'Resubmitted', 'Active', 45, NOW() - INTERVAL '45 days', NOW() - INTERVAL '12 hours'),
  (gen_random_uuid(), 'South India Freight', '+91 95000 55566', 'Latha Pillai', 50, 4.2, 'Approved', 'Active', 300, NOW() - INTERVAL '6 months', NOW() - INTERVAL '2 days'),
  (gen_random_uuid(), 'Old School Transport', '+91 94000 66677', 'Raghavan Nair', 10, 2.9, 'Rejected', 'Suspended', 80, NOW() - INTERVAL '3 years', NOW() - INTERVAL '6 months'),
  (gen_random_uuid(), 'New Age Movers', '+91 93000 77788', 'Kevin George', 15, 0.0, 'Pending', 'Pending', 0, NOW() - INTERVAL '1 hour', NOW() - INTERVAL '1 hour');

-- Add more Companies with diverse dates
INSERT INTO companies (id, name, phone, contact_person, contact_email, business_type, address, kyc_status, account_status, avg_rating, total_trips, created_at, last_active_at)
VALUES
  (gen_random_uuid(), 'Amazon India (Kochi Hub)', '+91 92000 11111', 'Sameer Khan', 'sameer@amazon.in', 'E-Commerce', 'Cyberpark, Kochi', 'Approved', 'Active', 4.7, 5000, NOW() - INTERVAL '2 years', NOW() - INTERVAL '10 minutes'),
  (gen_random_uuid(), 'Nestle Kerala', '+91 91000 22222', 'Ravi Shankar', 'ravi@nestle.in', 'FMCG', 'Wayanad Estate', 'Approved', 'Active', 4.3, 800, NOW() - INTERVAL '1 year', NOW() - INTERVAL '2 hours'),
  (gen_random_uuid(), 'Small Biz Traders', '+91 90000 33333', 'Abdul Latheef', 'abdul@smallbiz.com', 'Retail', 'Chalakkudy Market', 'Pending', 'Active', 3.5, 12, NOW() - INTERVAL '10 days', NOW() - INTERVAL '5 days'),
  (gen_random_uuid(), 'Pharma Plus', '+91 89000 44444', 'Dr. Reena', 'reena@pharmaplus.com', 'Pharmaceuticals', 'Medical College Road, Trivandrum', 'Approved', 'Active', 4.1, 250, NOW() - INTERVAL '8 months', NOW() - INTERVAL '1 day');

-- Add corresponding Wallets for the new entities (minimal data)
DO $$
DECLARE
    t_row RECORD;
    c_row RECORD;
BEGIN
    FOR t_row IN SELECT id, name FROM transporters WHERE name IN ('Eagle Eye Logistics', 'Blue Dart Kerala', 'Local Haulers', 'Express Kerala', 'South India Freight', 'Old School Transport', 'New Age Movers') LOOP
        INSERT INTO wallets (entity_id, entity_type, entity_name, balance)
        VALUES (t_row.id::text, 'transporter', t_row.name, 10000)
        ON CONFLICT (entity_id) DO NOTHING;
    END LOOP;

    FOR c_row IN SELECT id, name FROM companies WHERE name IN ('Amazon India (Kochi Hub)', 'Nestle Kerala', 'Small Biz Traders', 'Pharma Plus') LOOP
        INSERT INTO wallets (entity_id, entity_type, entity_name, balance)
        VALUES (c_row.id::text, 'company', c_row.name, 50000)
        ON CONFLICT (entity_id) DO NOTHING;
    END LOOP;
END $$;
