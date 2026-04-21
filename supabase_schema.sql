-- Ziptruck Database Schema (Refined for Advanced UI Features)
-- -------------------------------------------------------------

-- Clear existing data if any (Ensures a clean state for testing)
DROP TABLE IF EXISTS trips CASCADE;
DROP TABLE IF EXISTS loads CASCADE;
DROP TABLE IF EXISTS drivers CASCADE;
DROP TABLE IF EXISTS transporters CASCADE;
DROP TABLE IF EXISTS companies CASCADE;

-- 1. COMPANIES (Shippers)
CREATE TABLE companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT,
  contact_person TEXT,
  contact_email TEXT,
  business_type TEXT DEFAULT 'Logistics',
  address TEXT,
  kyc_status TEXT DEFAULT 'Pending' CHECK (kyc_status IN ('Pending', 'Approved', 'Rejected', 'Resubmitted')),
  account_status TEXT DEFAULT 'Active' CHECK (account_status IN ('Active', 'Inactive', 'Suspended', 'Blocked', 'Pending')),
  avg_rating DECIMAL(3, 2) DEFAULT 0,
  total_trips INTEGER DEFAULT 0,
  has_expired_docs BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. TRANSPORTERS (Logistics Partners)
CREATE TABLE transporters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT,
  contact_person TEXT,
  fleet_size INTEGER DEFAULT 0,
  avg_rating DECIMAL(3, 2) DEFAULT 0,
  kyc_status TEXT DEFAULT 'Pending' CHECK (kyc_status IN ('Pending', 'Approved', 'Rejected', 'Resubmitted')),
  account_status TEXT DEFAULT 'Active' CHECK (account_status IN ('Active', 'Inactive', 'Suspended', 'Blocked', 'Pending')),
  total_trips INTEGER DEFAULT 0,
  has_expired_docs BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. DRIVERS
CREATE TABLE drivers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  transporter_id UUID REFERENCES transporters(id) ON DELETE SET NULL,
  vehicle_number TEXT,
  kyc_status TEXT DEFAULT 'Pending' CHECK (kyc_status IN ('Pending', 'Approved', 'Rejected', 'Resubmitted')),
  account_status TEXT DEFAULT 'Active' CHECK (account_status IN ('Active', 'Inactive', 'Suspended', 'Blocked', 'Pending')),
  rating DECIMAL(3, 2) DEFAULT 0,
  total_trips INTEGER DEFAULT 0,
  dl_expiry_status TEXT DEFAULT 'Valid' CHECK (dl_expiry_status IN ('Valid', 'Expired', 'Near Expiry')),
  type TEXT DEFAULT 'Heavy Vehicle Driver',
  has_expired_docs BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. LOADS (Pre-trip load postings)
CREATE TABLE loads (
  id TEXT PRIMARY KEY, -- e.g., LOD-800001
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  source TEXT NOT NULL,
  destination TEXT NOT NULL,
  cargo_type TEXT,
  weight_tons DECIMAL(10, 2),
  vehicle_req TEXT,
  status TEXT DEFAULT 'Untouched' CHECK (status IN ('Untouched', 'Private', 'Failed', 'Rejected', 'Expired', 'High-Value', 'Fragile')),
  budget DECIMAL(15, 2),
  is_high_value BOOLEAN DEFAULT FALSE,
  is_fragile BOOLEAN DEFAULT FALSE,
  is_insurance_required BOOLEAN DEFAULT FALSE,
  expiration_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. TRIPS (Confirmed assignments)
CREATE TABLE trips (
  id TEXT PRIMARY KEY, -- e.g., TRP-500001
  load_id TEXT REFERENCES loads(id) ON DELETE CASCADE,
  driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
  transporter_id UUID REFERENCES transporters(id) ON DELETE SET NULL,
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active', 'Completed', 'Cancelled', 'Stuck / Delayed', 'Payment Pending', 'Unassigned')),
  amount DECIMAL(15, 2),
  payment_status TEXT DEFAULT 'Pending' CHECK (payment_status IN ('Paid', 'Pending', 'In Escrow', 'Failed')),
  start_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  end_date TIMESTAMP WITH TIME ZONE,
  is_blacklisted BOOLEAN DEFAULT FALSE,
  is_modified BOOLEAN DEFAULT FALSE,
  has_sos BOOLEAN DEFAULT FALSE,
  is_overdue BOOLEAN DEFAULT FALSE
);

-- Seed Data (Scenarios for Testing)
-- -------------------------------

-- 1. Seed Transporters
INSERT INTO transporters (id, name, phone, contact_person, fleet_size, avg_rating, kyc_status, account_status, total_trips)
VALUES 
  ('11111111-1111-1111-1111-111111111111', 'RoadKing Transport', '+91 98450 12345', 'Rajesh Mehta', 45, 4.8, 'Approved', 'Active', 150),
  ('22222222-2222-2222-2222-222222222222', 'VRL Travels', '+91 87654 09876', 'Suresh Babu', 12, 3.2, 'Pending', 'Active', 10);

-- 2. Seed Companies
INSERT INTO companies (id, name, phone, contact_person, business_type, kyc_status, total_trips)
VALUES 
  ('33333333-3333-3333-3333-333333333333', 'Reliance Retail', '+91 92343 62838', 'Dinesh Kumar', 'Retail', 'Approved', 85),
  ('44444444-4444-4444-4444-444444444444', 'Tata Motors', '+91 98765 43210', 'Ramesh Patel', 'Manufacturing', 'Pending', 12);

-- 3. Seed Drivers
INSERT INTO drivers (name, phone, transporter_id, rating, kyc_status, account_status, total_trips)
VALUES 
  ('Amit Singh', '+91 91234 50987', '11111111-1111-1111-1111-111111111111', 4.5, 'Approved', 'Active', 42),
  ('Vikram Rathore', '+91 99887 76655', '22222222-2222-2222-2222-222222222222', 2.1, 'Rejected', 'Suspended', 5);

-- 4. Seed Loads
INSERT INTO loads (id, company_id, source, destination, cargo_type, budget, status, is_high_value)
VALUES 
  ('LOD-800001', '33333333-3333-3333-3333-333333333333', 'Mumbai', 'Delhi', 'Electronics', 45000, 'Untouched', FALSE),
  ('LOD-800002', '44444444-4444-4444-4444-444444444444', 'Bangalore', 'Chennai', 'Auto Parts', 120000, 'High-Value', TRUE);

-- 5. Seed Trips
INSERT INTO trips (id, load_id, driver_id, transporter_id, company_id, status, amount, payment_status)
VALUES 
  ('TRP-500001', 'LOD-800002', (SELECT id FROM drivers WHERE name='Amit Singh'), '11111111-1111-1111-1111-111111111111', '44444444-4444-4444-4444-444444444444', 'Active', 55000, 'Pending'),
  ('TRP-500002', 'LOD-800001', NULL, NULL, '33333333-3333-3333-3333-333333333333', 'Unassigned', 32000, 'Pending');

-- 6. TRANSACTIONS
CREATE TABLE transactions (
  id TEXT PRIMARY KEY,
  trip_id TEXT REFERENCES trips(id) ON DELETE SET NULL,
  transporter_id UUID REFERENCES transporters(id) ON DELETE CASCADE,
  driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
  type TEXT CHECK (type IN ('Advance', 'Final Settlement', 'Refund', 'Payout', 'Advance Credit', 'Final Credit', 'Withdrawal')),
  amount DECIMAL(15, 2) NOT NULL,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Success', 'Pending', 'Failed')),
  bank_ref TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. INVOICES
CREATE TABLE invoices (
  id TEXT PRIMARY KEY,
  trip_id TEXT REFERENCES trips(id) ON DELETE SET NULL,
  transporter_id UUID REFERENCES transporters(id) ON DELETE CASCADE,
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  amount DECIMAL(15, 2) NOT NULL,
  platform_fee DECIMAL(15, 2) NOT NULL,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Paid', 'Pending', 'Overdue')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Seed Transactions
INSERT INTO transactions (id, trip_id, transporter_id, type, amount, status)
VALUES 
  ('TXN-800001', 'TRP-500001', '11111111-1111-1111-1111-111111111111', 'Advance', 20000, 'Success'),
  ('TXN-800002', 'TRP-500001', '11111111-1111-1111-1111-111111111111', 'Final Settlement', 35000, 'Pending');

