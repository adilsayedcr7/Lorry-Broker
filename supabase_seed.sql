-- =============================================================
-- ZIPTRUCK — COMPREHENSIVE SEED DATA (v5 — Hardened Security & Edge Cases)
-- DEV/TEST USE ONLY. Never run on a production database.
-- Run AFTER supabase_schema.sql
-- All geographic data scoped to Kerala, India.
-- =============================================================

-- Clear existing data to avoid unique constraint violations on re-runs
TRUNCATE TABLE 
  kyc_documents, exceptions, audit_logs, wallets, refunds, vehicles, personnel, 
  rewards, reviews, tickets, disputes, invoices, transactions, trips, loads, 
  drivers, transporters, companies, admin_users 
RESTART IDENTITY CASCADE;

-- Ensure check constraint on trips.status is up to date before inserting seed data
ALTER TABLE trips DROP CONSTRAINT IF EXISTS trips_status_check;
ALTER TABLE trips ADD CONSTRAINT trips_status_check CHECK (status IN ('Active','Completed','Cancelled','Stuck / Delayed','Payment Pending','Unassigned','Requested','Accepted'));

-- ============================================================
-- 1. ADMIN USERS (Platform Logins with Passwords)
-- ============================================================
INSERT INTO admin_users (id, first_name, last_name, username, email, password, role, status, pw_reset_status, mfa_enabled, permissions_count, last_login_at, days_dormant, created_by, created_at)
VALUES
  ('SA-01', 'Adil', 'Sayed', 'adil_sayed', 'adil@ziptruck.com', 'Admin@123', 'Super Admin', 'Active', 'Normal', TRUE, 13, NOW() - INTERVAL '5 minutes', 0, 'System', NOW() - INTERVAL '300 days'),
  ('A-001', 'Sarah', 'Khan', 'sarah.admin', 'sarah.k@ziptruck.com', 'Admin@123', 'Admin', 'Active', 'Normal', TRUE, 12, NOW() - INTERVAL '2 hours', 0, 'adil_sayed', NOW() - INTERVAL '250 days'),
  ('M-01', 'Vikram', 'Singh', 'vsingh_mgr', 'vikram.s@ziptruck.com', 'Manager@123', 'Manager', 'Active', 'Forced Pending', FALSE, 8, NOW() - INTERVAL '14 days', 14, 'sarah.admin', NOW() - INTERVAL '200 days'),
  ('F-001', 'Manoj', 'Tiwari', 'manoj_fin', 'manoj.t@ziptruck.com', 'Finance@123', 'Finance', 'Inactive', 'Normal', TRUE, 4, NOW() - INTERVAL '45 days', 45, 'sarah.admin', NOW() - INTERVAL '180 days'),
  ('H-001', 'Priya', 'Patel', 'priya_help', 'priya.p@ziptruck.com', 'HelpDesk@123', 'Help Desk', 'Locked', 'Normal', TRUE, 2, NOW() - INTERVAL '3 days', 3, 'sarah.admin', NOW() - INTERVAL '160 days');

-- ============================================================
-- 2. TRANSPORTERS (with Portal Credentials)
-- ============================================================
INSERT INTO transporters (id, name, phone, contact_person, fleet_size, avg_rating, kyc_status, account_status, total_trips, has_expired_docs, portal_email, portal_password, created_at, last_active_at, bank_verification_status)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'RoadKing Logistics', '+91 98450 12345', 'Rajesh Mehta', 45, 4.8, 'Approved', 'Active', 320, FALSE, 'portal@roadking.com', 'RoadKing@2026', NOW() - INTERVAL '200 days', NOW() - INTERVAL '2 hours', 'Verified'),
  ('22222222-2222-2222-2222-222222222222', 'Sunrise Carriers', '+91 87654 09876', 'Suresh Babu', 8, 3.2, 'Pending', 'Active', 14, FALSE, 'portal@sunrise.com', 'Sunrise@2026', NOW() - INTERVAL '10 days', NOW() - INTERVAL '1 day', 'Pending'),
  ('33333333-3333-3333-3333-333333333333', 'Kerala Freight Lines', '+91 91234 56789', 'Anil Nair', 62, 4.1, 'Resubmitted', 'Active', 180, FALSE, 'portal@kfreight.com', 'KFreight@2026', NOW() - INTERVAL '90 days', NOW() - INTERVAL '3 days', 'Failed'),
  ('44444444-4444-4444-4444-444444444444', 'Malabar Express Movers', '+91 88776 65544', 'Rahul Verma', 5, 2.5, 'Pending', 'Suspended', 22, FALSE, 'portal@malabar.com', 'Malabar@2026', NOW() - INTERVAL '60 days', NOW() - INTERVAL '30 days', 'Verification Blocked'),
  ('55555555-5555-5555-5555-555555555555', 'Western Ghats Haul Co.', '+91 77665 54433', 'Karan Pillai', 18, 3.8, 'Rejected', 'Inactive', 55, TRUE, 'portal@westernghats.com', 'Western@2026', NOW() - INTERVAL '150 days', NOW() - INTERVAL '60 days', 'Mismatch Cases'),
  ('66666666-6666-6666-6666-666666666666', 'Phantom Freight', '+91 99988 77766', 'Unknown Person', 1, 1.1, 'Rejected', 'Blocked', 3, TRUE, 'portal@phantom.com', 'Phantom@2026', NOW() - INTERVAL '300 days', NOW() - INTERVAL '180 days', 'Not Operating'),
  ('77777777-7777-7777-7777-777777777777', 'NextGen Transport', '+91 90909 08080', 'Deepa Krishnan', 15, 0.0, 'Pending', 'Pending', 0, FALSE, 'portal@nextgen.com', 'NextGen@2026', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day', 'Manual Validation'),
  ('88888888-8888-8888-8888-888888888888', 'VRL Logistics Ltd.', '+91 80008 00800', 'Vikram Anand', 200, 4.6, 'Approved', 'Active', 1450, FALSE, 'portal@vrl.com', 'VRL@2026', NOW() - INTERVAL '500 days', NOW() - INTERVAL '30 minutes', 'Verified');

-- ============================================================
-- 3. COMPANIES (with Portal Credentials)
-- ============================================================
INSERT INTO companies (id, name, phone, contact_person, contact_email, business_type, address, kyc_status, account_status, avg_rating, total_trips, has_expired_docs, portal_email, portal_password, created_at, last_active_at, bank_verification_status)
VALUES
  ('10000000-1000-1000-1000-100000000001', 'Reliance Retail Ltd.', '+91 92343 62838', 'Dinesh Kumar', 'dinesh@relianceretail.com', 'Retail', 'MG Road, Kochi, KL', 'Approved', 'Active', 4.6, 320, FALSE, 'portal@reliance.com', 'Reliance@2026', NOW() - INTERVAL '400 days', NOW() - INTERVAL '1 hour', 'Verified'),
  ('20000000-2000-2000-2000-200000000002', 'Tata AutoComp', '+91 98765 43210', 'Ramesh Patel', 'ramesh@tataac.com', 'Manufacturing', 'KINFRA Film & Video Park, Thiruvananthapuram, KL', 'Pending', 'Active', 4.0, 45, FALSE, 'portal@tataac.com', 'Tata@2026', NOW() - INTERVAL '30 days', NOW() - INTERVAL '2 days', 'Pending Review'),
  ('30000000-3000-3000-3000-300000000003', 'Hindustan Lever FMCG', '+91 99887 76655', 'Sita Ram', 'sita@hlfmcg.com', 'CPG', 'Kalamassery Industrial Area, Ernakulam, KL', 'Resubmitted', 'Active', 0.0, 0, FALSE, 'portal@hlfmcg.com', 'HLFMCG@2026', NOW() - INTERVAL '15 days', NOW() - INTERVAL '5 days', 'Mismatch Cases'),
  ('40000000-4000-4000-4000-400000000004', 'MedCore Pharma', '+91 88990 01122', 'Amit Shah', 'amit@medcore.com', 'Healthcare', 'Medical College Road, Kozhikode, KL', 'Approved', 'Suspended', 3.8, 112, TRUE, 'portal@medcore.com', 'MedCore@2026', NOW() - INTERVAL '200 days', NOW() - INTERVAL '45 days', 'Manual Validation'),
  ('50000000-5000-5000-5000-500000000005', 'Agro Foods India', '+91 77889 90011', 'Sunil Shetty', 'sunil@agrofoods.in', 'Agriculture', 'Palakkad Market Road, Palakkad, KL', 'Pending', 'Inactive', 0.0, 7, FALSE, 'portal@agrofoods.com', 'AgroFoods@2026', NOW() - INTERVAL '120 days', NOW() - INTERVAL '90 days', 'Not Operating'),
  ('60000000-6000-6000-6000-600000000006', 'ShellCon Infrastructure', '+91 66778 89900', 'Vijay Mishra', 'vijay@shellcon.com', 'Infrastructure', 'Thrissur Round, Thrissur, KL', 'Rejected', 'Blocked', 2.1, 4, FALSE, 'portal@shellcon.com', 'ShellCon@2026', NOW() - INTERVAL '250 days', NOW() - INTERVAL '200 days', 'Failed'),
  ('70000000-7000-7000-7000-700000000007', 'ColdChain Express', '+91 81810 10101', 'Neha Kapoor', 'neha@coldchain.in', 'Cold Storage', 'Kollam Port Road, Kollam, KL', 'Approved', 'Active', 4.9, 88, FALSE, 'portal@coldchain.com', 'ColdChain@2026', NOW() - INTERVAL '180 days', NOW() - INTERVAL '3 hours', 'Verification Blocked');

-- ============================================================
-- 4. DRIVERS
-- ============================================================
INSERT INTO drivers (id, name, phone, transporter_id, vehicle_number, kyc_status, account_status, rating, total_trips, dl_expiry_status, type, has_expired_docs, portal_email, portal_password, created_at, last_active_at, bank_verification_status)
VALUES
  ('d1000000-0000-0000-0000-000000000001', 'Amit Singh', '+91 91234 50987', '11111111-1111-1111-1111-111111111111', 'KL-07-AB-1234', 'Approved', 'Active', 4.8, 210, 'Valid', 'Heavy Vehicle Driver', FALSE, 'driver.amit@ziptruck.com', 'Driver@123', NOW() - INTERVAL '300 days', NOW() - INTERVAL '4 hours', 'Verified'),
  ('d2000000-0000-0000-0000-000000000002', 'Vikram Rathore', '+91 99887 76655', NULL, 'KL-14-GA-5566', 'Pending', 'Active', 2.2, 18, 'Valid', 'Heavy Vehicle Driver', FALSE, 'driver.vikram@ziptruck.com', 'Driver@123', NOW() - INTERVAL '25 days', NOW() - INTERVAL '1 day', 'Pending'),
  ('d3000000-0000-0000-0000-000000000003', 'Rajesh Kumar', '+91 91234 56780', '11111111-1111-1111-1111-111111111111', 'KL-04-RR-9999', 'Approved', 'Active', 3.9, 95, 'Expired', 'Heavy Vehicle Driver', TRUE, 'driver.rajesh@ziptruck.com', 'Driver@123', NOW() - INTERVAL '200 days', NOW() - INTERVAL '2 days', 'Mismatch Cases'),
  ('d4000000-0000-0000-0000-000000000004', 'Mohammed Irfan', '+91 99887 00000', '44444444-4444-4444-4444-444444444444', 'KL-11-BT-1122', 'Rejected', 'Suspended', 2.8, 31, 'Valid', 'Heavy Vehicle Driver', FALSE, 'driver.mohammed@ziptruck.com', 'Driver@123', NOW() - INTERVAL '150 days', NOW() - INTERVAL '60 days', 'Manual Validation'),
  ('d5000000-0000-0000-0000-000000000005', 'Sunil Gavaskar', '+91 88776 60000', NULL, 'KL-02-CD-7788', 'Approved', 'Active', 5.0, 12, 'Valid', 'Light Vehicle Driver', FALSE, 'driver.sunil@ziptruck.com', 'Driver@123', NOW() - INTERVAL '50 days', NOW() - INTERVAL '6 hours', 'Verified'),
  ('d6000000-0000-0000-0000-000000000006', 'Prakash Nair', '+91 77665 11223', '33333333-3333-3333-3333-333333333333', 'KL-01-ZZ-4433', 'Resubmitted', 'Active', 4.1, 56, 'Near Expiry', 'Heavy Vehicle Driver', FALSE, 'driver.prakash@ziptruck.com', 'Driver@123', NOW() - INTERVAL '100 days', NOW() - INTERVAL '1 day', 'Pending Review'),
  ('d7000000-0000-0000-0000-000000000007', 'Ram Babu Yadav', '+91 66554 33221', '55555555-5555-5555-5555-555555555555', 'KL-08-XP-0011', 'Rejected', 'Blocked', 1.2, 8, 'Expired', 'Heavy Vehicle Driver', TRUE, 'driver.rambabu@ziptruck.com', 'Driver@123', NOW() - INTERVAL '400 days', NOW() - INTERVAL '300 days', 'Verification Blocked'),
  ('d8000000-0000-0000-0000-000000000008', 'Sanjay Dutt', '+91 90901 23456', NULL, 'KL-16-PQ-7782', 'Pending', 'Pending', 0.0, 0, 'Valid', 'Heavy Vehicle Driver', FALSE, 'driver.sanjay@ziptruck.com', 'Driver@123', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days', 'Failed');

-- ============================================================
-- 5. LOADS
-- ============================================================
INSERT INTO loads (id, company_id, source, destination, cargo_type, weight_tons, vehicle_req, status, budget, is_high_value, is_fragile, is_insurance_required, expiration_date, created_at)
VALUES
  ('LOD-800001', '10000000-1000-1000-1000-100000000001', 'Kochi', 'Thiruvananthapuram', 'Consumer Electronics', 12.5, '22-Wheeler', 'Untouched', 85000, FALSE, FALSE, FALSE, NOW() + INTERVAL '4 days', NOW() - INTERVAL '1 day'),
  ('LOD-800002', '20000000-2000-2000-2000-200000000002', 'Kozhikode', 'Kochi', 'Auto Parts', 22.0, 'Container 40ft', 'High-Value', 145000, TRUE, FALSE, TRUE, NOW() + INTERVAL '2 days', NOW() - INTERVAL '3 days'),
  ('LOD-800003', '40000000-4000-4000-4000-400000000004', 'Thrissur', 'Kozhikode', 'Pharmaceuticals', 5.5, 'Refrigerated Truck', 'Private', 120000, TRUE, TRUE, TRUE, NOW() + INTERVAL '7 days', NOW() - INTERVAL '2 days'),
  ('LOD-800004', '20000000-2000-2000-2000-200000000002', 'Palakkad', 'Kollam', 'Steel Structural', 40.0, 'Flatbed Trailer', 'Failed', 95000, FALSE, FALSE, FALSE, NOW() - INTERVAL '2 days', NOW() - INTERVAL '5 days'),
  ('LOD-800005', '10000000-1000-1000-1000-100000000001', 'Thiruvananthapuram', 'Kannur', 'FMCG Goods', 18.0, 'Container 20ft', 'Expired', 55000, FALSE, FALSE, FALSE, NOW() - INTERVAL '3 days', NOW() - INTERVAL '8 days'),
  ('LOD-800006', '30000000-3000-3000-3000-300000000003', 'Alappuzha', 'Kottayam', 'Household Goods', 8.0, '14-Wheeler', 'Rejected', 28000, FALSE, FALSE, FALSE, NOW() + INTERVAL '1 day', NOW() - INTERVAL '4 days'),
  ('LOD-800007', '70000000-7000-7000-7000-700000000007', 'Kollam', 'Kochi', 'Frozen Food', 10.0, 'Refrigerated Truck', 'Fragile', 42000, FALSE, TRUE, TRUE, NOW() + INTERVAL '1 day', NOW() - INTERVAL '6 hours'),
  ('LOD-800008', '10000000-1000-1000-1000-100000000001', 'Thrissur', 'Palakkad', 'Textiles', 6.5, 'Mini Truck', 'Untouched', 18000, FALSE, FALSE, FALSE, NOW() + INTERVAL '5 days', NOW() - INTERVAL '12 hours'),
  ('LOD-800009', '20000000-2000-2000-2000-200000000002', 'Kannur', 'Kozhikode', 'Industrial Machinery', 35.0, 'Low-Bed Trailer', 'High-Value', 280000, TRUE, FALSE, TRUE, NOW() + INTERVAL '3 days', NOW() - INTERVAL '1 day'),
  ('LOD-800010', '10000000-1000-1000-1000-100000000001', 'Malappuram', 'Thrissur', 'Agri Produce', 25.0, 'Open Body Truck', 'Untouched', 38000, FALSE, FALSE, FALSE, NOW() + INTERVAL '2 days', NOW() - INTERVAL '5 hours');

-- ============================================================
-- 6. TRIPS (with GPS coordinates for live tracking)
-- ============================================================
INSERT INTO trips (id, load_id, driver_id, transporter_id, company_id, status, amount, payment_status, start_date, end_date, is_blacklisted, is_modified, has_sos, is_overdue, lat, lng, current_speed, eta, last_gps_update)
VALUES
  ('TRP-500001', 'LOD-800002', 'd1000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', '20000000-2000-2000-2000-200000000002', 'Active', 138000, 'Pending', NOW() - INTERVAL '1 day', NULL, FALSE, FALSE, FALSE, FALSE, 10.5276, 76.2144, '68 km/h', '3 hrs 20 mins', '5 mins ago'),
  ('TRP-500002', 'LOD-800001', NULL, NULL, '10000000-1000-1000-1000-100000000001', 'Unassigned', 80000, 'Pending', NULL, NULL, FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'N/A', 'N/A'),
  ('TRP-500003', 'LOD-800003', 'd3000000-0000-0000-0000-000000000003', '11111111-1111-1111-1111-111111111111', '40000000-4000-4000-4000-400000000004', 'Stuck / Delayed', 114000, 'In Escrow', NOW() - INTERVAL '5 days', NULL, FALSE, FALSE, FALSE, TRUE, 11.2588, 75.7804, '0 km/h', 'Unknown', '45 mins ago'),
  ('TRP-500004', 'LOD-800001', 'd1000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', '10000000-1000-1000-1000-100000000001', 'Completed', 80000, 'Paid', NOW() - INTERVAL '15 days', NOW() - INTERVAL '12 days', FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'Delivered', 'N/A'),
  ('TRP-500005', 'LOD-800008', 'd2000000-0000-0000-0000-000000000002', '22222222-2222-2222-2222-222222222222', '10000000-1000-1000-1000-100000000001', 'Cancelled', 0, 'Failed', NOW() - INTERVAL '7 days', NULL, FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'N/A', 'N/A'),
  ('TRP-500006', 'LOD-800009', 'd8000000-0000-0000-0000-000000000008', '88888888-8888-8888-8888-888888888888', '20000000-2000-2000-2000-200000000002', 'Active', 265000, 'In Escrow', NOW() - INTERVAL '6 hours', NULL, FALSE, FALSE, TRUE, FALSE, 11.8745, 75.3704, '0 km/h', 'N/A', '18 mins ago'),
  ('TRP-500007', 'LOD-800007', 'd5000000-0000-0000-0000-000000000005', NULL, '70000000-7000-7000-7000-700000000007', 'Payment Pending', 45000, 'Pending', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day', FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'Delivered', 'N/A'),
  ('TRP-500008', 'LOD-800006', 'd4000000-0000-0000-0000-000000000004', '44444444-4444-4444-4444-444444444444', '30000000-3000-3000-3000-300000000003', 'Completed', 27000, 'Paid', NOW() - INTERVAL '30 days', NOW() - INTERVAL '28 days', TRUE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'Delivered', 'N/A'),
  ('TRP-500009', 'LOD-800010', 'd6000000-0000-0000-0000-000000000006', '33333333-3333-3333-3333-333333333333', '10000000-1000-1000-1000-100000000001', 'Active', 36000, 'In Escrow', NOW() - INTERVAL '2 days', NULL, FALSE, TRUE, FALSE, FALSE, 11.0510, 76.0711, '52 km/h', '2 hrs 10 mins', '2 mins ago'),
  ('TRP-500010', 'LOD-800005', 'd1000000-0000-0000-0000-000000000001', '11111111-1111-1111-1111-111111111111', '10000000-1000-1000-1000-100000000001', 'Completed', 52000, 'Paid', NOW() - INTERVAL '25 days', NOW() - INTERVAL '22 days', FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'Delivered', 'N/A'),
  ('TRP-500011', 'LOD-800003', 'd7000000-0000-0000-0000-000000000007', '55555555-5555-5555-5555-555555555555', '40000000-4000-4000-4000-400000000004', 'Stuck / Delayed', 80000, 'In Escrow', NOW() - INTERVAL '8 days', NULL, FALSE, FALSE, TRUE, TRUE, 9.5916, 76.5222, '0 km/h', 'Unknown', '2 hrs ago'),
  ('TRP-500012', 'LOD-800002', 'd1000000-0000-0000-0000-000000000001', '88888888-8888-8888-8888-888888888888', '20000000-2000-2000-2000-200000000002', 'Completed', 140000, 'Paid', NOW() - INTERVAL '40 days', NOW() - INTERVAL '37 days', FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'Delivered', 'N/A'),
  ('TRP-500013', 'LOD-800008', NULL, '11111111-1111-1111-1111-111111111111', '10000000-1000-1000-1000-100000000001', 'Requested', 17500, 'Pending', NULL, NULL, FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'N/A', 'N/A'),
  ('TRP-500014', 'LOD-800008', 'd2000000-0000-0000-0000-000000000002', NULL, '10000000-1000-1000-1000-100000000001', 'Requested', 18000, 'Pending', NULL, NULL, FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'N/A', 'N/A'),
  ('TRP-500015', 'LOD-800008', NULL, '22222222-2222-2222-2222-222222222222', '10000000-1000-1000-1000-100000000001', 'Requested', 19000, 'Pending', NULL, NULL, FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'N/A', 'N/A'),
  ('TRP-500016', 'LOD-800002', NULL, '11111111-1111-1111-1111-111111111111', '20000000-2000-2000-2000-200000000002', 'Accepted', 145000, 'Pending', NULL, NULL, FALSE, FALSE, FALSE, FALSE, NULL, NULL, '0 km/h', 'N/A', 'N/A');

-- ============================================================
-- 7. TRANSACTIONS
-- ============================================================
INSERT INTO transactions (id, trip_id, transporter_id, driver_id, type, amount, fee_deducted, status, method, bank_ref, initiated_by, on_hold_reason, fail_reason, error_code, payload, created_at)
VALUES
  ('TXN-900001', 'TRP-500001', '11111111-1111-1111-1111-111111111111', NULL, 'Escrow Holds', 138000, 0, 'Cleared', 'Wallet', 'ESC-HOLD-1001', 'System Engine', NULL, NULL, NULL, NULL, NOW() - INTERVAL '1 day'),
  ('TXN-900002', 'TRP-500001', '11111111-1111-1111-1111-111111111111', NULL, 'Advance Releases', 41400, 2070, 'Cleared', 'NEFT', 'HDFC-ADV-9921', 'System Engine', NULL, NULL, NULL, NULL, NOW() - INTERVAL '23 hours'),
  ('TXN-900003', 'TRP-500004', '11111111-1111-1111-1111-111111111111', NULL, 'Final Settlements', 76000, 3800, 'Cleared', 'NEFT', 'SBI-FIN-8821', 'Admin - Rajesh', NULL, NULL, NULL, NULL, NOW() - INTERVAL '12 days'),
  ('TXN-900004', 'TRP-500003', '11111111-1111-1111-1111-111111111111', NULL, 'Pending Settlements', 114000, 5700, 'Pending', 'Wallet', NULL, 'System Engine', NULL, NULL, NULL, NULL, NOW() - INTERVAL '5 days'),
  ('TXN-900005', 'TRP-500005', '22222222-2222-2222-2222-222222222222', NULL, 'Failed / Reversed', 0, 0, 'Failed', 'UPI', 'ERR-UPI-001', 'System Engine', NULL, 'Destination account dormant or invalid', 'E012', '{"error":"account_dormant"}', NOW() - INTERVAL '7 days'),
  ('TXN-900006', 'TRP-500006', '88888888-8888-8888-8888-888888888888', NULL, 'On-Hold Settlements', 265000, 13250, 'On-Hold', 'Wallet', NULL, 'System Engine', 'SOS active — payment frozen pending investigation', NULL, NULL, NULL, NOW() - INTERVAL '6 hours'),
  ('TXN-900007', 'TRP-500004', NULL, NULL, 'Our Income', 3800, 0, 'Cleared', 'Internal Ledger', 'COM-INT-0044', 'Platform Engine', NULL, NULL, NULL, NULL, NOW() - INTERVAL '12 days'),
  ('TXN-900008', 'TRP-500012', NULL, NULL, 'Our Income', 7000, 0, 'Cleared', 'Internal Ledger', 'COM-INT-0045', 'Platform Engine', NULL, NULL, NULL, NULL, NOW() - INTERVAL '37 days'),
  ('TXN-900009', 'TRP-500007', NULL, 'd5000000-0000-0000-0000-000000000005', 'Advance Releases', 13500, 675, 'Pending', 'UPI', NULL, 'Admin - Priya', NULL, NULL, NULL, NULL, NOW() - INTERVAL '2 days'),
  ('TXN-900010', 'TRP-500006', '88888888-8888-8888-8888-888888888888', NULL, 'Escrow Holds', 265000, 0, 'Cleared', 'Wallet', 'ESC-HOLD-1002', 'System Engine', NULL, NULL, NULL, NULL, NOW() - INTERVAL '7 hours'),
  ('TXN-900011', 'TRP-500006', '88888888-8888-8888-8888-888888888888', NULL, 'Insurance Transactions', 5300, 0, 'Cleared', 'Internal Ledger', 'INS-POL-0112', 'System Engine', NULL, NULL, NULL, NULL, NOW() - INTERVAL '7 hours'),
  ('TXN-900012', 'TRP-500008', '44444444-4444-4444-4444-444444444444', NULL, 'Failed / Reversed', 5000, 0, 'Failed', 'NEFT', 'ERR-NEFT-007', 'Admin - System', NULL, 'Reversed due to blacklist flag on trip', 'E099', '{"error":"blacklist_trip"}', NOW() - INTERVAL '28 days');

-- ============================================================
-- 8. INVOICES (comprehensive — all types, GST, reconciliation)
-- ============================================================
INSERT INTO invoices (
  id, type, trip_id, transporter_id, company_id, driver_id,
  taxable_amount, cgst_rate, cgst_amount, sgst_rate, sgst_amount, igst_rate, igst_amount,
  total_tax_amount, discount_amount, amount, platform_fee,
  invoice_date, due_date, invoice_period_start, invoice_period_end,
  status, service_description, sac_code, hsn_code, place_of_supply,
  payment_date, payment_method, payment_gateway_ref, linked_transaction_id,
  commission_rate, trip_gross_amount, net_amount_released,
  insurance_policy_number, insurance_provider_name, coverage_type, coverage_amount,
  cargo_category, cargo_declared_value, premium_rate,
  policy_start_date, policy_end_date, pickup_location, delivery_location,
  claim_raised, claim_id, claim_status,
  reconciliation_status, mismatch_reason,
  created_at
)
VALUES
  -- 1. Trip Service — Paid, Matched
  ('INV-1001', 'Trip Service', 'TRP-500004', '11111111-1111-1111-1111-111111111111', '10000000-1000-1000-1000-100000000001', NULL,
   67797, 9, 6102, 9, 6102, 0, 0, 12203, 0, 80000, 4000,
   NOW() - INTERVAL '12 days', NOW() - INTERVAL '2 days', NOW() - INTERVAL '15 days', NOW() - INTERVAL '12 days',
   'Paid', 'Full Truck Load — Kochi to Thiruvananthapuram', '996511', NULL, 'Kerala',
   NOW() - INTERVAL '10 days', 'NEFT', 'HDFC-PAY-44821', 'TXN-900003',
   5, 80000, 76000,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Matched', NULL,
   NOW() - INTERVAL '12 days'),

  -- 2. Trip Service — Pending, Pending reconciliation
  ('INV-1002', 'Trip Service', 'TRP-500003', '11111111-1111-1111-1111-111111111111', '40000000-4000-4000-4000-400000000004', NULL,
   96610, 9, 8695, 9, 8695, 0, 0, 17390, 0, 114000, 5700,
   NOW() - INTERVAL '5 days', NOW() + INTERVAL '10 days', NOW() - INTERVAL '10 days', NOW() - INTERVAL '5 days',
   'Pending', 'Refrigerated Cargo — Thrissur to Kozhikode (Pharma)', '996511', NULL, 'Kerala',
   NULL, NULL, NULL, 'TXN-900004',
   5, 114000, 108300,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Pending', NULL,
   NOW() - INTERVAL '5 days'),

  -- 3. Trip Service — Overdue, Mismatch
  ('INV-1003', 'Trip Service', 'TRP-500001', '11111111-1111-1111-1111-111111111111', '20000000-2000-2000-2000-200000000002', NULL,
   116949, 0, 0, 0, 0, 18, 21051, 21051, 0, 138000, 6900,
   NOW() - INTERVAL '20 days', NOW() - INTERVAL '5 days', NOW() - INTERVAL '22 days', NOW() - INTERVAL '20 days',
   'Overdue', 'Container 40ft — Kozhikode to Kochi (Auto Parts)', '996511', NULL, 'Kerala',
   NULL, NULL, NULL, 'TXN-900001',
   5, 138000, 131100,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Mismatch', 'IGST rate applied instead of CGST+SGST for intra-state supply',
   NOW() - INTERVAL '20 days'),

  -- 4. Trip Service — Paid, Matched
  ('INV-1004', 'Trip Service', 'TRP-500010', '11111111-1111-1111-1111-111111111111', '10000000-1000-1000-1000-100000000001', NULL,
   44068, 9, 3966, 9, 3966, 0, 0, 7932, 0, 52000, 2600,
   NOW() - INTERVAL '22 days', NOW() - INTERVAL '12 days', NOW() - INTERVAL '25 days', NOW() - INTERVAL '22 days',
   'Paid', 'Container 20ft — Thiruvananthapuram to Kannur (FMCG)', '996511', NULL, 'Kerala',
   NOW() - INTERVAL '20 days', 'UPI', 'UPI-REL-9981', NULL,
   5, 52000, 49400,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Matched', NULL,
   NOW() - INTERVAL '22 days'),

  -- 5. Trip Service — Pending, Missing
  ('INV-1005', 'Trip Service', 'TRP-500007', NULL, '70000000-7000-7000-7000-700000000007', NULL,
   38136, 9, 3432, 9, 3432, 0, 0, 6864, 0, 45000, 2250,
   NOW() - INTERVAL '1 day', NOW() + INTERVAL '14 days', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day',
   'Pending', 'Refrigerated Truck — Kollam to Kochi (Frozen Food)', '996511', NULL, 'Kerala',
   NULL, NULL, NULL, NULL,
   5, 45000, 42750,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Missing', NULL,
   NOW() - INTERVAL '1 day'),

  -- 6. Trip Service — Overdue, Mismatch
  ('INV-1006', 'Trip Service', 'TRP-500008', '44444444-4444-4444-4444-444444444444', '30000000-3000-3000-3000-300000000003', NULL,
   22881, 9, 2059, 9, 2059, 0, 0, 4119, 0, 27000, 1350,
   NOW() - INTERVAL '28 days', NOW() - INTERVAL '14 days', NOW() - INTERVAL '30 days', NOW() - INTERVAL '28 days',
   'Overdue', '14-Wheeler — Alappuzha to Kottayam (Household)', '996511', NULL, 'Kerala',
   NULL, NULL, NULL, 'TXN-900012',
   5, 27000, 25650,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Mismatch', 'Platform fee deducted twice — ₹1,350 excess charged',
   NOW() - INTERVAL '28 days'),

  -- 7. Trip Service — Paid, Matched
  ('INV-1007', 'Trip Service', 'TRP-500012', '88888888-8888-8888-8888-888888888888', '20000000-2000-2000-2000-200000000002', NULL,
   118644, 9, 10678, 9, 10678, 0, 0, 21356, 0, 140000, 7000,
   NOW() - INTERVAL '37 days', NOW() - INTERVAL '22 days', NOW() - INTERVAL '40 days', NOW() - INTERVAL '37 days',
   'Paid', 'Container 40ft — Kozhikode to Kochi (Auto Parts — VRL)', '996511', NULL, 'Kerala',
   NOW() - INTERVAL '35 days', 'NEFT', 'SBI-PAY-77201', NULL,
   5, 140000, 133000,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Matched', NULL,
   NOW() - INTERVAL '37 days'),

  -- 8. Trip Service — Pending, Pending reconciliation
  ('INV-1008', 'Trip Service', 'TRP-500006', '88888888-8888-8888-8888-888888888888', '20000000-2000-2000-2000-200000000002', NULL,
   224576, 9, 20212, 9, 20212, 0, 0, 40424, 0, 265000, 13250,
   NOW() - INTERVAL '6 hours', NOW() + INTERVAL '14 days', NOW() - INTERVAL '6 hours', NULL,
   'Pending', 'Low-Bed Trailer — Kannur to Kozhikode (Industrial Machinery)', '996511', NULL, 'Kerala',
   NULL, NULL, NULL, 'TXN-900006',
   5, 265000, 251750,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Pending', NULL,
   NOW() - INTERVAL '6 hours'),

  -- 9. Platform Fee — Paid, Matched
  ('INV-PF-001', 'Platform Fee', 'TRP-500004', '11111111-1111-1111-1111-111111111111', '10000000-1000-1000-1000-100000000001', NULL,
   3390, 9, 305, 9, 305, 0, 0, 610, 0, 4000, 4000,
   NOW() - INTERVAL '12 days', NOW() - INTERVAL '2 days', NOW() - INTERVAL '15 days', NOW() - INTERVAL '12 days',
   'Paid', 'Platform commission on Trip TRP-500004', '998599', NULL, 'Kerala',
   NOW() - INTERVAL '10 days', 'Wallet Deduction', 'W-DED-PF-001', 'TXN-900007',
   5, 80000, 76000,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Matched', NULL,
   NOW() - INTERVAL '12 days'),

  -- 10. Platform Fee — Disputed
  ('INV-PF-002', 'Platform Fee', 'TRP-500008', '44444444-4444-4444-4444-444444444444', '30000000-3000-3000-3000-300000000003', NULL,
   1144, 9, 103, 9, 103, 0, 0, 206, 0, 1350, 1350,
   NOW() - INTERVAL '28 days', NOW() - INTERVAL '14 days', NULL, NULL,
   'Disputed', 'Platform commission on Trip TRP-500008 — disputed by transporter', '998599', NULL, 'Kerala',
   NULL, NULL, NULL, NULL,
   5, 27000, 25650,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Mismatch', 'Transporter disputes commission rate — claims 3% agreed, 5% charged',
   NOW() - INTERVAL '28 days'),

  -- 11. Insurance — Paid, Matched
  ('INV-INS-001', 'Insurance', 'TRP-500006', '88888888-8888-8888-8888-888888888888', '20000000-2000-2000-2000-200000000002', NULL,
   4492, 18, 0, 0, 0, 18, 808, 808, 0, 5300, 0,
   NOW() - INTERVAL '7 hours', NOW() + INTERVAL '30 days', NULL, NULL,
   'Paid', 'Cargo transit insurance — Industrial Machinery (Kannur–Kozhikode)', '997139', NULL, 'Kerala',
   NOW() - INTERVAL '7 hours', 'Internal Ledger', 'INS-POL-0112', 'TXN-900011',
   0, 0, 0,
   'INS-2026-KL-0112', 'Bajaj Allianz General Insurance', 'All Risk', 500000,
   'Industrial Machinery', 2800000, 0.19,
   NOW() - INTERVAL '7 hours', NOW() + INTERVAL '15 days', 'Kannur Port', 'Kozhikode Industrial Estate',
   FALSE, NULL, NULL,
   'Matched', NULL,
   NOW() - INTERVAL '7 hours'),

  -- 12. Insurance — Pending, with claim
  ('INV-INS-002', 'Insurance', 'TRP-500004', '11111111-1111-1111-1111-111111111111', '10000000-1000-1000-1000-100000000001', NULL,
   1695, 18, 0, 0, 0, 18, 305, 305, 0, 2000, 0,
   NOW() - INTERVAL '15 days', NOW() + INTERVAL '30 days', NULL, NULL,
   'Pending', 'Cargo transit insurance — Consumer Electronics (Kochi–TVM)', '997139', NULL, 'Kerala',
   NULL, NULL, NULL, NULL,
   0, 0, 0,
   'INS-2026-KL-0098', 'ICICI Lombard', 'Named Perils', 200000,
   'Consumer Electronics', 850000, 0.24,
   NOW() - INTERVAL '15 days', NOW() + INTERVAL '15 days', 'Kochi Warehouse', 'Thiruvananthapuram Depot',
   TRUE, 'CLM-2026-0044', 'Under Assessment',
   'Pending', NULL,
   NOW() - INTERVAL '15 days'),

  -- 13. Credit Note — Paid, Matched
  ('INV-CN-001', 'Credit Note', NULL, NULL, '10000000-1000-1000-1000-100000000001', NULL,
   407, 9, 37, 9, 37, 0, 0, 73, 0, 480, 0,
   NOW() - INTERVAL '11 days', NULL, NULL, NULL,
   'Paid', 'Credit note for service fee refund — overcharge on TRP-500004 multi-stop', '998599', NULL, 'Kerala',
   NOW() - INTERVAL '11 days', 'To Wallet', 'CN-GATEWAY-441', NULL,
   0, 0, 0,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Matched', NULL,
   NOW() - INTERVAL '11 days'),

  -- 14. Proforma — Draft
  ('INV-PRO-001', 'Proforma', 'TRP-500009', '33333333-3333-3333-3333-333333333333', '10000000-1000-1000-1000-100000000001', NULL,
   30508, 9, 2746, 9, 2746, 0, 0, 5492, 0, 36000, 1800,
   NOW() - INTERVAL '2 days', NOW() + INTERVAL '28 days', NOW() - INTERVAL '2 days', NULL,
   'Draft', 'Proforma for in-transit load — Malappuram to Thrissur (Agri Produce)', '996511', NULL, 'Kerala',
   NULL, NULL, NULL, NULL,
   5, 36000, 34200,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Pending', NULL,
   NOW() - INTERVAL '2 days'),

  -- 15. Trip Service — Cancelled
  ('INV-CAN-001', 'Trip Service', 'TRP-500005', '22222222-2222-2222-2222-222222222222', '10000000-1000-1000-1000-100000000001', NULL,
   0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
   NOW() - INTERVAL '7 days', NULL, NULL, NULL,
   'Cancelled', 'Invoice cancelled — trip TRP-500005 was cancelled before pickup', '996511', NULL, 'Kerala',
   NULL, NULL, NULL, NULL,
   0, 0, 0,
   NULL, NULL, NULL, 0, NULL, 0, 0, NULL, NULL, NULL, NULL,
   FALSE, NULL, NULL,
   'Missing', NULL,
   NOW() - INTERVAL '7 days');

-- ============================================================
-- 9. DISPUTES
-- ============================================================
INSERT INTO disputes (id, trip_id, raised_by_id, category, description, status, has_evidence, outcome, created_at)
VALUES
  ('DIS-101', 'TRP-500003', 'd3000000-0000-0000-0000-000000000003', 'Delay', 'Driver reported truck breakdown near Kozhikode on NH-66. Cargo stuck for 48+ hours with no ETA update.', 'Under Investigation', TRUE, NULL, NOW() - INTERVAL '4 days'),
  ('DIS-102', 'TRP-500005', '10000000-1000-1000-1000-100000000001', 'Cancellation', 'Driver cancelled 2 hours before scheduled pickup from Thrissur without notice causing ₹8,000 in dock charges.', 'Resolved', TRUE, 'Penalty of ₹2,500 deducted from driver wallet. Company compensated ₹5,000.', NOW() - INTERVAL '7 days'),
  ('DIS-103', 'TRP-500004', '10000000-1000-1000-1000-100000000001', 'Damage', 'Consignee reports 3 cartons of electronics damaged on arrival at Kochi warehouse. Insurance claim initiated.', 'Open', TRUE, NULL, NOW() - INTERVAL '11 days'),
  ('DIS-104', 'TRP-500012', '20000000-2000-2000-2000-200000000002', 'Payment', 'Platform charged for 40ft container but a 20ft was dispatched from Kozhikode. Requesting differential refund of ₹32,000.', 'Under Investigation', FALSE, NULL, NOW() - INTERVAL '36 days'),
  ('DIS-105', 'TRP-500008', '30000000-3000-3000-3000-300000000003', 'Misconduct', 'Driver demanded cash outside the app for fuel surcharge near Alappuzha. Refused to proceed without payment.', 'Resolved', FALSE, 'Claim rejected. GPS and app logs show driver followed protocol. No evidence of misconduct.', NOW() - INTERVAL '27 days'),
  ('DIS-106', 'TRP-500006', '20000000-2000-2000-2000-200000000002', 'Delay', 'SOS triggered by driver near Kannur on NH-66. Goods are fragile and time-sensitive. Demanding immediate intervention.', 'Open', TRUE, NULL, NOW() - INTERVAL '5 hours'),
  ('DIS-107', 'TRP-500010', '10000000-1000-1000-1000-100000000001', 'Payment', 'Company claimed refund for driver tip given directly outside platform.', 'Rejected', FALSE, 'Dispute rejected. Off-platform transactions not covered by platform policy.', NOW() - INTERVAL '23 days');

-- ============================================================
-- 10. TICKETS
-- ============================================================
INSERT INTO tickets (id, entity_id, entity_type, type, subject, status, priority, trip_id, amount, assigned_group, assigned_to, created_at, updated_at)
VALUES
  ('CON00000001', '10000000-1000-1000-1000-100000000001', 'company', 'Company Onboarding', 'Company onboarding approval request', 'Pending', 'High', NULL, NULL, 'Compliance', 'Priya Patel', NOW() - INTERVAL '12 days', NOW() - INTERVAL '8 days'),
  ('TON00000001', '22222222-2222-2222-2222-222222222222', 'transporter', 'Transporter Onboarding', 'Transporter onboarding approval request', 'Hold', 'High', NULL, NULL, 'Compliance', 'Priya Patel', NOW() - INTERVAL '10 days', NOW() - INTERVAL '8 days'),
  ('DON00000001', 'd2000000-0000-0000-0000-000000000002', 'driver', 'Driver Onboarding', 'Driver onboarding approval request', 'Pending', 'High', NULL, NULL, 'Compliance', 'Unassigned', NOW() - INTERVAL '3 days', NOW() - INTERVAL '1 day'),
  ('DON00000002', 'd1000000-0000-0000-0000-000000000001', 'driver', 'Offline Document', 'Driver offline document upload - RC Book', 'Open', 'Medium', NULL, NULL, 'Compliance', 'Priya Patel', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
  ('CON00000002', '20000000-2000-2000-2000-200000000002', 'company', 'Offline Document', 'Company offline document upload - GST Certificate', 'Resolved', 'Low', NULL, NULL, 'Compliance', 'Priya Patel', NOW() - INTERVAL '15 days', NOW() - INTERVAL '14 days'),
  ('TON00000002', '77777777-7777-7777-7777-777777777777', 'transporter', 'Offline Document', 'Transporter offline document upload - Fleet Insurance', 'Pending', 'Medium', NULL, NULL, 'Compliance', 'Priya Patel', NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 day'),
  ('TON00000003', '33333333-3333-3333-3333-333333333333', 'transporter', 'KYC Resubmission', 'User resubmission of KYC - Address Proof', 'Pending', 'High', NULL, NULL, 'Compliance', 'Priya Patel', NOW() - INTERVAL '1 day', NOW()),
  ('DIS00000001', 'd3000000-0000-0000-0000-000000000003', 'driver', 'Dispute', 'Dispute regarding trip penalty at Kozhikode', 'Open', 'High', 'TRP-500003', NULL, 'Operations', 'Ops Team Lead', NOW() - INTERVAL '4 days', NOW() - INTERVAL '3 days'),
  ('REF00000001', '10000000-1000-1000-1000-100000000001', 'company', 'Refund Request', 'Refund request for overcharged multi-stop delivery at Kochi', 'Pending', 'Medium', 'TRP-500004', 480, 'Finance', 'Arjun Nair', NOW() - INTERVAL '12 days', NOW() - INTERVAL '11 days'),
  ('INC00000001', '88888888-8888-8888-8888-888888888888', 'transporter', 'Support', 'SOS activated on TRP-500006 near Kannur', 'Open', 'Critical', 'TRP-500006', 265000, 'Operations', 'Ops Team Lead', NOW() - INTERVAL '5 hours', NOW() - INTERVAL '4 hours'),
  ('REL00000001', '11111111-1111-1111-1111-111111111111', 'transporter', 'Fund Release', 'Urgent: Release advance for stuck trip TRP-500003 (Thrissur→Kozhikode)', 'Pending', 'Critical', 'TRP-500003', 41400, 'Finance', 'Ravi Menon', NOW() - INTERVAL '4 days', NOW() - INTERVAL '2 hours'),
  
  -- Company Reliance Retail Ltd Mock Tickets
  ('TCK-CON-001', '10000000-1000-1000-1000-100000000001', 'company', 'Billing', 'GST Invoice mismatch for April 2026', 'Open', 'Medium', NULL, NULL, 'Finance', 'Unassigned', NOW() - INTERVAL '3 days', NOW() - INTERVAL '3 days'),
  ('TCK-CON-002', '10000000-1000-1000-1000-100000000001', 'company', 'Technical', 'API Webhook latency during load posting', 'Resolved', 'Low', NULL, NULL, 'Engineering', 'Alok Kumar', NOW() - INTERVAL '8 days', NOW() - INTERVAL '7 days'),
  ('TCK-CON-003', '10000000-1000-1000-1000-100000000001', 'company', 'Dispute', 'Dispute regarding cargo damage on trip TRP-500004', 'Open', 'High', 'TRP-500004', NULL, 'Operations', 'Ops Team Lead', NOW() - INTERVAL '5 days', NOW() - INTERVAL '5 days'),
  ('TCK-CON-004', '10000000-1000-1000-1000-100000000001', 'company', 'Billing', 'Overcharge on trip TRP-500010 due to toll miscalculation', 'Pending', 'Low', 'TRP-500010', 150.00, 'Finance', 'Arjun Nair', NOW() - INTERVAL '10 days', NOW() - INTERVAL '9 days'),

  -- Transporter RoadKing Logistics Mock Tickets
  ('TCK-TON-001', '11111111-1111-1111-1111-111111111111', 'transporter', 'General Support', 'Requesting access credentials for sub-operator role', 'Open', 'Low', NULL, NULL, 'Support', 'Unassigned', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
  ('TCK-TON-002', '11111111-1111-1111-1111-111111111111', 'transporter', 'Support', 'Delay in toll reimbursement for trip TRP-500003', 'Open', 'Medium', 'TRP-500003', 1200.00, 'Finance', 'Ravi Menon', NOW() - INTERVAL '4 days', NOW() - INTERVAL '4 days'),
  ('TCK-TON-003', '11111111-1111-1111-1111-111111111111', 'transporter', 'Technical', 'Unable to upload DL document inside Driver Onboarding flow', 'Resolved', 'Medium', NULL, NULL, 'Support', 'Neha S.', NOW() - INTERVAL '7 days', NOW() - INTERVAL '6 days'),
  ('TCK-TON-004', '11111111-1111-1111-1111-111111111111', 'transporter', 'Billing', 'Commission charge discrepancy on trip TRP-500005', 'Closed', 'Low', 'TRP-500005', 350.00, 'Finance', 'Arjun Nair', NOW() - INTERVAL '14 days', NOW() - INTERVAL '12 days');

-- ============================================================
-- 11. REVIEWS & 12. REWARDS
-- ============================================================
INSERT INTO reviews (trip_id, reviewer_id, reviewee_id, rating, comment, status, created_at)
VALUES
  ('TRP-500004', '10000000-1000-1000-1000-100000000001', 'd1000000-0000-0000-0000-000000000001', 5, 'Exceptional service. Amit Singh kept us updated at every stage. Delivered 2 hours ahead of schedule to Kochi!', 'Active', NOW() - INTERVAL '12 days'),
  ('TRP-500005', '10000000-1000-1000-1000-100000000001', 'd2000000-0000-0000-0000-000000000002', 1, 'Driver cancelled 2 hours before pickup from Thrissur with zero notice. Caused massive operational disruption.', 'Flagged', NOW() - INTERVAL '7 days'),
  ('TRP-500010', '10000000-1000-1000-1000-100000000001', 'd1000000-0000-0000-0000-000000000001', 4, 'Good delivery. Small delay at Palakkad toll but driver communicated well. Would use again.', 'Active', NOW() - INTERVAL '22 days'),
  ('TRP-500012', '20000000-2000-2000-2000-200000000002', '88888888-8888-8888-8888-888888888888', 3, 'Delivery was ok. Some packaging damage noted on arrival at Kochi port. Transporter was responsive.', 'Active', NOW() - INTERVAL '37 days'),
  ('TRP-500008', '30000000-3000-3000-3000-300000000003', 'd4000000-0000-0000-0000-000000000004', 2, 'Driver asked for cash outside app near Alappuzha. Very unprofessional and created trust issues.', 'Flagged', NOW() - INTERVAL '27 days'),
  ('TRP-500004', '11111111-1111-1111-1111-111111111111', '10000000-1000-1000-1000-100000000001', 5, 'Loading dock at Kochi was ready on time. Payment was released within SLA. Great company to partner with.', 'Active', NOW() - INTERVAL '12 days'),
  ('TRP-500010', '22222222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 1, 'Bad transporter never on time.', 'Removed', NOW() - INTERVAL '21 days');

INSERT INTO rewards (entity_id, entity_type, event, points, type, created_at)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'transporter', '100th Trip Milestone Bonus', 500, 'Credit', NOW() - INTERVAL '60 days'),
  ('d1000000-0000-0000-0000-000000000001', 'driver', 'High Rating Streak (10 trips > 4.5)', 200, 'Credit', NOW() - INTERVAL '30 days'),
  ('10000000-1000-1000-1000-100000000001', 'company', 'Annual Volume Partner Bonus', 1000, 'Credit', NOW() - INTERVAL '90 days'),
  ('88888888-8888-8888-8888-888888888888', 'transporter', 'Fleet Expansion Incentive (200+ vehicles)', 750, 'Credit', NOW() - INTERVAL '45 days'),
  ('d4000000-0000-0000-0000-000000000004', 'driver', 'Conduct Violation Penalty', 100, 'Debit', NOW() - INTERVAL '25 days');

-- ============================================================
-- 13. PERSONNEL
-- ============================================================
INSERT INTO personnel (entity_id, entity_type, name, email, role, status, created_at)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'transporter', 'Rajesh Mehta', 'rajesh@roadking.com', 'Transporter Admin', 'Active', NOW() - INTERVAL '200 days'),
  ('11111111-1111-1111-1111-111111111111', 'transporter', 'Sanjay Kumar', 'sanjay@roadking.com', 'Fleet Manager', 'Active', NOW() - INTERVAL '200 days'),
  ('88888888-8888-8888-8888-888888888888', 'transporter', 'Vikram Anand', 'vikram@vrl.com', 'Transporter Admin', 'Active', NOW() - INTERVAL '500 days'),
  ('88888888-8888-8888-8888-888888888888', 'transporter', 'Kavya Reddy', 'kavya@vrl.com', 'Accounts Manager', 'Active', NOW() - INTERVAL '300 days'),
  ('10000000-1000-1000-1000-100000000001', 'company', 'Dinesh Kumar', 'dinesh@relianceretail.com', 'Company Admin', 'Active', NOW() - INTERVAL '400 days'),
  ('10000000-1000-1000-1000-100000000001', 'company', 'Anjali Mehta', 'anjali@relianceretail.com', 'Logistics Head', 'Active', NOW() - INTERVAL '400 days'),
  ('40000000-4000-4000-4000-400000000004', 'company', 'Amit Shah', 'amit@medcore.com', 'Company Admin', 'Suspended', NOW() - INTERVAL '200 days');

-- ============================================================
-- 14. VEHICLES
-- ============================================================
INSERT INTO vehicles (transporter_id, reg_no, make, model, type, status, rc_expiry, insurance_expiry, created_at)
VALUES
  ('11111111-1111-1111-1111-111111111111', 'KL-07-AB-1234', 'Tata', 'Prima 4028.S', 'Open Body', 'Busy', NOW() + INTERVAL '2 years', NOW() + INTERVAL '8 months', NOW() - INTERVAL '300 days'),
  ('11111111-1111-1111-1111-111111111111', 'KL-07-XY-5678', 'Ashok Leyland', 'Dost 1.25', 'Container 20ft', 'Idle', NOW() + INTERVAL '1 year', NOW() + INTERVAL '3 months', NOW() - INTERVAL '200 days'),
  ('11111111-1111-1111-1111-111111111111', 'KL-04-MN-3344', 'BharatBenz', '3523R', 'Flatbed', 'Maintenance', NOW() + INTERVAL '18 months', NOW() + INTERVAL '5 months', NOW() - INTERVAL '400 days'),
  ('33333333-3333-3333-3333-333333333333', 'KL-04-RR-9999', 'Tata', 'Signa 4825', 'Container 40ft', 'Idle', NOW() - INTERVAL '1 month', NOW() + INTERVAL '2 months', NOW() - INTERVAL '250 days'),
  ('33333333-3333-3333-3333-333333333333', 'KL-04-DD-5511', 'Eicher', '6016', 'Open Body', 'Busy', NOW() + INTERVAL '6 months', NOW() - INTERVAL '2 days', NOW() - INTERVAL '180 days'),
  ('55555555-5555-5555-5555-555555555555', 'KL-08-GH-7788', 'Tata', 'LPT 2518', 'Open Body', 'Scrapped', NOW() - INTERVAL '3 years', NOW() - INTERVAL '3 years', NOW() - INTERVAL '500 days'),
  ('88888888-8888-8888-8888-888888888888', 'KL-39-VR-0011', 'Volvo', 'FH', 'Container 40ft', 'Busy', NOW() + INTERVAL '3 years', NOW() + INTERVAL '1 year', NOW() - INTERVAL '100 days'),
  ('88888888-8888-8888-8888-888888888888', 'KL-39-VR-0022', 'Volvo', 'FM', 'Refrigerated', 'Idle', NOW() + INTERVAL '2 years', NOW() + INTERVAL '9 months', NOW() - INTERVAL '90 days');

-- ============================================================
-- 15. REFUNDS
-- ============================================================
INSERT INTO refunds (id, transaction_id, trip_id, entity_id, entity_type, entity_name, category, status, amount_requested, amount_approved, policy_rule, deduction_type, deduction_amt, reason, refund_method, refund_ref, is_gst, credit_note, finance_notes, initiated_by, processed_by, processed_at, created_at)
VALUES
  ('REF-1001', 'TXN-900005', 'TRP-500005', '22222222-2222-2222-2222-222222222222', 'transporter', 'Sunrise Carriers', 'Trip Cancellation', 'Pending Review', 15000, NULL, 'Late Cancellation - Tier 2', 'Dry Run/Platform Penalty', 2500, 'Vehicle broke down en-route to Thrissur pickup point. Requesting penalty waiver due to force majeure.', 'To Original Payment Method', NULL, TRUE, NULL, NULL, 'System Engine', NULL, NULL, NOW() - INTERVAL '7 days'),
  ('REF-1002', 'TXN-900007', 'TRP-500004', '10000000-1000-1000-1000-100000000001', 'company', 'Reliance Retail Ltd.', 'Service Fee Refund', 'Approved', 480, 480, 'N/A', 'N/A', 0, 'Platform routing bug resulted in double charge on commission for Kochi multi-stop delivery.', 'To Wallet', 'PENDING_GATEWAY', TRUE, 'CN-2026-0041', 'Bug verified by engineering. Valid overcharge.', 'Tier 1 Support', 'Admin - Rajesh', NOW() - INTERVAL '11 days', NOW() - INTERVAL '12 days'),
  ('REF-1003', NULL, 'TRP-500008', '44444444-4444-4444-4444-444444444444', 'transporter', 'Malabar Express Movers', 'Manual Adjustment', 'Completed', -5000, -5000, 'TOC Violation - Sect 4.1', 'Fine Passthrough', 0, 'Deduction for unauthorized route deviation near Alappuzha resulting in toll bypass fines charged to platform.', 'Wallet Deduction', 'W_DED_881', FALSE, NULL, 'GPS logs confirm deviation. Fine invoice attached in trip details.', 'Admin - Priya', 'Admin - Priya', NOW() - INTERVAL '27 days', NOW() - INTERVAL '28 days'),
  ('REF-1004', 'TXN-900012', 'TRP-500006', '20000000-2000-2000-2000-200000000002', 'company', 'Tata AutoComp', 'Overcharge Refund', 'Processing', 32000, 32000, 'Container Size Mismatch', 'N/A', 0, 'Platform charged for 40ft container but a 20ft was dispatched from Kozhikode. Requesting differential refund.', 'NEFT', NULL, TRUE, NULL, 'Verified via trip manifest. Gateway transfer in progress.', 'Admin - Rajesh', 'Admin - Rajesh', NULL, NOW() - INTERVAL '3 days'),
  ('REF-1005', NULL, NULL, 'd1000000-0000-0000-0000-000000000001', 'driver', 'Amit Singh', 'Damage Claim', 'Rejected', 8000, 0, 'Cargo Damage Policy 3.2', 'N/A', 0, 'Driver claiming damage compensation for accident on NH-66 near Kochi. No supporting evidence uploaded.', 'To Wallet', NULL, FALSE, NULL, 'Rejected — no GPS log anomaly, no police report, no photographic evidence submitted.', 'Driver App', 'Admin - Priya', NOW() - INTERVAL '8 days', NOW() - INTERVAL '10 days');

-- ============================================================
-- 16. WALLETS
-- ============================================================
INSERT INTO wallets (entity_id, entity_type, entity_name, balance, escrow, pending_payout, total_credits, total_debits, total_refunds, total_fees, bank_account, bank_ifsc, bank_upi, bank_status, kyc_status, account_status, last_txn_at, created_at)
VALUES
  -- Companies
  ('10000000-1000-1000-1000-100000000001', 'company', 'Reliance Retail Ltd.', 1450000, 250000, 12000, 9500000, 8050000, 45000, 180000, '4422XXXXXX90', 'HDFC0001234', NULL, 'Verified', 'Approved', 'Active', NOW() - INTERVAL '2 hours', NOW() - INTERVAL '400 days'),
  ('20000000-2000-2000-2000-200000000002', 'company', 'Tata AutoComp', 820000, 138000, 0, 1200000, 380000, 0, 12000, '1111XXXXXX00', 'SBIN0000300', NULL, 'Pending', 'Pending', 'Active', NOW() - INTERVAL '1 day', NOW() - INTERVAL '30 days'),
  ('40000000-4000-4000-4000-400000000004', 'company', 'MedCore Pharma', 45000, 0, 0, 680000, 635000, 8000, 28000, '3322XXXXXX11', 'ICIC0000123', NULL, 'Verified', 'Approved', 'Suspended', NOW() - INTERVAL '45 days', NOW() - INTERVAL '200 days'),
  ('70000000-7000-7000-7000-700000000007', 'company', 'ColdChain Express', 380000, 45000, 0, 920000, 540000, 0, 38000, '8899XXXXXX44', 'AXISB000001', NULL, 'Verified', 'Approved', 'Active', NOW() - INTERVAL '3 hours', NOW() - INTERVAL '180 days'),
  -- Transporters
  ('11111111-1111-1111-1111-111111111111', 'transporter', 'RoadKing Logistics', 48500, 403000, 41400, 4800000, 4750000, 0, 182000, '9988XXXXXX11', 'ICIC0000123', 'rajesh@okicici', 'Verified', 'Approved', 'Active', NOW() - INTERVAL '4 hours', NOW() - INTERVAL '200 days'),
  ('22222222-2222-2222-2222-222222222222', 'transporter', 'Sunrise Carriers', 12000, 0, 0, 85000, 73000, 0, 3200, '0011XXXXXX83', 'SBIN0000300', NULL, 'Pending', 'Pending', 'Active', NOW() - INTERVAL '1 day', NOW() - INTERVAL '10 days'),
  ('44444444-4444-4444-4444-444444444444', 'transporter', 'Malabar Express Movers', 2400, 0, 0, 18000, 20600, 0, 800, '3333XXXXXX22', 'BARB0VJNXXX', NULL, 'Failed', 'Rejected', 'Suspended', NOW() - INTERVAL '30 days', NOW() - INTERVAL '60 days'),
  ('88888888-8888-8888-8888-888888888888', 'transporter', 'VRL Logistics Ltd.', 920000, 265000, 0, 12800000, 11880000, 0, 485000, '7766XXXXXX99', 'HDFC0004321', 'vrl@okhdfcbank', 'Verified', 'Approved', 'Active', NOW() - INTERVAL '30 minutes', NOW() - INTERVAL '500 days'),
  -- Drivers
  ('d1000000-0000-0000-0000-000000000001', 'driver', 'Amit Singh', 8400, 0, 0, 95000, 86600, 0, 3200, '5544XXXXXX77', 'PUNB0000001', 'amit@upi', 'Verified', 'Approved', 'Active', NOW() - INTERVAL '4 hours', NOW() - INTERVAL '300 days'),
  ('d4000000-0000-0000-0000-000000000004', 'driver', 'Mohammed Irfan', 400, 1000, 0, 5000, 4600, 0, 100, '9900XXXXXX55', 'CNRB0000001', NULL, 'Not Triggered', 'Rejected', 'Suspended', NOW() - INTERVAL '12 days', NOW() - INTERVAL '150 days'),
  ('d5000000-0000-0000-0000-000000000005', 'driver', 'Sunil Gavaskar', 3200, 0, 13500, 28000, 24800, 0, 850, '6677XXXXXX88', 'IOBA0000001', 'sunil@upi', 'Verified', 'Approved', 'Active', NOW() - INTERVAL '6 hours', NOW() - INTERVAL '50 days');

-- ============================================================
-- 17. AUDIT LOGS
-- ============================================================
INSERT INTO audit_logs (id, actor, actor_name, actor_role, category, action, action_full, target, target_id, target_type, severity, prev_value, new_value, status, ip, device, location, module, session_id, request_id, reason, created_at)
VALUES
  ('AL-10042', 'sarah.k', 'Sarah Khan', 'Admin', 'KYC & Compliance', 'Updated KYC Status', 'KYC Approved for entity', 'Reliance Retail Ltd.', '10000000-1000-1000-1000-100000000001', 'Company', 'Standard', 'Pending Review', 'Approved', 'Success', '192.168.1.45', 'Mac Chrome 122', 'Kochi, KL', 'KYC Verification', 'se_k8f2a1', 'req_9f2b31', NULL, NOW() - INTERVAL '2 days'),
  ('AL-10041', 'system', 'System Auto-Rule', 'System', 'Trip Override', 'Route Recalculation Triggered', 'Trip Status Overridden – route recalculated', 'TRP-500009', 'TRP-500009', 'System', 'Medium', 'Distance: 145 km', 'Distance: 178 km (+33 km)', 'Success', 'internal', 'System', 'Server', 'Operations', NULL, 'req_auto_881', 'Road closure detected near Malappuram on NH-544 by GPS routing', NOW() - INTERVAL '2 days'),
  ('AL-10040', 'manoj_fin', 'Manoj Tiwari', 'Finance', 'Financial', 'Manual Payout Authorized', 'Manual payout released from escrow', 'RoadKing Logistics', 'TXN-900002', 'Transporter', 'High Risk', 'Hold', 'Released ₹41,400', 'Success', '10.0.0.12', 'Win Firefox 115', 'Thiruvananthapuram, KL', 'Finance & Payments', 'se_m9f1b2', 'req_f4a12c', 'Verified goods receipt by client at Kochi depot', NOW() - INTERVAL '3 days'),
  ('AL-10039', 'adil_sayed', 'Adil Sayed', 'Super Admin', 'Login', 'Successful Dashboard Login', 'Secure Dashboard Login', 'Admin Panel', 'Platform', 'Admin User', 'Standard', NULL, NULL, 'Success', '203.0.113.1', 'Mac Chrome 122', 'Kochi, KL', 'Authentication', 'se_88f9a2', 'req_l1n42', NULL, NOW() - INTERVAL '4 days'),
  ('AL-10038', 'adil_sayed', 'Adil Sayed', 'Super Admin', 'Admin User', 'Password Force Reset', 'Admin User Password Changed by Super Admin', 'vsingh.mgr', 'USR-M01', 'Admin User', 'High Risk', 'Active password', 'Force reset pending', 'Success', '203.0.113.1', 'Mac Chrome 122', 'Kochi, KL', 'User Management', 'se_88f9a2', 'req_pw_reset_41', 'User reported compromised credentials', NOW() - INTERVAL '5 days'),
  ('AL-10037', 'priya_help', 'Priya Patel', 'Help Desk', 'KYC & Compliance', 'Document Rejection', 'KYC Document Rejected – ID Upload', 'Kerala Freight Lines', 'DOC-8821', 'Transporter', 'Medium', 'Under Review', 'Rejected', 'Success', '192.168.1.88', 'Win Chrome 121', 'Kozhikode, KL', 'KYC Verification', 'se_p4h1a9', 'req_kyc_88', 'Blurred document, unreadable ID number', NOW() - INTERVAL '6 days'),
  ('AL-10036', 'system', 'System Auto-Rule', 'System', 'System & Config', 'RBAC Permission Updated', 'Role permission matrix updated', 'Finance Role', 'ROLE-FIN', 'System', 'High Risk', 'Export: Disabled', 'Export: Enabled', 'Success', 'internal', 'System', 'Server', 'Administration', NULL, 'req_rbac_21', 'Policy RBAC auto-sync', NOW() - INTERVAL '7 days'),
  ('AL-10035', 'sarah.k', 'Sarah Khan', 'Admin', 'Login', 'Failed Login Attempt', 'Failed MFA verification', 'Admin Panel', 'Platform', 'Admin User', 'High Risk', NULL, NULL, 'Failed', '192.168.1.14', 'iOS Safari', 'Thrissur, KL', 'Authentication', NULL, 'req_l_fail_9', 'Invalid OTP entered 3 times', NOW() - INTERVAL '8 days'),
  ('AL-10034', 'manoj_fin', 'Manoj Tiwari', 'Finance', 'Financial', 'Refund Approved', 'Service fee refund approved after bug verification', 'Reliance Retail Ltd.', 'REF-1002', 'Company', 'Medium', 'Pending Review', 'Approved ₹480', 'Success', '10.0.0.12', 'Win Firefox 115', 'Kollam, KL', 'Finance & Payments', 'se_m9f1b3', 'req_ref_002', 'Bug #991 verified by engineering team', NOW() - INTERVAL '11 days'),
  ('AL-10033', 'sarah.k', 'Sarah Khan', 'Admin', 'Profile Change', 'Account Status Change', 'Account suspended due to payment violation', 'MedCore Pharma', '40000000-4000-4000-4000-400000000004', 'Company', 'High Risk', 'Active', 'Suspended', 'Success', '192.168.1.45', 'Mac Chrome 122', 'Kozhikode, KL', 'Company Management', 'se_k8f2a2', 'req_acc_susp_01', 'Multiple overdue invoices beyond 45-day grace period', NOW() - INTERVAL '45 days');

-- ============================================================
-- 18. EXCEPTIONS (cancellation overrides, vehicle swaps, SOS)
-- ============================================================
INSERT INTO exceptions (id, type, trip_id, status, severity, initiated_by, reason_category, reason_detail, original_state, new_state, policy_applied, refund_amount, refund_status, admin_override, override_reason, override_by, dry_run_charge, dry_run_amount, original_vehicle, new_vehicle, original_driver, new_driver, status_at_swap, eta_impact_hrs, driver_name, driver_mobile, vehicle_number, location, issue, response_time_mins, assigned_responder, resolution_notes, resolved_by, resolved_at, is_escalated, escalation_reason, sla_breach, created_at)
VALUES
  ('OVR-9428', 'Cancellation Override', 'TRP-500005', 'Resolved', NULL, 'Admin - Rajesh', 'Consignor Request', 'Consignor request due to missing documents at Thrissur pickup', 'Active', 'Cancelled', 'Standard Cancellation (Pre-Pickup)', 7500, 'Completed', FALSE, NULL, NULL, FALSE, 0, NULL, NULL, NULL, NULL, NULL, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, FALSE, NULL, FALSE, NOW() - INTERVAL '7 days'),
  ('OVR-9311', 'Cancellation Override', 'TRP-500002', 'Pending Review', NULL, 'System Auto', 'No Driver Assigned', 'No driver assignment after 48 hours for Kochi–Thiruvananthapuram route', 'Unassigned', 'Cancelled', 'Auto-Timeout Protocol', 0, 'Not Applicable', FALSE, NULL, NULL, FALSE, 0, NULL, NULL, NULL, NULL, NULL, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, FALSE, NULL, FALSE, NOW() - INTERVAL '3 days'),
  ('OVR-9102', 'Cancellation Override', 'TRP-500003', 'Resolved', NULL, 'Admin - Priya', 'Vehicle Breakdown', 'Vehicle breakdown near Kozhikode, replacement refused', 'Active', 'Cancelled', 'Transit Failure', 42000, 'Initiated', TRUE, 'Full refund to retain VIP client', 'Super Admin - Adil', TRUE, 2500, NULL, NULL, NULL, NULL, NULL, 0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, FALSE, NULL, FALSE, NOW() - INTERVAL '5 days'),
  ('SWP-112', 'Vehicle Swap', 'TRP-500009', 'Resolved', NULL, 'Transporter - RoadKing', NULL, 'Tyre puncture before dispatch from Malappuram', 'Active', 'Active', NULL, 0, NULL, FALSE, NULL, 'Admin - Priya', FALSE, 0, 'KL-04-RR-9999', 'KL-07-XY-5678', 'Rajesh Kumar', 'Rajesh Kumar', 'At Loading', 0, NULL, NULL, NULL, NULL, NULL, NULL, 'Admin - Priya', NULL, NULL, NULL, FALSE, NULL, FALSE, NOW() - INTERVAL '2 days'),
  ('SWP-098', 'Driver Swap', 'TRP-500001', 'Resolved', NULL, 'Admin - Rajesh', NULL, 'Driver reported sick at Thrissur depot', 'Active', 'Active', NULL, 0, NULL, FALSE, NULL, 'Admin - Rajesh', FALSE, 0, 'KL-07-AB-1234', 'KL-07-AB-1234', 'Amit Singh', 'Prakash Nair', 'In Transit', 4.5, NULL, NULL, NULL, NULL, NULL, NULL, 'Admin - Rajesh', NULL, NULL, NULL, FALSE, NULL, FALSE, NOW() - INTERVAL '1 day'),
  ('SOS-991', 'SOS', 'TRP-500006', 'Active', 'Critical', 'Driver', NULL, NULL, NULL, NULL, NULL, 0, NULL, FALSE, NULL, NULL, FALSE, 0, NULL, NULL, NULL, NULL, NULL, 0, 'Sanjay Dutt', '+91 90901 23456', 'KL-16-PQ-7782', 'NH-66, near Kannur', 'Driver pressed SOS — vehicle surrounded, goods at risk', 12, 'Admin - Rajesh', NULL, NULL, NULL, TRUE, 'Medical response may be required', FALSE, NOW() - INTERVAL '6 hours'),
  ('SOS-882', 'SOS', 'TRP-500008', 'Resolved', 'High', 'Company', NULL, NULL, NULL, NULL, NULL, 0, NULL, FALSE, NULL, NULL, FALSE, 0, NULL, NULL, NULL, NULL, NULL, 0, 'Mohammed Irfan', '+91 99887 00000', 'KL-11-BT-1122', 'Alappuzha Warehouse Gate 4', 'Suspicious activity near cargo at Alappuzha', 4, 'Admin - Priya', 'Local authorities notified, cargo secured.', 'Admin - Priya', NOW() - INTERVAL '28 days', FALSE, NULL, FALSE, NOW() - INTERVAL '29 days'),
  ('SOS-773', 'SOS', 'TRP-500011', 'Resolved', 'Medium', 'Driver', NULL, NULL, NULL, NULL, NULL, 0, NULL, FALSE, NULL, NULL, FALSE, 0, NULL, NULL, NULL, NULL, NULL, 0, 'Ram Babu Yadav', '+91 66554 33221', 'KL-08-XP-0011', 'Rest Stop, Kottayam–Kochi Hwy', 'Engine overheating near Kottayam', 25, 'Admin - Rajesh', 'Mechanic arranged. Vehicle swap initiated.', 'Admin - Rajesh', NOW() - INTERVAL '7 days', FALSE, NULL, TRUE, NOW() - INTERVAL '8 days');

-- ============================================================
-- 19. KYC DOCUMENTS (all entity types, statuses, doc types)
-- ============================================================
INSERT INTO kyc_documents (entity_id, entity_type, doc_type, id_number, expiry_date, status, file_url, verified_at, verified_by, created_at)
VALUES
  -- Companies
  ('10000000-1000-1000-1000-100000000001', 'company', 'GST Certificate', '32AABCU9603R1ZM', NULL, 'Approved', '/docs/reliance_gst.pdf', NOW() - INTERVAL '380 days', 'Priya Patel', NOW() - INTERVAL '400 days'),
  ('10000000-1000-1000-1000-100000000001', 'company', 'PAN Card', 'AABCU9603R', NULL, 'Approved', '/docs/reliance_pan.pdf', NOW() - INTERVAL '380 days', 'Priya Patel', NOW() - INTERVAL '400 days'),
  ('10000000-1000-1000-1000-100000000001', 'company', 'Trade License', 'TL-KL-2024-11847', '2027-03-31', 'Approved', '/docs/reliance_trade.pdf', NOW() - INTERVAL '380 days', 'Priya Patel', NOW() - INTERVAL '400 days'),
  ('20000000-2000-2000-2000-200000000002', 'company', 'GST Certificate', '32AADCT1234R1ZN', NULL, 'Pending', '/docs/tata_gst.pdf', NULL, NULL, NOW() - INTERVAL '30 days'),
  ('20000000-2000-2000-2000-200000000002', 'company', 'PAN Card', 'AADCT1234R', NULL, 'Pending', '/docs/tata_pan.pdf', NULL, NULL, NOW() - INTERVAL '30 days'),
  ('40000000-4000-4000-4000-400000000004', 'company', 'GST Certificate', '32AAHCM9876R1ZP', NULL, 'Approved', '/docs/medcore_gst.pdf', NOW() - INTERVAL '180 days', 'Sarah Khan', NOW() - INTERVAL '200 days'),
  ('60000000-6000-6000-6000-600000000006', 'company', 'GST Certificate', '32AAKCS5432R1ZQ', NULL, 'Rejected', '/docs/shellcon_gst.pdf', NOW() - INTERVAL '240 days', 'Priya Patel', NOW() - INTERVAL '250 days'),

  -- Transporters
  ('11111111-1111-1111-1111-111111111111', 'transporter', 'GST Certificate', '32AAFCR1234R1ZR', NULL, 'Approved', '/docs/roadking_gst.pdf', NOW() - INTERVAL '190 days', 'Sarah Khan', NOW() - INTERVAL '200 days'),
  ('11111111-1111-1111-1111-111111111111', 'transporter', 'Fleet Insurance', 'FI-KL-2026-RK-045', '2027-06-30', 'Approved', '/docs/roadking_fleet_ins.pdf', NOW() - INTERVAL '190 days', 'Sarah Khan', NOW() - INTERVAL '200 days'),
  ('22222222-2222-2222-2222-222222222222', 'transporter', 'GST Certificate', '32AAGCS5678R1ZS', NULL, 'Pending', '/docs/sunrise_gst.pdf', NULL, NULL, NOW() - INTERVAL '10 days'),
  ('33333333-3333-3333-3333-333333333333', 'transporter', 'Bank Verification Letter', 'BVL-KL-2026-KFL', NULL, 'Pending', '/docs/kfreight_bank.pdf', NULL, NULL, NOW() - INTERVAL '85 days'),
  ('55555555-5555-5555-5555-555555555555', 'transporter', 'Fleet Insurance', 'FI-KL-2023-WG-018', '2024-01-15', 'Rejected', '/docs/westernghats_fleet_ins.pdf', NOW() - INTERVAL '140 days', 'Priya Patel', NOW() - INTERVAL '150 days'),
  ('66666666-6666-6666-6666-666666666666', 'transporter', 'PAN Card', 'AAHCP6666R', NULL, 'Rejected', '/docs/phantom_pan_blurry.pdf', NOW() - INTERVAL '290 days', 'Priya Patel', NOW() - INTERVAL '300 days'),

  -- Drivers
  ('d1000000-0000-0000-0000-000000000001', 'driver', 'Driving License', 'KL-07-DL-2021-55123', '2028-05-15', 'Approved', '/docs/amit_dl.pdf', NOW() - INTERVAL '290 days', 'Priya Patel', NOW() - INTERVAL '300 days'),
  ('d1000000-0000-0000-0000-000000000001', 'driver', 'Aadhar Card', 'XXXX-XXXX-1234', NULL, 'Approved', '/docs/amit_aadhar.pdf', NOW() - INTERVAL '290 days', 'Priya Patel', NOW() - INTERVAL '300 days'),
  ('d3000000-0000-0000-0000-000000000003', 'driver', 'Driving License', 'KL-04-DL-2019-78200', '2025-11-30', 'Approved', '/docs/rajesh_dl.pdf', NOW() - INTERVAL '195 days', 'Priya Patel', NOW() - INTERVAL '200 days'),
  ('d4000000-0000-0000-0000-000000000004', 'driver', 'Aadhar Card', 'XXXX-XXXX-5678', NULL, 'Rejected', '/docs/irfan_aadhar_unclear.pdf', NOW() - INTERVAL '140 days', 'Priya Patel', NOW() - INTERVAL '150 days'),
  ('d7000000-0000-0000-0000-000000000007', 'driver', 'Driving License', 'KL-08-DL-2018-99100', '2025-06-01', 'Rejected', '/docs/rambabu_dl_expired.pdf', NOW() - INTERVAL '390 days', 'Sarah Khan', NOW() - INTERVAL '400 days'),
  ('d8000000-0000-0000-0000-000000000008', 'driver', 'Driving License', 'KL-16-DL-2024-12340', '2030-02-28', 'Pending', '/docs/sanjay_dl.pdf', NULL, NULL, NOW() - INTERVAL '2 days'),
  ('d8000000-0000-0000-0000-000000000008', 'driver', 'Aadhar Card', 'XXXX-XXXX-9012', NULL, 'Pending', '/docs/sanjay_aadhar.pdf', NULL, NULL, NOW() - INTERVAL '2 days');

-- ============================================================
-- 20. ADDITIONAL TICKETS (fill missing types & scenarios)
-- ============================================================
INSERT INTO tickets (id, entity_id, entity_type, type, subject, status, priority, trip_id, amount, assigned_group, assigned_to, created_at, updated_at)
VALUES
  -- KYC Issue (missing type)
  ('KYC00000001', '55555555-5555-5555-5555-555555555555', 'transporter', 'KYC Issue', 'KYC documents expired — fleet insurance lapsed since Jan 2024', 'Open', 'High', NULL, NULL, 'Compliance', 'Priya Patel', NOW() - INTERVAL '2 days', NOW() - INTERVAL '1 day'),
  ('KYC00000002', 'd7000000-0000-0000-0000-000000000007', 'driver', 'KYC Issue', 'Driving license expired — needs renewal before trip assignment', 'Pending', 'Critical', NULL, NULL, 'Compliance', 'Priya Patel', NOW() - INTERVAL '1 day', NOW()),

  -- Driver entity tickets (broader coverage)
  ('DRV-TCK-001', 'd1000000-0000-0000-0000-000000000001', 'driver', 'Technical', 'Unable to update bank details in driver app', 'Open', 'Medium', NULL, NULL, 'Support', 'Unassigned', NOW() - INTERVAL '1 day', NOW() - INTERVAL '1 day'),
  ('DRV-TCK-002', 'd5000000-0000-0000-0000-000000000005', 'driver', 'Billing', 'Trip payout TRP-500007 shows incorrect amount', 'Open', 'Medium', 'TRP-500007', 13500, 'Finance', 'Ravi Menon', NOW() - INTERVAL '2 days', NOW() - INTERVAL '2 days'),
  ('DRV-TCK-003', 'd3000000-0000-0000-0000-000000000003', 'driver', 'General Support', 'Request for trip reassignment after vehicle breakdown', 'Closed', 'Low', 'TRP-500003', NULL, 'Operations', 'Ops Team Lead', NOW() - INTERVAL '5 days', NOW() - INTERVAL '4 days'),

  -- Additional company tickets for variety
  ('TCK-CON-005', '40000000-4000-4000-4000-400000000004', 'company', 'Support', 'Account suspended — requesting reinstatement review', 'Pending', 'Critical', NULL, NULL, 'Compliance', 'Sarah Khan', NOW() - INTERVAL '4 days', NOW() - INTERVAL '3 days'),
  ('TCK-CON-006', '70000000-7000-7000-7000-700000000007', 'company', 'Technical', 'GPS tracking not updating for trip TRP-500007', 'Resolved', 'Medium', 'TRP-500007', NULL, 'Engineering', 'Alok Kumar', NOW() - INTERVAL '3 days', NOW() - INTERVAL '2 days'),

  -- Additional transporter tickets
  ('TCK-TON-005', '88888888-8888-8888-8888-888888888888', 'transporter', 'Fund Release', 'Pending settlement for TRP-500006 — SOS resolved, request payout', 'Open', 'Critical', 'TRP-500006', 265000, 'Finance', 'Ravi Menon', NOW() - INTERVAL '5 hours', NOW() - INTERVAL '4 hours'),
  ('TCK-TON-006', '33333333-3333-3333-3333-333333333333', 'transporter', 'Refund Request', 'Refund for dry run charge on cancelled load LOD-800006', 'Pending', 'Medium', NULL, 2500, 'Finance', 'Arjun Nair', NOW() - INTERVAL '3 days', NOW() - INTERVAL '2 days');

-- ============================================================
-- 21. ADDITIONAL REVIEWS (broader rating spectrum)
-- ============================================================
INSERT INTO reviews (trip_id, reviewer_id, reviewee_id, rating, comment, status, created_at)
VALUES
  ('TRP-500012', '20000000-2000-2000-2000-200000000002', 'd1000000-0000-0000-0000-000000000001', 5, 'Driver Amit delivered industrial machinery to Kochi with extreme care. Zero damage. Outstanding performance.', 'Active', NOW() - INTERVAL '38 days'),
  ('TRP-500009', '10000000-1000-1000-1000-100000000001', 'd6000000-0000-0000-0000-000000000006', 4, 'Prakash Nair handled the Malappuram to Thrissur run efficiently. Minor delay at Ponnani toll but communicated well.', 'Active', NOW() - INTERVAL '2 days'),
  ('TRP-500007', '70000000-7000-7000-7000-700000000007', 'd5000000-0000-0000-0000-000000000005', 5, 'Sunil delivered frozen goods from Kollam perfectly. Temperature maintained throughout. Excellent driver.', 'Active', NOW() - INTERVAL '1 day'),
  ('TRP-500006', '20000000-2000-2000-2000-200000000002', 'd8000000-0000-0000-0000-000000000008', 2, 'SOS triggered during trip — driver panicked and was unresponsive to admin calls for 30 minutes.', 'Flagged', NOW() - INTERVAL '5 hours'),
  ('TRP-500003', '40000000-4000-4000-4000-400000000004', '33333333-3333-3333-3333-333333333333', 1, 'Kerala Freight Lines vehicle broke down after 50km. No replacement offered for 24 hours. Pharmaceuticals were temperature-sensitive.', 'Active', NOW() - INTERVAL '4 days');

-- ============================================================
-- 22. ADDITIONAL REWARDS (diverse event scenarios)
-- ============================================================
INSERT INTO rewards (entity_id, entity_type, event, points, type, created_at)
VALUES
  ('d5000000-0000-0000-0000-000000000005', 'driver', 'Perfect Delivery Score (5 consecutive 5-star)', 300, 'Credit', NOW() - INTERVAL '10 days'),
  ('70000000-7000-7000-7000-700000000007', 'company', 'Cold Chain Excellence Award Q1 2026', 500, 'Credit', NOW() - INTERVAL '15 days'),
  ('22222222-2222-2222-2222-222222222222', 'transporter', 'Late Cancellation Penalty', 150, 'Debit', NOW() - INTERVAL '7 days'),
  ('d3000000-0000-0000-0000-000000000003', 'driver', 'Safety Violation — DL Expired', 200, 'Debit', NOW() - INTERVAL '3 days'),
  ('88888888-8888-8888-8888-888888888888', 'transporter', 'Enterprise Partner Tier Upgrade', 1000, 'Credit', NOW() - INTERVAL '20 days'),
  ('10000000-1000-1000-1000-100000000001', 'company', 'Early Payment Bonus — 3 invoices settled before due', 150, 'Credit', NOW() - INTERVAL '5 days');

-- ============================================================
-- 23. PL/pgSQL AUTO-FILLER FOR RELATIONAL INTEGRITY
-- Dynamically generates missing trips, loads, vehicles and reviews to strictly
-- align physical database rows with the hardcoded aggregate numbers (e.g. 320 total_trips)
-- ============================================================
DO $$
DECLARE
    -- Cursors
    c RECORD;
    t RECORD;
    d RECORD;
    -- Counters
    missing_trips INT;
    missing_vehicles INT;
    i INT;
    -- Generated IDs
    new_load_id TEXT;
    new_trip_id TEXT;
BEGIN
    -- 1. COMPANIES (Loads & Trips Auto-Filler)
    FOR c IN SELECT id, total_trips FROM companies WHERE total_trips > 0 LOOP
        SELECT COUNT(*) INTO missing_trips FROM trips WHERE company_id = c.id;
        IF c.total_trips > missing_trips THEN
            missing_trips := c.total_trips - missing_trips;
            IF missing_trips > 10 THEN
                missing_trips := 10;
            END IF;
            FOR i IN 1..missing_trips LOOP
                new_load_id := 'LOD-C' || substr(replace(c.id::text, '-', ''), 1, 4) || '-' || i;
                new_trip_id := 'TRP-C' || substr(replace(c.id::text, '-', ''), 1, 4) || '-' || i;
                
                INSERT INTO loads (id, company_id, source, destination, cargo_type, weight_tons, vehicle_req, status, budget, created_at)
                VALUES (new_load_id, c.id, 'Auto Kochi', 'Auto Trivandrum', 'Generated Goods', 15.0, 'Auto-Truck', 'Untouched', 25000, NOW() - (i || ' days')::INTERVAL)
                ON CONFLICT (id) DO NOTHING;
                
                INSERT INTO trips (id, load_id, company_id, status, amount, payment_status, start_date, end_date)
                VALUES (new_trip_id, new_load_id, c.id, 'Completed', 25000, 'Paid', NOW() - (i || ' days')::INTERVAL, NOW() - ((i-1) || ' days')::INTERVAL)
                ON CONFLICT (id) DO NOTHING;
            END LOOP;
        END IF;
    END LOOP;

    -- 2. TRANSPORTERS (Trips Filler)
    FOR t IN SELECT id, total_trips FROM transporters WHERE total_trips > 0 LOOP
        SELECT COUNT(*) INTO missing_trips FROM trips WHERE transporter_id = t.id;
        IF t.total_trips > missing_trips THEN
            missing_trips := t.total_trips - missing_trips;
            IF missing_trips > 10 THEN
                missing_trips := 10;
            END IF;
            FOR i IN 1..missing_trips LOOP
                new_load_id := 'LOD-T' || substr(replace(t.id::text, '-', ''), 1, 4) || '-' || i;
                new_trip_id := 'TRP-T' || substr(replace(t.id::text, '-', ''), 1, 4) || '-' || i;
                
                INSERT INTO loads (id, company_id, source, destination, cargo_type, weight_tons, vehicle_req, status, budget, created_at)
                VALUES (new_load_id, '10000000-1000-1000-1000-100000000001', 'Auto Kozhikode', 'Auto Kannur', 'Transporter Goods', 10.0, 'Auto-Truck', 'Untouched', 30000, NOW() - (i || ' days')::INTERVAL)
                ON CONFLICT (id) DO NOTHING;
                
                INSERT INTO trips (id, load_id, transporter_id, company_id, status, amount, payment_status, start_date, end_date)
                VALUES (new_trip_id, new_load_id, t.id, '10000000-1000-1000-1000-100000000001', 'Completed', 30000, 'Paid', NOW() - (i || ' days')::INTERVAL, NOW() - ((i-1) || ' days')::INTERVAL)
                ON CONFLICT (id) DO NOTHING;
            END LOOP;
        END IF;
    END LOOP;

    -- 3. DRIVERS (Trips Filler)
    FOR d IN SELECT id, total_trips FROM drivers WHERE total_trips > 0 LOOP
        SELECT COUNT(*) INTO missing_trips FROM trips WHERE driver_id = d.id;
        IF d.total_trips > missing_trips THEN
            missing_trips := d.total_trips - missing_trips;
            IF missing_trips > 10 THEN
                missing_trips := 10;
            END IF;
            FOR i IN 1..missing_trips LOOP
                new_load_id := 'LOD-D' || substr(replace(d.id::text, '-', ''), 1, 4) || '-' || i;
                new_trip_id := 'TRP-D' || substr(replace(d.id::text, '-', ''), 1, 4) || '-' || i;
                
                INSERT INTO loads (id, company_id, source, destination, cargo_type, weight_tons, vehicle_req, status, budget, created_at)
                VALUES (new_load_id, '10000000-1000-1000-1000-100000000001', 'Auto Palakkad', 'Auto Thrissur', 'Driver Goods', 5.0, 'Auto-Truck', 'Untouched', 12000, NOW() - (i || ' days')::INTERVAL)
                ON CONFLICT (id) DO NOTHING;
                
                INSERT INTO trips (id, load_id, driver_id, company_id, status, amount, payment_status, start_date, end_date)
                VALUES (new_trip_id, new_load_id, d.id, '10000000-1000-1000-1000-100000000001', 'Completed', 12000, 'Paid', NOW() - (i || ' days')::INTERVAL, NOW() - ((i-1) || ' days')::INTERVAL)
                ON CONFLICT (id) DO NOTHING;
            END LOOP;
        END IF;
    END LOOP;

    -- 4. VEHICLE FLEET SIZES
    FOR t IN SELECT id, fleet_size FROM transporters WHERE fleet_size > 0 LOOP
        SELECT COUNT(*) INTO missing_vehicles FROM vehicles WHERE transporter_id = t.id;
        IF t.fleet_size > missing_vehicles THEN
            missing_vehicles := t.fleet_size - missing_vehicles;
            IF missing_vehicles > 5 THEN
                missing_vehicles := 5;
            END IF;
            FOR i IN 1..missing_vehicles LOOP
                INSERT INTO vehicles (transporter_id, reg_no, make, model, type, status, rc_expiry, insurance_expiry)
                VALUES (t.id, 'KL-99-A' || substr(replace(t.id::text, '-', ''), 1, 2) || '-' || LPAD(i::text, 4, '0'), 'Auto-Gen', 'Truck', 'Container', 'Idle', NOW() + INTERVAL '1 year', NOW() + INTERVAL '1 year')
                ON CONFLICT DO NOTHING;
            END LOOP;
        END IF;
    END LOOP;

    -- 5. WALLET ENSURANCE (Required for Payouts Join)
    FOR t IN SELECT id, name FROM transporters LOOP
        INSERT INTO wallets (entity_id, entity_type, entity_name, balance, bank_account, bank_ifsc, bank_status, kyc_status, account_status)
        VALUES (t.id::text, 'transporter', t.name, 50000, '9988XXXXXX' || substr(replace(t.id::text, '-', ''), 1, 2), 'ICIC0000123', 'Verified', 'Approved', 'Active')
        ON CONFLICT (entity_id) DO NOTHING;
    END LOOP;

    FOR d IN SELECT id, name FROM drivers LOOP
        INSERT INTO wallets (entity_id, entity_type, entity_name, balance, bank_account, bank_ifsc, bank_status, kyc_status, account_status)
        VALUES (d.id::text, 'driver', d.name, 15000, '1122XXXXXX' || substr(replace(d.id::text, '-', ''), 1, 2), 'HDFC0001234', 'Verified', 'Approved', 'Active')
        ON CONFLICT (entity_id) DO NOTHING;
    END LOOP;

    -- 6. PAYOUT TRANSACTIONS GENERATION
    -- Populates the Finance Payouts page with diverse statuses and types
    FOR t IN SELECT id, transporter_id, driver_id, amount, created_at FROM trips WHERE status = 'Completed' LIMIT 100 LOOP
        IF t.transporter_id IS NOT NULL THEN
            -- Generate a Final Settlement for Transporter
            INSERT INTO transactions (id, trip_id, transporter_id, type, amount, fee_deducted, status, method, bank_ref, initiated_by, created_at)
            VALUES ('TXN-FIN-' || t.id, t.id, t.transporter_id, 'Final Settlements', t.amount, t.amount * 0.05, 'Cleared', 'NEFT', 'BANK-REF-' || t.id, 'System Engine', t.created_at + INTERVAL '2 days')
            ON CONFLICT (id) DO NOTHING;
        END IF;
        
        IF t.driver_id IS NOT NULL THEN
            -- Generate an Advance Release for Driver
            INSERT INTO transactions (id, trip_id, driver_id, type, amount, fee_deducted, status, method, bank_ref, initiated_by, created_at)
            VALUES ('TXN-ADV-' || t.id, t.id, t.driver_id, 'Advance Releases', t.amount * 0.4, t.amount * 0.02, 
                    CASE WHEN random() > 0.3 THEN 'Pending' ELSE 'Failed' END, 
                    'UPI', NULL, 'Admin - Rajesh', t.created_at + INTERVAL '1 hour')
            ON CONFLICT (id) DO NOTHING;
        END IF;
    END LOOP;

END $$;
