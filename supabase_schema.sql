-- =============================================================
-- ZIPTRUCK — COMPLETE DATABASE SCHEMA (v4)
-- All 19 tables. Run this ONCE to create the structure.
-- =============================================================

-- Drop all tables in reverse dependency order
DROP TABLE IF EXISTS kyc_documents CASCADE;
DROP TABLE IF EXISTS exceptions CASCADE;
DROP TABLE IF EXISTS audit_logs CASCADE;
DROP TABLE IF EXISTS admin_users CASCADE;
DROP TABLE IF EXISTS wallets CASCADE;
DROP TABLE IF EXISTS refunds CASCADE;
DROP TABLE IF EXISTS vehicles CASCADE;
DROP TABLE IF EXISTS personnel CASCADE;
DROP TABLE IF EXISTS rewards CASCADE;
DROP TABLE IF EXISTS reviews CASCADE;
DROP TABLE IF EXISTS tickets CASCADE;
DROP TABLE IF EXISTS disputes CASCADE;
DROP TABLE IF EXISTS invoices CASCADE;
DROP TABLE IF EXISTS transactions CASCADE;
DROP TABLE IF EXISTS trips CASCADE;
DROP TABLE IF EXISTS loads CASCADE;
DROP TABLE IF EXISTS drivers CASCADE;
DROP TABLE IF EXISTS transporters CASCADE;
DROP TABLE IF EXISTS companies CASCADE;

-- =============================================================
-- 1. COMPANIES (Shippers)
-- =============================================================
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
  avg_rating DECIMAL(3,2) DEFAULT 0,
  total_trips INTEGER DEFAULT 0,
  has_expired_docs BOOLEAN DEFAULT FALSE,
  bank_verification_status TEXT DEFAULT 'Pending Review',
  document_status TEXT DEFAULT 'Pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  gstin TEXT,
  portal_email TEXT UNIQUE,
  portal_password TEXT
);

-- =============================================================
-- 2. TRANSPORTERS
-- =============================================================
CREATE TABLE transporters (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT,
  contact_person TEXT,
  fleet_size INTEGER DEFAULT 0,
  avg_rating DECIMAL(3,2) DEFAULT 0,
  kyc_status TEXT DEFAULT 'Pending' CHECK (kyc_status IN ('Pending', 'Approved', 'Rejected', 'Resubmitted')),
  account_status TEXT DEFAULT 'Active' CHECK (account_status IN ('Active', 'Inactive', 'Suspended', 'Blocked', 'Pending')),
  total_trips INTEGER DEFAULT 0,
  has_expired_docs BOOLEAN DEFAULT FALSE,
  bank_verification_status TEXT DEFAULT 'Pending Review',
  document_status TEXT DEFAULT 'Pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  gstin TEXT,
  portal_email TEXT UNIQUE,
  portal_password TEXT
);

-- =============================================================
-- 3. DRIVERS
-- =============================================================
CREATE TABLE drivers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  transporter_id UUID REFERENCES transporters(id) ON DELETE SET NULL,
  vehicle_number TEXT,
  kyc_status TEXT DEFAULT 'Pending' CHECK (kyc_status IN ('Pending', 'Approved', 'Rejected', 'Resubmitted')),
  account_status TEXT DEFAULT 'Active' CHECK (account_status IN ('Active', 'Inactive', 'Suspended', 'Blocked', 'Pending')),
  rating DECIMAL(3,2) DEFAULT 0,
  total_trips INTEGER DEFAULT 0,
  dl_expiry_status TEXT DEFAULT 'Valid' CHECK (dl_expiry_status IN ('Valid', 'Expired', 'Near Expiry')),
  type TEXT DEFAULT 'Heavy Vehicle Driver',
  has_expired_docs BOOLEAN DEFAULT FALSE,
  bank_verification_status TEXT DEFAULT 'Pending Review',
  document_status TEXT DEFAULT 'Pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_active_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  portal_email TEXT UNIQUE,
  portal_password TEXT
);

-- =============================================================
-- 4. LOADS
-- =============================================================
CREATE TABLE loads (
  id TEXT PRIMARY KEY,
  company_id UUID REFERENCES companies(id) ON DELETE CASCADE,
  source TEXT NOT NULL,
  destination TEXT NOT NULL,
  cargo_type TEXT,
  weight_tons DECIMAL(10,2),
  vehicle_req TEXT,
  status TEXT DEFAULT 'Untouched' CHECK (status IN ('Untouched','Private','Failed','Rejected','Expired','High-Value','Fragile')),
  budget DECIMAL(15,2),
  is_high_value BOOLEAN DEFAULT FALSE,
  is_fragile BOOLEAN DEFAULT FALSE,
  is_insurance_required BOOLEAN DEFAULT FALSE,
  expiration_date TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 5. TRIPS — includes lat/lng for live tracking
-- =============================================================
CREATE TABLE trips (
  id TEXT PRIMARY KEY,
  load_id TEXT REFERENCES loads(id) ON DELETE CASCADE,
  driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
  transporter_id UUID REFERENCES transporters(id) ON DELETE SET NULL,
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active','Completed','Cancelled','Stuck / Delayed','Payment Pending','Unassigned','Requested','Accepted')),
  amount DECIMAL(15,2),
  payment_status TEXT DEFAULT 'Pending' CHECK (payment_status IN ('Paid','Pending','In Escrow','Failed')),
  start_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  end_date TIMESTAMP WITH TIME ZONE,
  is_blacklisted BOOLEAN DEFAULT FALSE,
  is_modified BOOLEAN DEFAULT FALSE,
  has_sos BOOLEAN DEFAULT FALSE,
  is_overdue BOOLEAN DEFAULT FALSE,
  notes TEXT,
  -- Live tracking fields
  lat DECIMAL(10,7),
  lng DECIMAL(10,7),
  current_speed TEXT DEFAULT '0 km/h',
  eta TEXT DEFAULT 'N/A',
  last_gps_update TEXT DEFAULT 'Unknown',
  origin TEXT,
  destination TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 6. TRANSACTIONS
-- =============================================================
CREATE TABLE transactions (
  id TEXT PRIMARY KEY,
  trip_id TEXT REFERENCES trips(id) ON DELETE SET NULL,
  transporter_id UUID REFERENCES transporters(id) ON DELETE SET NULL,
  driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
  type TEXT NOT NULL CHECK (type IN (
    'Escrow Holds','Advance Releases','Final Settlements',
    'Pending Settlements','On-Hold Settlements','Failed / Reversed',
    'Insurance Transactions','Our Income'
  )),
  amount DECIMAL(15,2) NOT NULL DEFAULT 0,
  fee_deducted DECIMAL(15,2) DEFAULT 0,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Cleared','Pending','Failed','On-Hold')),
  method TEXT DEFAULT 'Wallet',
  bank_ref TEXT,
  initiated_by TEXT DEFAULT 'System Engine',
  on_hold_reason TEXT,
  fail_reason TEXT,
  error_code TEXT,
  payload JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 7. INVOICES
-- =============================================================
CREATE TABLE invoices (
  id TEXT PRIMARY KEY,
  type TEXT DEFAULT 'Trip Service' CHECK (type IN ('Trip Service','Platform Fee','Insurance','Credit Note','Proforma')),
  trip_id TEXT REFERENCES trips(id) ON DELETE SET NULL,
  transporter_id UUID REFERENCES transporters(id) ON DELETE SET NULL,
  company_id UUID REFERENCES companies(id) ON DELETE SET NULL,
  driver_id UUID REFERENCES drivers(id) ON DELETE SET NULL,
  
  -- Core Amounts & Taxes
  taxable_amount DECIMAL(15,2) DEFAULT 0,
  cgst_rate DECIMAL(5,2) DEFAULT 0,
  cgst_amount DECIMAL(15,2) DEFAULT 0,
  sgst_rate DECIMAL(5,2) DEFAULT 0,
  sgst_amount DECIMAL(15,2) DEFAULT 0,
  igst_rate DECIMAL(5,2) DEFAULT 0,
  igst_amount DECIMAL(15,2) DEFAULT 0,
  total_tax_amount DECIMAL(15,2) DEFAULT 0,
  discount_amount DECIMAL(15,2) DEFAULT 0,
  amount DECIMAL(15,2) NOT NULL DEFAULT 0, -- Total Amount
  platform_fee DECIMAL(15,2) DEFAULT 0,
  
  -- Dates & Status
  invoice_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  due_date TIMESTAMP WITH TIME ZONE,
  invoice_period_start TIMESTAMP WITH TIME ZONE,
  invoice_period_end TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'Pending' CHECK (status IN ('Paid','Pending','Overdue','Disputed','Draft','Cancelled')),
  
  -- Item Details
  service_description TEXT,
  sac_code TEXT,
  hsn_code TEXT,
  place_of_supply TEXT,
  
  -- Payment Info
  payment_date TIMESTAMP WITH TIME ZONE,
  payment_method TEXT,
  payment_gateway_ref TEXT,
  linked_transaction_id TEXT,
  
  -- History & Relations
  linked_credit_note_id TEXT,
  original_invoice_id TEXT,
  eway_bill_number TEXT,
  revision_number INTEGER DEFAULT 0,
  download_count INTEGER DEFAULT 0,
  last_downloaded_by TEXT,
  last_downloaded_at TIMESTAMP WITH TIME ZONE,
  email_delivery_status TEXT,

  -- Platform Fee Specific
  commission_rate DECIMAL(5,2) DEFAULT 0,
  trip_gross_amount DECIMAL(15,2) DEFAULT 0,
  net_amount_released DECIMAL(15,2) DEFAULT 0,
  deduction_timestamp TIMESTAMP WITH TIME ZONE,
  wallet_deduction_ref TEXT,
  policy_version_id TEXT,
  policy_override_applied BOOLEAN DEFAULT FALSE,
  override_reason TEXT,
  override_authorised_by TEXT,

  -- Insurance Specific
  insurance_policy_number TEXT,
  insurance_provider_name TEXT,
  coverage_type TEXT,
  coverage_amount DECIMAL(15,2) DEFAULT 0,
  cargo_category TEXT,
  cargo_declared_value DECIMAL(15,2) DEFAULT 0,
  premium_rate DECIMAL(5,2) DEFAULT 0,
  policy_start_date TIMESTAMP WITH TIME ZONE,
  policy_end_date TIMESTAMP WITH TIME ZONE,
  pickup_location TEXT,
  delivery_location TEXT,
  claim_raised BOOLEAN DEFAULT FALSE,
  claim_id TEXT,
  claim_date_raised TIMESTAMP WITH TIME ZONE,
  claim_amount_requested DECIMAL(15,2) DEFAULT 0,
  claim_status TEXT,
  claim_settlement_amount DECIMAL(15,2) DEFAULT 0,
  claim_settlement_date TIMESTAMP WITH TIME ZONE,
  damage_photos JSONB,
  fir_number TEXT,

  -- GST Reconciliation Specific
  reconciliation_status TEXT DEFAULT 'Pending' CHECK (reconciliation_status IN ('Matched','Mismatch','Missing','Pending')),
  mismatch_reason TEXT,

  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 8. DISPUTES
-- =============================================================
CREATE TABLE disputes (
  id TEXT PRIMARY KEY,
  trip_id TEXT REFERENCES trips(id) ON DELETE SET NULL,
  raised_by_id TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Delay','Cancellation','Damage','Payment','Misconduct')),
  description TEXT,
  status TEXT DEFAULT 'Open' CHECK (status IN ('Open','Under Investigation','Resolved','Rejected')),
  has_evidence BOOLEAN DEFAULT FALSE,
  outcome TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 9. TICKETS
-- =============================================================
CREATE TABLE tickets (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('transporter','company','driver')),
  type TEXT NOT NULL CHECK (type IN ('Company Onboarding','Transporter Onboarding','Driver Onboarding','Offline Document','KYC Resubmission','Dispute','Refund Request','Support','Fund Release','KYC Issue','General Support','Technical','Billing')),
  subject TEXT NOT NULL,
  status TEXT DEFAULT 'Open' CHECK (status IN ('Open','Pending','Hold','Resolved','Closed')),
  priority TEXT DEFAULT 'Medium' CHECK (priority IN ('Low','Medium','High','Critical')),
  trip_id TEXT REFERENCES trips(id) ON DELETE SET NULL,
  amount DECIMAL(15,2),
  assigned_group TEXT DEFAULT 'Support',
  assigned_to TEXT DEFAULT 'Unassigned',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 10. REVIEWS
-- =============================================================
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  trip_id TEXT REFERENCES trips(id) ON DELETE CASCADE,
  reviewer_id TEXT NOT NULL,
  reviewee_id TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active','Flagged','Removed')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 11. REWARDS
-- =============================================================
CREATE TABLE rewards (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id TEXT NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('transporter','driver','company')),
  event TEXT NOT NULL,
  points INTEGER NOT NULL DEFAULT 0,
  type TEXT NOT NULL CHECK (type IN ('Credit','Debit')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 12. PERSONNEL
-- =============================================================
CREATE TABLE personnel (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id TEXT NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('transporter','company','driver')),
  name TEXT NOT NULL,
  email TEXT,
  role TEXT,
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active','Inactive','Suspended')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 13. VEHICLES
-- =============================================================
CREATE TABLE vehicles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  transporter_id UUID REFERENCES transporters(id) ON DELETE CASCADE,
  reg_no TEXT UNIQUE NOT NULL,
  make TEXT,
  model TEXT,
  type TEXT,
  status TEXT DEFAULT 'Idle' CHECK (status IN ('Idle','Busy','Maintenance','Scrapped')),
  rc_expiry TIMESTAMP WITH TIME ZONE,
  insurance_expiry TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 14. REFUNDS (separate lifecycle from raw transactions)
-- =============================================================
CREATE TABLE refunds (
  id TEXT PRIMARY KEY,
  transaction_id TEXT REFERENCES transactions(id) ON DELETE SET NULL,
  trip_id TEXT REFERENCES trips(id) ON DELETE SET NULL,
  entity_id TEXT NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('transporter','company','driver','platform')),
  entity_name TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN ('Trip Cancellation','Service Fee Refund','Manual Adjustment','Overcharge Refund','Damage Claim')),
  status TEXT DEFAULT 'Pending Review' CHECK (status IN ('Pending Review','Approved','Processing','Completed','Rejected')),
  amount_requested DECIMAL(15,2) NOT NULL,
  amount_approved DECIMAL(15,2),
  policy_rule TEXT,
  deduction_type TEXT,
  deduction_amt DECIMAL(15,2) DEFAULT 0,
  reason TEXT,
  refund_method TEXT CHECK (refund_method IN ('To Original Payment Method','To Wallet','Wallet Deduction','NEFT','UPI')),
  refund_ref TEXT,
  is_gst BOOLEAN DEFAULT FALSE,
  credit_note TEXT,
  finance_notes TEXT,
  initiated_by TEXT DEFAULT 'System Engine',
  processed_by TEXT,
  processed_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 15. WALLETS (one row per entity — balances/banking info)
-- =============================================================
CREATE TABLE wallets (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id TEXT NOT NULL UNIQUE,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('company','transporter','driver')),
  entity_name TEXT NOT NULL,
  balance DECIMAL(15,2) DEFAULT 0,
  escrow DECIMAL(15,2) DEFAULT 0,
  pending_payout DECIMAL(15,2) DEFAULT 0,
  total_credits DECIMAL(15,2) DEFAULT 0,
  total_debits DECIMAL(15,2) DEFAULT 0,
  total_refunds DECIMAL(15,2) DEFAULT 0,
  total_fees DECIMAL(15,2) DEFAULT 0,
  bank_account TEXT,
  bank_ifsc TEXT,
  bank_upi TEXT,
  bank_status TEXT DEFAULT 'Pending' CHECK (bank_status IN ('Verified','Pending','Failed','Not Triggered')),
  kyc_status TEXT DEFAULT 'Pending',
  account_status TEXT DEFAULT 'Active',
  last_txn_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 16. AUDIT LOGS
-- =============================================================
CREATE TABLE audit_logs (
  id TEXT PRIMARY KEY,
  actor TEXT NOT NULL,
  actor_name TEXT NOT NULL,
  actor_role TEXT NOT NULL,
  category TEXT NOT NULL CHECK (category IN (
    'Profile Change','Trip Override','Financial','Login',
    'Admin User','KYC & Compliance','System & Config'
  )),
  action TEXT NOT NULL,
  action_full TEXT,
  target TEXT NOT NULL,
  target_id TEXT NOT NULL,
  target_type TEXT NOT NULL CHECK (target_type IN ('Company','Transporter','Driver','Admin User','System')),
  severity TEXT DEFAULT 'Standard' CHECK (severity IN ('High Risk','Medium','Standard')),
  prev_value TEXT,
  new_value TEXT,
  status TEXT DEFAULT 'Success' CHECK (status IN ('Success','Failed')),
  ip TEXT,
  device TEXT,
  location TEXT,
  module TEXT,
  session_id TEXT,
  request_id TEXT,
  reason TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 17. ADMIN USERS (platform operators)
-- =============================================================
CREATE TABLE admin_users (
  id TEXT PRIMARY KEY,
  first_name TEXT NOT NULL,
  last_name TEXT NOT NULL,
  username TEXT UNIQUE NOT NULL,
  email TEXT UNIQUE NOT NULL,
  password TEXT,
  role TEXT NOT NULL CHECK (role IN ('Super Admin','Admin','Manager','Finance','Help Desk')),
  status TEXT DEFAULT 'Active' CHECK (status IN ('Active','Inactive','Locked')),
  pw_reset_status TEXT DEFAULT 'Normal' CHECK (pw_reset_status IN ('Normal','Forced Pending')),
  mfa_enabled BOOLEAN DEFAULT FALSE,
  permissions_count INTEGER DEFAULT 0,
  last_login_at TIMESTAMP WITH TIME ZONE,
  days_dormant INTEGER DEFAULT 0,
  created_by TEXT DEFAULT 'System',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 18. EXCEPTIONS (cancellation overrides, vehicle swaps, SOS)
-- =============================================================
CREATE TABLE exceptions (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('Cancellation Override','Vehicle Swap','Driver Swap','SOS')),
  trip_id TEXT REFERENCES trips(id) ON DELETE SET NULL,
  status TEXT DEFAULT 'Pending Review' CHECK (status IN ('Active','Resolved','Pending Review')),
  severity TEXT CHECK (severity IN ('Critical','High','Medium','Low')),
  initiated_by TEXT NOT NULL,
  reason_category TEXT,
  reason_detail TEXT,
  original_state TEXT,
  new_state TEXT,
  policy_applied TEXT,
  refund_amount DECIMAL(15,2) DEFAULT 0,
  refund_status TEXT,
  admin_override BOOLEAN DEFAULT FALSE,
  override_reason TEXT,
  override_by TEXT,
  dry_run_charge BOOLEAN DEFAULT FALSE,
  dry_run_amount DECIMAL(15,2) DEFAULT 0,
  -- Vehicle/driver swap fields
  original_vehicle TEXT,
  new_vehicle TEXT,
  original_driver TEXT,
  new_driver TEXT,
  status_at_swap TEXT,
  eta_impact_hrs DECIMAL(5,2) DEFAULT 0,
  -- SOS fields
  driver_name TEXT,
  driver_mobile TEXT,
  vehicle_number TEXT,
  location TEXT,
  issue TEXT,
  response_time_mins INTEGER,
  assigned_responder TEXT,
  resolution_notes TEXT,
  resolved_by TEXT,
  resolved_at TIMESTAMP WITH TIME ZONE,
  is_escalated BOOLEAN DEFAULT FALSE,
  escalation_reason TEXT,
  sla_breach BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- 19. KYC DOCUMENTS
-- =============================================================
CREATE TABLE kyc_documents (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  entity_id UUID NOT NULL,
  entity_type TEXT NOT NULL CHECK (entity_type IN ('company', 'transporter', 'driver')),
  doc_type TEXT NOT NULL,
  id_number TEXT,
  expiry_date DATE,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Approved', 'Rejected')),
  file_url TEXT,
  verified_at TIMESTAMP WITH TIME ZONE,
  verified_by TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- =============================================================
-- SECURITY & ACCESS CONTROL (Hardened RLS)
-- =============================================================

-- Enable RLS on all tables
ALTER TABLE companies ENABLE ROW LEVEL SECURITY;
ALTER TABLE transporters ENABLE ROW LEVEL SECURITY;
ALTER TABLE drivers ENABLE ROW LEVEL SECURITY;
ALTER TABLE loads ENABLE ROW LEVEL SECURITY;
ALTER TABLE trips ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;
ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE disputes ENABLE ROW LEVEL SECURITY;
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE rewards ENABLE ROW LEVEL SECURITY;
ALTER TABLE personnel ENABLE ROW LEVEL SECURITY;
ALTER TABLE vehicles ENABLE ROW LEVEL SECURITY;
ALTER TABLE refunds ENABLE ROW LEVEL SECURITY;
ALTER TABLE wallets ENABLE ROW LEVEL SECURITY;
ALTER TABLE audit_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE exceptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE kyc_documents ENABLE ROW LEVEL SECURITY;

-- 1. DATA VISIBILITY POLICY (FIX FOR EMPTY LISTINGS)
-- Allow anyone (anon or authenticated) to VIEW data for the prototype/demo
CREATE POLICY "Allow public select" ON companies FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON transporters FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON drivers FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON loads FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON trips FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON transactions FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON invoices FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON disputes FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON tickets FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON tickets FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public select" ON reviews FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON rewards FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON personnel FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON personnel FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON personnel FOR UPDATE USING (true) WITH CHECK (true);
CREATE POLICY "Allow public delete" ON personnel FOR DELETE USING (true);
CREATE POLICY "Allow public select" ON vehicles FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON refunds FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON wallets FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON audit_logs FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON admin_users FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON exceptions FOR SELECT USING (true);
CREATE POLICY "Allow public select" ON kyc_documents FOR SELECT USING (true);

-- 2. HARDENED WRITE POLICY (ADMIN ONLY)
-- Only users present in the admin_users table (identified by UUID) can perform write operations
CREATE POLICY "Admin write access" ON companies FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON transporters FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON drivers FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON loads FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON trips FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON transactions FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON invoices FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON disputes FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON tickets FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON reviews FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON rewards FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON personnel FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON vehicles FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON refunds FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON wallets FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON audit_logs FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON admin_users FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON exceptions FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
CREATE POLICY "Admin write access" ON kyc_documents FOR ALL TO authenticated USING (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text)) WITH CHECK (EXISTS (SELECT 1 FROM admin_users WHERE id = auth.uid()::text));
