-- Ziptruck Database Schema
-- ------------------------------------------------------------

-- 1. COMPANIES (Shippers)
CREATE TABLE IF NOT EXISTS companies (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT,
  contact_person TEXT,
  total_trips INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. TRANSPORTERS (Logistics Partners)
CREATE TABLE IF NOT EXISTS transporters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT,
  contact_person TEXT,
  fleet_size INTEGER DEFAULT 0,
  avg_rating DECIMAL(3, 2) DEFAULT 0,
  kyc_status TEXT DEFAULT 'Pending' CHECK (kyc_status IN ('Pending', 'Approved', 'Rejected', 'Resubmitted')),
  account_status TEXT DEFAULT 'Active' CHECK (account_status IN ('Active', 'Inactive', 'Suspended', 'Blocked')),
  total_trips INTEGER DEFAULT 0,
  has_expired_docs BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. DRIVERS
CREATE TABLE IF NOT EXISTS drivers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transporter_id UUID REFERENCES transporters(id),
  name TEXT NOT NULL,
  phone TEXT,
  aadhaar_last_4 TEXT,
  dl_number TEXT,
  dl_expiry DATE,
  rating DECIMAL(3, 2) DEFAULT 0,
  kyc_status TEXT DEFAULT 'Pending' CHECK (kyc_status IN ('Pending', 'Approved', 'Rejected')),
  account_status TEXT DEFAULT 'Active' CHECK (account_status IN ('Active', 'Suspended', 'Blocked')),
  vehicle_number TEXT,
  vehicle_type TEXT,
  balance_points INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. TRIPS
CREATE TABLE IF NOT EXISTS trips (
  id TEXT PRIMARY KEY, -- e.g., TRP-200001
  company_id UUID REFERENCES companies(id),
  transporter_id UUID REFERENCES transporters(id),
  driver_id UUID REFERENCES drivers(id),
  route TEXT NOT NULL,
  start_date DATE,
  amount DECIMAL(12, 2),
  platform_fee_percentage DECIMAL(5, 2) DEFAULT 3.00,
  payment_status TEXT CHECK (payment_status IN ('Paid', 'Pending', 'In Escrow', 'Failed')),
  trip_status TEXT CHECK (trip_status IN ('Active', 'Completed', 'Cancelled', 'Orphan')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. LOADS (Monitoring)
CREATE TABLE IF NOT EXISTS loads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  source TEXT NOT NULL,
  destination TEXT NOT NULL,
  weight_tons DECIMAL(10, 2),
  cargo_type TEXT,
  status TEXT CHECK (status IN ('Open', 'In Progress', 'Delivered', 'Cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. KYC DOCUMENTS
CREATE TABLE IF NOT EXISTS kyc_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id UUID NOT NULL, -- Can be company_id, transporter_id, or driver_id
  entity_type TEXT CHECK (entity_type IN ('company', 'transporter', 'driver')),
  document_name TEXT NOT NULL,
  document_url TEXT,
  status TEXT CHECK (status IN ('Pending', 'Verified', 'Rejected')),
  rejection_reason TEXT,
  expiry_date DATE,
  verified_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- SEED DATA (Scenarios for Testing)
-- ------------------------------------------------------------

-- Seed Companies
INSERT INTO companies (name, phone, contact_person, total_trips)
VALUES 
  ('ABC Logistics Pvt Ltd', '+91 92343 62838', 'Dinesh Kumar', 189),
  ('FastTrack Transport Co', '+91 98765 43210', 'Ramesh Patel', 121);

-- Seed Transporters (Varying Scenarios)
INSERT INTO transporters (name, phone, contact_person, fleet_size, avg_rating, kyc_status, account_status)
VALUES 
  ('RoadKing Transport', '+91 98450 12345', 'Amit Singh', 45, 4.2, 'Approved', 'Active'),
  ('LowRating Movers', '+91 88776 65544', 'Suresh Pillai', 5, 2.8, 'Rejected', 'Suspended'),
  ('Newbie Logistics', '+91 77665 54433', 'Kiran Das', 2, 0.0, 'Pending', 'Active');

-- Seed Drivers
INSERT INTO drivers (name, phone, transporter_id, vehicle_number, kyc_status, rating)
SELECT 'Rajesh Kumar', '+91 98450 12345', id, 'KA-01-AB-1234', 'Approved', 4.5
FROM transporters WHERE name = 'RoadKing Transport' LIMIT 1;

-- Seed Trips
INSERT INTO trips (id, company_id, transporter_id, driver_id, route, amount, trip_status, payment_status)
SELECT 
  'TRP-200001', 
  (SELECT id FROM companies LIMIT 1),
  (SELECT id FROM transporters LIMIT 1),
  (SELECT id FROM drivers LIMIT 1),
  'Mumbai → Delhi',
  45000.00,
  'Completed',
  'Paid';

-- Seed Loads
INSERT INTO loads (source, destination, weight_tons, cargo_type, status)
VALUES 
  ('Chennai', 'Bangalore', 16.5, 'Steel Coils', 'In Progress'),
  ('Kolkata', 'Pune', 12.0, 'FMCG Goods', 'Open');

-- Seed KYC Documents
INSERT INTO kyc_documents (entity_id, entity_type, document_name, status)
SELECT id, 'transporter', 'GST Certificate', 'Verified' FROM transporters WHERE name = 'RoadKing Transport' LIMIT 1;

INSERT INTO kyc_documents (entity_id, entity_type, document_name, status, rejection_reason)
SELECT id, 'transporter', 'PAN Card', 'Rejected', 'Document is blurry' FROM transporters WHERE name = 'LowRating Movers' LIMIT 1;
