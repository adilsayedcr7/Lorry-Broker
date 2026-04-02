import React, { useState, useMemo } from 'react';
import { Users, Building, Filter, Search, X, Trash2, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Eye, Edit3, Truck, Download, Star, CheckCircle2, XCircle, AlertTriangle, Shield, Bell, Ban, FileText, MessageSquare, Clock, Plus, Flag, EyeOff, UserX, ChevronDown } from 'lucide-react';

/* ===== MOCK DATA ===== */
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const generateMockTrips = () => {
  const statuses = ['Active','Completed','Cancelled','Orphan'];
  const drivers = ['Suresh K.','Mohammed A.','Vikram R.','Prakash J.','Rajesh M.'];
  const vehicles = ['KA-01-AB-1234','MH-12-CD-5678','TN-09-EF-9012','KL-07-GH-3456','DL-04-IJ-7890'];
  const transporters = ['FastHaul Trans','SpeedLine Carriers','OmniHaul LLP','PrimeLoad Co','RoadKing Movers'];
  const locations = ['Mumbai','Delhi','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Kochi','Jaipur','Ahmedabad'];
  const payStatuses = ['Paid','Pending','In Escrow','Failed'];
  const trips = [];
  for (let i = 0; i < 35; i++) {
    const s = statuses[i % 4];
    trips.push({
      id: `TRP-${100000 + i}`, status: s, pickup: locations[i % 10], drop: locations[(i + 3) % 10],
      driver: drivers[i % 5], vehicle: vehicles[i % 5], transporter: transporters[i % 5],
      startDate: `${(i % 28) + 1} Mar 2026`, endDate: s === 'Active' ? '—' : `${(i % 28) + 3} Mar 2026`,
      amount: `₹${(10000 + Math.floor(Math.random() * 40000)).toLocaleString('en-IN')}`,
      paymentStatus: payStatuses[i % 4], consignment: `CON-${200000 + i}`,
    });
  }
  return trips;
};

const generateMockTransactions = () => {
  const types = ['Escrow Load','Advance Release','Final Settlement','Refund'];
  const methods = ['UPI','Net Banking','Card','UPI'];
  const statuses = ['Success','Failed','Pending','Reversed'];
  const txns = [];
  for (let i = 0; i < 15; i++) {
    txns.push({
      id: `TXN-${900000 + i}`, date: `${(i % 28)+1} Mar 2026, ${9+i%12}:${String(i*7%60).padStart(2,'0')} ${i%2?'PM':'AM'}`,
      type: types[i%4], amount: `₹${(5000 + Math.floor(Math.random()*30000)).toLocaleString('en-IN')}`,
      tripId: `TRP-${100000 + i}`, method: methods[i%4], gatewayRef: `RPY${Math.floor(Math.random()*999999999)}`,
      status: statuses[i%4], failureReason: statuses[i%4]==='Failed' ? 'Insufficient funds' : null,
    });
  }
  return txns;
};

const generateMockInvoices = () => {
  const statuses = ['Paid','Pending','Overdue'];
  const invoices = [];
  for (let i = 0; i < 8; i++) {
    const amt = 8000 + Math.floor(Math.random()*20000);
    invoices.push({
      id: `INV-${500000+i}`, date: `${(i%28)+1} Mar 2026`, tripId: `TRP-${100000+i}`,
      amount: `₹${amt.toLocaleString('en-IN')}`, gst: `₹${Math.floor(amt*0.18).toLocaleString('en-IN')}`,
      status: statuses[i%3],
    });
  }
  return invoices;
};

const mockTrips = generateMockTrips();
const mockTransactions = generateMockTransactions();
const mockInvoices = generateMockInvoices();

const mockTemplates = [
  { id: 1, name: 'Mumbai-Delhi Express', route: 'Mumbai → Delhi', vehicleType: 'Container', cargoType: 'FMCG', createdDate: '15 Jan 2026' },
  { id: 2, name: 'Bangalore-Chennai Shuttle', route: 'Bangalore → Chennai', vehicleType: 'Open Truck', cargoType: 'Electronics', createdDate: '20 Jan 2026' },
  { id: 3, name: 'Kochi-Coimbatore Run', route: 'Kochi → Coimbatore', vehicleType: 'Closed Body', cargoType: 'Textiles', createdDate: '01 Feb 2026' },
];

const mockDisputes = [
  { id: 'DIS-001', tripId: 'TRP-100002', category: 'Payment', description: 'Driver claims payment not received for completed trip', raisedOn: '10 Mar 2026', status: 'Open', resolver: 'Unassigned', resolutionDate: '—', outcome: '—', hasEvidence: true },
  { id: 'DIS-002', tripId: 'TRP-100008', category: 'Damage', description: 'Cargo damage reported during transit — cartons dented', raisedOn: '15 Mar 2026', status: 'Under Investigation', resolver: 'Ramesh Patel', resolutionDate: '—', outcome: '—', hasEvidence: true },
  { id: 'DIS-003', tripId: 'TRP-100015', category: 'Driver Conduct', description: 'Driver was reported for late delivery and rude behavior', raisedOn: '05 Mar 2026', status: 'Resolved', resolver: 'Suresh Gupta', resolutionDate: '22 Mar 2026', outcome: 'Warning issued to driver. Compensation of ₹2,000 credited.', hasEvidence: false },
];

const mockReviews = [
  { tripId: 'TRP-100001', party: 'Suresh K. (Driver)', rating: 5, comment: 'Excellent driver, delivered on time with no issues.', date: '25 Mar 2026', status: 'Active' },
  { tripId: 'TRP-100005', party: 'FastHaul Trans (Transporter)', rating: 4, comment: 'Good service overall but slight delay in pickup.', date: '20 Mar 2026', status: 'Active' },
  { tripId: 'TRP-100010', party: 'Mohammed A. (Driver)', rating: 2, comment: 'Cargo was not handled properly. Some items damaged.', date: '15 Mar 2026', status: 'Flagged' },
  { tripId: 'TRP-100018', party: 'SpeedLine Carriers (Transporter)', rating: 1, comment: 'Very poor experience. Multiple delays and no communication.', date: '10 Mar 2026', status: 'Hidden' },
];

const mockTickets = [
  { id: 'CON-4401', type: 'Support', requestType: 'Request', subject: 'Unable to add new vehicle', status: 'Pending', created: '24 Mar 2026, 09:30 AM', updated: '24 Mar 2026, 02:15 PM', closedBy: '—', closedDate: '—', priority: 'Medium', tripId: null, amount: null },
  { id: 'DIS-4402', type: 'Dispute', requestType: 'Incident', subject: 'Payment not received for TRP-100002', status: 'Approved', created: '20 Mar 2026, 11:00 AM', updated: '22 Mar 2026, 04:30 PM', closedBy: 'Ramesh Patel', closedDate: '22 Mar 2026', priority: 'High', tripId: 'TRP-100002', amount: '₹15,000' },
  { id: 'REF-4403', type: 'Refund', requestType: 'Request', subject: 'Refund for cancelled trip TRP-100020', status: 'Hold', created: '18 Mar 2026, 03:45 PM', updated: '19 Mar 2026, 10:00 AM', closedBy: '—', closedDate: '—', priority: 'Low', tripId: 'TRP-100020', amount: '₹8,500' },
  { id: 'REL-4404', type: 'Fund Release', requestType: 'Request', subject: 'Escrow release for completed trip', status: 'Rejected', created: '15 Mar 2026, 08:00 AM', updated: '16 Mar 2026, 09:00 AM', closedBy: 'Admin', closedDate: '16 Mar 2026', priority: 'Urgent', tripId: 'TRP-100005', amount: '₹32,000' },
];

const mockNotes = [
  { id: 1, text: 'Company has been consistently late with KYC document submissions. Follow up required.', addedBy: 'Super Admin', date: '24 Mar 2026, 10:30 AM' },
  { id: 2, text: 'Spoke with company contact regarding payment dispute DIS-002. They will provide additional evidence by EOD.', addedBy: 'Ramesh Patel', date: '20 Mar 2026, 03:15 PM' },
];

const mockAccountUsers = [
  { name: 'John Doe', role: 'Company Admin', status: 'Active', lastActive: '24 Mar 2026' },
  { name: 'Priya Sharma', role: 'Standard', status: 'Active', lastActive: '23 Mar 2026' },
  { name: 'Anil Verma', role: 'Standard', status: 'Inactive', lastActive: '10 Feb 2026' },
];

/* ===== STATUS HELPERS ===== */
const STATUS_BADGE = (status) => {
  const map = {
    Active: { bg: '#F0FDF4', color: '#16A34A', border: '#86EFAC' },
    Completed: { bg: '#F0FDF4', color: '#16A34A', border: '#86EFAC' },
    Paid: { bg: '#F0FDF4', color: '#16A34A', border: '#86EFAC' },
    Success: { bg: '#F0FDF4', color: '#16A34A', border: '#86EFAC' },
    Approved: { bg: '#F0FDF4', color: '#16A34A', border: '#86EFAC' },
    Pending: { bg: '#FFF7ED', color: '#EA580C', border: '#FDBA74' },
    'In Escrow': { bg: '#FFF7ED', color: '#EA580C', border: '#FDBA74' },
    'Under Investigation': { bg: '#FFF7ED', color: '#EA580C', border: '#FDBA74' },
    Hold: { bg: '#FFF7ED', color: '#EA580C', border: '#FDBA74' },
    Cancelled: { bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
    Failed: { bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
    Rejected: { bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
    Overdue: { bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
    Orphan: { bg: '#F5F3FF', color: '#7C3AED', border: '#C4B5FD' },
    Reversed: { bg: '#F5F3FF', color: '#7C3AED', border: '#C4B5FD' },
    Open: { bg: '#EFF6FF', color: '#2563EB', border: '#93C5FD' },
    Resolved: { bg: '#F0FDF4', color: '#16A34A', border: '#86EFAC' },
    Escalated: { bg: '#FEF2F2', color: '#DC2626', border: '#FCA5A5' },
    Flagged: { bg: '#FFF7ED', color: '#EA580C', border: '#FDBA74' },
    Hidden: { bg: '#F1F5F9', color: '#64748B', border: '#CBD5E1' },
  };
  const s = map[status] || { bg: '#F1F5F9', color: '#64748B', border: '#CBD5E1' };
  return { fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '12px', backgroundColor: s.bg, color: s.color, border: `1px solid ${s.border}`, whiteSpace: 'nowrap' };
};

/* ===== MAIN COMPONENT ===== */
const EntityDetailView = ({ entityData, onBack, userRole = 'superadmin' }) => {
  const [activeTab, setActiveTab] = useState('Basic Info');
  const [notes, setNotes] = useState(mockNotes);
  const [newNote, setNewNote] = useState('');

  const d = entityData || {};
  const isCompany = d.type !== 'Heavy Vehicle Driver' && d.type !== 'Logistics Partner';
  const tabs = ['Basic Info', 'KYC Details', 'Trips', 'Finance', 'Disputes', 'Reviews & Ratings', 'Tickets', 'Admin Notes'];

  // Role checks
  const isSuperAdmin = userRole === 'superadmin';
  const isAdminOrAbove = ['superadmin', 'admin'].includes(userRole);
  const isManagerOrAbove = ['superadmin', 'admin', 'manager'].includes(userRole);
  const isFinanceVisible = ['superadmin', 'admin', 'finance'].includes(userRole);
  const isHelpdeskOrAbove = ['superadmin', 'admin', 'helpdesk'].includes(userRole);

  const kycStatus = d.kycStatus || 'Approved';
  const accountStatus = d.accountStatus || 'Active';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>

      {/* ===== PROFILE HEADER (rows 20-35) ===== */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
        {/* Left: Identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: '1 1 auto' }}>
          <div style={{ width: '64px', height: '64px', borderRadius: '12px', background: 'linear-gradient(135deg, #3E63DD22, #5E81F422)', border: '2px solid var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: '700', color: 'var(--primary-blue)', flexShrink: 0 }}>
            {(d.businessName || 'C')[0]}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{d.businessName || d.name || 'Company Name'}</h1>
              <span style={STATUS_BADGE(accountStatus)}>{accountStatus}</span>
              <span style={STATUS_BADGE(kycStatus === 'Approved' ? 'Approved' : kycStatus)}>KYC: {kycStatus}</span>
            </div>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{d.businessType || 'Logistics'} • Created {d.createdDate ? `${d.createdDate.getDate()} ${MONTHS[d.createdDate.getMonth()]} ${d.createdDate.getFullYear()}` : '—'}</span>
            <div style={{ display: 'flex', gap: '20px', fontSize: '12px', color: 'var(--text-lighter)', marginTop: '2px' }}>
              <span>👥 {d.staffCount || 1} Staff</span>
              <span>🕐 Last active: {d.lastActiveOn ? `${d.lastActiveOn.getDate()} ${MONTHS[d.lastActiveOn.getMonth()]}` : '—'}</span>
            </div>
          </div>
        </div>

        {/* Right: Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap', flexShrink: 0 }}>
          {kycStatus === 'Pending' && isHelpdeskOrAbove && (
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: '#16A34A', color: 'white', fontSize: '13px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>
              <CheckCircle2 size={15} /> Approve KYC
            </button>
          )}
          {isManagerOrAbove && (
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid #EA580C', color: '#EA580C', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <Ban size={15} /> Suspend
            </button>
          )}
          {isManagerOrAbove && (
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <XCircle size={15} /> Deactivate
            </button>
          )}
          {isSuperAdmin && (
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: '#FEF2F2', border: '1px solid #FCA5A5', color: '#DC2626', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <Trash2 size={15} /> Delete
            </button>
          )}
          {isHelpdeskOrAbove && (
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <Bell size={15} /> Notify
            </button>
          )}
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            <Download size={15} /> Export
          </button>
        </div>
      </div>

      {/* ===== TABS CONTAINER ===== */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{ padding: '20px 24px 0 24px' }}>
          <div style={{ display: 'flex', backgroundColor: 'var(--bg-color)', borderRadius: '12px', padding: '5px', gap: '4px', overflowX: 'auto' }}>
            {tabs.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '10px 20px', fontSize: '13px', fontWeight: activeTab === tab ? '600' : '500', color: activeTab === tab ? 'var(--text-main)' : 'var(--text-muted)', backgroundColor: activeTab === tab ? 'var(--card-bg)' : 'transparent', border: 'none', borderRadius: '8px', boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.06)' : 'none', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap', flex: '1 0 auto' }}>
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* ===== TAB CONTENT ===== */}
        <div style={{ padding: '24px', flex: 1, overflowY: 'auto' }}>

          {/* --- TAB 1: BASIC INFO (rows 36-52) --- */}
          {activeTab === 'Basic Info' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <InfoSection title="Business Details">
                <InfoRow label="Legal Name of Business" value={d.businessName || d.name || '—'} />
                <InfoRow label="Business Activity / Sector" value={d.businessType || '—'} />
                <InfoRow label="Business Bio / Description" value={d.businessBio || '—'} />
                <InfoRow label="Business Address (Primary)" value={d.businessAddress || '—'} />
              </InfoSection>
              <InfoSection title="Legal Info">
                <InfoRow label="Number of Employees" value={d.numEmployees || '—'} />
              </InfoSection>
              <InfoSection title="Contact Details">
                <InfoRow label="Primary Contact Person Name" value={d.contactPerson || d.contact || '—'} />
                <InfoRow label="Registered Mobile Number" value={d.contactPhone || d.phone || '—'} badge="OTP Verified" />
                <InfoRow label="Registered Email Address" value={d.contactEmail || '—'} badge="OTP Verified" />
                <InfoRow label="Alternate Contact Number" value={d.alternatePhone || 'Not provided'} />
              </InfoSection>
              {isAdminOrAbove && (
                <InfoSection title="Account Users">
                  <SimpleTable headers={['Name','Role','Status','Last Active']} rows={mockAccountUsers.map(u => [
                    u.name, u.role,
                    <span key="s" style={STATUS_BADGE(u.status)}>{u.status}</span>,
                    u.lastActive
                  ])} />
                </InfoSection>
              )}
            </div>
          )}

          {/* --- TAB 2: KYC DETAILS (rows 53-69) --- */}
          {activeTab === 'KYC Details' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
              <InfoSection title="KYC Overview">
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '8px' }}>
                  <MiniStat label="Overall Status" value={kycStatus} color={kycStatus === 'Approved' ? '#16A34A' : '#EA580C'} />
                  <MiniStat label="Submitted Date" value="15 Dec 2025" />
                  <MiniStat label={kycStatus === 'Rejected' ? 'Rejected Date' : 'Approved Date'} value="20 Dec 2025" />
                  <MiniStat label={kycStatus === 'Rejected' ? 'Rejected By' : 'Approved By'} value="Super Admin" />
                </div>
                {kycStatus === 'Rejected' && <InfoRow label="Rejection Reason" value="GSTIN document is unreadable. Please resubmit a clear copy." highlight />}
              </InfoSection>
              <InfoSection title="Resubmission History">
                <div style={{ borderLeft: '2px solid var(--border-medium)', paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <TimelineItem date="20 Dec 2025" text="KYC Approved by Super Admin" status="Approved" />
                  <TimelineItem date="18 Dec 2025" text="Documents resubmitted — GSTIN updated" status="Resubmitted" />
                  <TimelineItem date="16 Dec 2025" text="KYC Rejected — GSTIN unreadable" status="Rejected" />
                  <TimelineItem date="15 Dec 2025" text="Initial KYC submission" status="Pending" />
                </div>
              </InfoSection>
              <InfoSection title="Legal Info">
                <InfoRow label="GSTIN Number" value={d.gstin || '29AABCU1234F1Z5'} />
                <InfoRow label="PAN Number" value={d.pan || 'AABCU1234F'} />
                <InfoRow label="CIN Number" value={d.cin || '—'} />
                <InfoRow label="TIN Number" value={d.tin || '—'} />
              </InfoSection>
              <InfoSection title="Documents — Online Verification">
                <InfoRow label="DigiLocker Verification" value="Success" badge="API Verified" badgeColor="#16A34A" />
                <InfoRow label="GST Verification" value="Success" badge="API Verified" badgeColor="#16A34A" />
                <InfoRow label="PAN Verification" value="Success" badge="API Verified" badgeColor="#16A34A" />
              </InfoSection>
              <InfoSection title="Documents — Uploaded">
                <SimpleTable headers={['Document','Upload Date','Actions']} rows={[
                  ['GST Certificate', '15 Dec 2025', <div key="a" style={{display:'flex',gap:'8px'}}><SmallBtn icon={<Eye size={14}/>} label="View"/><SmallBtn icon={<Download size={14}/>} label="Download"/></div>],
                  ['CIN Certificate', '15 Dec 2025', <div key="b" style={{display:'flex',gap:'8px'}}><SmallBtn icon={<Eye size={14}/>} label="View"/><SmallBtn icon={<Download size={14}/>} label="Download"/></div>],
                  ['PAN Document', '15 Dec 2025', <div key="c" style={{display:'flex',gap:'8px'}}><SmallBtn icon={<Eye size={14}/>} label="View"/><SmallBtn icon={<Download size={14}/>} label="Download"/></div>],
                ]} />
              </InfoSection>
              <InfoSection title="Expiry Monitoring">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <ExpiryRow label="PAN Document" status="Expired" color="#DC2626" bg="#FEF2F2" />
                  <ExpiryRow label="GST Certificate" status="Expiring in 7 days" color="#EA580C" bg="#FFF7ED" />
                  <ExpiryRow label="CIN Certificate" status="Expiring in 30 days" color="#CA8A04" bg="#FEFCE8" />
                </div>
              </InfoSection>
            </div>
          )}

          {/* --- TAB 3: TRIPS (rows 70-92) --- */}
          {activeTab === 'Trips' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Summary Counts */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {[{l:'Total Trips',v:'84',i:'📦'},{l:'Active',v:'12',i:'🟡'},{l:'Completed',v:'66',i:'✅'},{l:'Cancelled',v:'4',i:'❌'},{l:'Orphan',v:'2',i:'👻'}].map((s,i) => (
                  <div key={i} style={{ flex: '1 1 120px', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }}>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>{s.i} {s.l}</div>
                    <div style={{ fontSize: '22px', fontWeight: '700', color: 'var(--primary-blue)' }}>{s.v}</div>
                  </div>
                ))}
              </div>
              {/* Trip List */}
              <div style={{ overflowX: 'auto' }}>
                <SimpleTable headers={['Trip ID','Status','Pickup','Drop','Driver','Vehicle','Transporter','Start Date','End Date','Amount','Payment','Consignment']}
                  rows={mockTrips.slice(0,10).map(t => [
                    <span key="id" style={{color:'var(--primary-blue)',fontWeight:'600',cursor:'pointer'}}>{t.id}</span>,
                    <span key="s" style={STATUS_BADGE(t.status)}>{t.status}</span>,
                    t.pickup, t.drop, t.driver, t.vehicle, t.transporter, t.startDate, t.endDate,
                    isFinanceVisible ? t.amount : '—',
                    isFinanceVisible ? <span key="ps" style={STATUS_BADGE(t.paymentStatus)}>{t.paymentStatus}</span> : '—',
                    t.consignment,
                  ])}
                />
              </div>
              {/* Trip Templates */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Trip Templates</h3>
                  {isAdminOrAbove && <button style={{ display:'flex',alignItems:'center',gap:'6px',padding:'7px 14px',borderRadius:'8px',backgroundColor:'var(--primary-blue)',color:'white',fontSize:'12px',fontWeight:'600',border:'none',cursor:'pointer' }}><Plus size={14}/> Add Template</button>}
                </div>
                <SimpleTable headers={['Template Name','Route','Vehicle Type','Cargo Type','Created']}
                  rows={mockTemplates.map(t => [t.name, t.route, t.vehicleType, t.cargoType, t.createdDate])}
                />
              </div>
            </div>
          )}

          {/* --- TAB 4: FINANCE (rows 93-115) --- */}
          {activeTab === 'Finance' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Wallet Summary */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {[{l:'Current Balance',v:'₹1,42,350'},{l:'Total Spent',v:'₹8,47,120'},{l:'Escrow Held',v:'₹42,354'},{l:'Total Loaded',v:'₹12,00,000'},{l:'Total Refunds',v:'₹15,200'}].map((s,i) => (
                  <div key={i} style={{ flex: '1 1 120px', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '6px' }}>{s.l}</div>
                    <div style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary-blue)' }}>{s.v}</div>
                  </div>
                ))}
              </div>
              {/* Transaction History */}
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Transaction History</h3>
                  <button style={{ display:'flex',alignItems:'center',gap:'6px',padding:'7px 14px',borderRadius:'8px',backgroundColor:'var(--bg-color)',border:'1px solid var(--border-medium)',color:'var(--text-main)',fontSize:'12px',fontWeight:'600',cursor:'pointer' }}><Download size={14}/> Export Statements</button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                  <SimpleTable headers={['Txn ID','Date & Time','Type','Amount','Trip ID','Method','Gateway Ref','Status', ...(mockTransactions.some(t=>t.failureReason)?['Failure Reason']:[])]}
                    rows={mockTransactions.map(t => {
                      const row = [t.id, t.date, t.type, t.amount,
                        <span key="tid" style={{color:'var(--primary-blue)',cursor:'pointer'}}>{t.tripId}</span>,
                        t.method, <span key="g" style={{fontSize:'11px',color:'var(--text-lighter)'}}>{t.gatewayRef}</span>,
                        <span key="s" style={STATUS_BADGE(t.status)}>{t.status}</span>];
                      if (mockTransactions.some(tx=>tx.failureReason)) row.push(t.failureReason || '—');
                      return row;
                    })}
                  />
                </div>
              </div>
              {/* Invoices */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 12px 0' }}>Invoices</h3>
                <SimpleTable headers={['Invoice ID','Date','Trip ID','Amount','GST','Status','Actions']}
                  rows={mockInvoices.map(inv => [
                    inv.id, inv.date,
                    <span key="t" style={{color:'var(--primary-blue)',cursor:'pointer'}}>{inv.tripId}</span>,
                    inv.amount, inv.gst,
                    <span key="s" style={STATUS_BADGE(inv.status)}>{inv.status}</span>,
                    <div key="a" style={{display:'flex',gap:'6px'}}>
                      <SmallBtn icon={<Download size={13}/>} label="PDF"/>
                      {isAdminOrAbove && <SmallBtn icon={<FileText size={13}/>} label="Regen"/>}
                    </div>
                  ])}
                />
              </div>
            </div>
          )}

          {/* --- TAB 5: DISPUTES (rows 116-125) --- */}
          {activeTab === 'Disputes' && (
            <div style={{ overflowX: 'auto' }}>
              <SimpleTable headers={['Dispute ID','Trip ID','Category','Description','Raised On','Status','Resolver','Resolution Date','Outcome','Evidence']}
                rows={mockDisputes.map(dp => [
                  <span key="id" style={{fontWeight:'600'}}>{dp.id}</span>,
                  <span key="t" style={{color:'var(--primary-blue)',cursor:'pointer'}}>{dp.tripId}</span>,
                  <span key="c" style={STATUS_BADGE(dp.category === 'Payment' ? 'Pending' : dp.category === 'Damage' ? 'Escalated' : 'Open')}>{dp.category}</span>,
                  <span key="d" style={{maxWidth:'200px',display:'inline-block',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{dp.description}</span>,
                  dp.raisedOn,
                  <span key="s" style={STATUS_BADGE(dp.status)}>{dp.status}</span>,
                  dp.resolver,
                  dp.resolutionDate,
                  <span key="o" style={{maxWidth:'180px',display:'inline-block',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{dp.outcome}</span>,
                  dp.hasEvidence ? <SmallBtn key="e" icon={<Eye size={13}/>} label="View"/> : '—',
                ])}
              />
            </div>
          )}

          {/* --- TAB 6: REVIEWS & RATINGS (rows 126-137) --- */}
          {activeTab === 'Reviews & Ratings' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {/* Summary */}
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ flex: '1 1 150px', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>Average Rating</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--primary-blue)' }}>{d.avgRating || '3.8'}</div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '2px', marginTop: '4px' }}>
                    {[1,2,3,4,5].map(s => <Star key={s} size={16} color="#F59E0B" fill={s <= Math.round(d.avgRating || 3.8) ? '#F59E0B' : 'none'} />)}
                  </div>
                </div>
                <div style={{ flex: '1 1 150px', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px' }}>Total Reviews</div>
                  <div style={{ fontSize: '32px', fontWeight: '700', color: 'var(--primary-blue)' }}>{mockReviews.length}</div>
                </div>
                <div style={{ flex: '2 1 250px', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '10px' }}>Rating Breakdown</div>
                  {[5,4,3,2,1].map(star => {
                    const count = mockReviews.filter(r => r.rating === star).length;
                    const pct = mockReviews.length ? (count / mockReviews.length * 100) : 0;
                    return (
                      <div key={star} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', width: '14px' }}>{star}★</span>
                        <div style={{ flex: 1, height: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '4px', overflow: 'hidden' }}>
                          <div style={{ width: `${pct}%`, height: '100%', backgroundColor: '#F59E0B', borderRadius: '4px' }} />
                        </div>
                        <span style={{ fontSize: '11px', color: 'var(--text-lighter)', width: '20px' }}>{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              {/* Review List */}
              <SimpleTable headers={['Trip ID','Reviewed Party','Rating','Feedback','Date','Status', ...(isManagerOrAbove ? ['Actions'] : [])]}
                rows={mockReviews.map(r => {
                  const row = [
                    <span key="t" style={{color:'var(--primary-blue)',cursor:'pointer'}}>{r.tripId}</span>,
                    r.party,
                    <div key="r" style={{display:'flex',gap:'1px'}}>{[1,2,3,4,5].map(s=><Star key={s} size={12} color="#F59E0B" fill={s<=r.rating?'#F59E0B':'none'}/>)}</div>,
                    <span key="f" style={{maxWidth:'200px',display:'inline-block',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{r.comment}</span>,
                    r.date,
                    <span key="s" style={STATUS_BADGE(r.status)}>{r.status}</span>,
                  ];
                  if (isManagerOrAbove) {
                    row.push(
                      <div key="a" style={{display:'flex',gap:'6px'}}>
                        <SmallBtn icon={<Flag size={13}/>} label="Flag"/>
                        <SmallBtn icon={<EyeOff size={13}/>} label="Hide"/>
                      </div>
                    );
                  }
                  return row;
                })}
              />
            </div>
          )}

          {/* --- TAB 7: TICKETS (rows 138-149) --- */}
          {activeTab === 'Tickets' && (
            <div style={{ overflowX: 'auto' }}>
              <SimpleTable headers={['Ticket ID','Type','Request Type','Subject','Status','Created','Last Updated','Closed By','Closed Date','Priority', ...(isFinanceVisible ? ['Trip ID','Amount'] : [])]}
                rows={mockTickets.map(t => {
                  const row = [
                    <span key="id" style={{fontWeight:'600',color:'var(--primary-blue)'}}>{t.id}</span>,
                    t.type, t.requestType,
                    <span key="sub" style={{maxWidth:'180px',display:'inline-block',overflow:'hidden',textOverflow:'ellipsis',whiteSpace:'nowrap'}}>{t.subject}</span>,
                    <span key="s" style={STATUS_BADGE(t.status)}>{t.status}</span>,
                    t.created, t.updated, t.closedBy, t.closedDate,
                    <span key="p" style={STATUS_BADGE(t.priority === 'Urgent' ? 'Escalated' : t.priority === 'High' ? 'Open' : 'Active')}>{t.priority}</span>,
                  ];
                  if (isFinanceVisible) {
                    row.push(t.tripId ? <span key="tid" style={{color:'var(--primary-blue)',cursor:'pointer'}}>{t.tripId}</span> : '—');
                    row.push(t.amount || '—');
                  }
                  return row;
                })}
              />
            </div>
          )}

          {/* --- TAB 8: ADMIN NOTES (rows 150-155) --- */}
          {activeTab === 'Admin Notes' && isManagerOrAbove && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Add Note */}
              <div style={{ display: 'flex', gap: '12px' }}>
                <input value={newNote} onChange={(e) => setNewNote(e.target.value)} placeholder="Add an internal note (not visible to company)..." style={{ flex: 1, padding: '10px 16px', borderRadius: '10px', border: '1px solid var(--border-medium)', fontSize: '13px', outline: 'none', color: 'var(--text-main)', backgroundColor: 'var(--card-bg)' }} />
                <button onClick={() => { if (newNote.trim()) { setNotes([{ id: Date.now(), text: newNote, addedBy: userRole === 'superadmin' ? 'Super Admin' : 'Admin', date: 'Just now' }, ...notes]); setNewNote(''); } }} style={{ padding: '10px 20px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '13px', fontWeight: '600', border: 'none', cursor: 'pointer', whiteSpace: 'nowrap' }}>
                  <Plus size={14} style={{display:'inline',verticalAlign:'middle',marginRight:'4px'}} /> Add Note
                </button>
              </div>
              <div style={{ fontSize: '11px', color: 'var(--text-lighter)', padding: '0 4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <AlertTriangle size={12} /> Internal notes are not visible to the company user.
              </div>
              {/* Notes List */}
              {notes.map(note => (
                <div key={note.id} style={{ padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{note.addedBy}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>• {note.date}</span>
                    </div>
                    {(isSuperAdmin || note.addedBy === (userRole === 'superadmin' ? 'Super Admin' : 'Admin')) && (
                      <div style={{ display: 'flex', gap: '6px' }}>
                        <SmallBtn icon={<Edit3 size={13}/>} label="Edit"/>
                        <SmallBtn icon={<Trash2 size={13}/>} label="Delete" danger/>
                      </div>
                    )}
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: 0, lineHeight: '1.5' }}>{note.text}</p>
                </div>
              ))}
            </div>
          )}
          {activeTab === 'Admin Notes' && !isManagerOrAbove && (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-lighter)' }}>You do not have permission to view admin notes.</div>
          )}

        </div>
      </div>
    </div>
  );
};

export default EntityDetailView;

/* ===== REUSABLE SUB-COMPONENTS ===== */

const InfoSection = ({ title, children }) => (
  <div>
    <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 14px 0', paddingBottom: '8px', borderBottom: '1px solid var(--border-light)' }}>{title}</h3>
    <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>{children}</div>
  </div>
);

const InfoRow = ({ label, value, badge, badgeColor, highlight }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: highlight ? '8px 12px' : '0', backgroundColor: highlight ? '#FEF2F2' : 'transparent', borderRadius: highlight ? '8px' : '0', border: highlight ? '1px solid #FCA5A5' : 'none' }}>
    <span style={{ fontSize: '13px', color: 'var(--text-lighter)', minWidth: '200px' }}>{label}</span>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ fontSize: '13px', color: highlight ? '#DC2626' : 'var(--text-main)', fontWeight: '500', textAlign: 'right' }}>{value}</span>
      {badge && <span style={{ fontSize: '10px', fontWeight: '600', padding: '2px 8px', borderRadius: '10px', backgroundColor: badgeColor ? `${badgeColor}15` : '#F0FDF4', color: badgeColor || '#16A34A', border: `1px solid ${badgeColor || '#86EFAC'}30` }}>{badge}</span>}
    </div>
  </div>
);

const MiniStat = ({ label, value, color }) => (
  <div style={{ flex: '1 1 140px', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
    <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '6px' }}>{label}</div>
    <div style={{ fontSize: '18px', fontWeight: '700', color: color || 'var(--primary-blue)' }}>{value}</div>
  </div>
);

const TimelineItem = ({ date, text, status }) => (
  <div style={{ position: 'relative', paddingLeft: '8px' }}>
    <div style={{ position: 'absolute', left: '-22px', top: '4px', width: '10px', height: '10px', borderRadius: '50%', backgroundColor: status === 'Approved' ? '#16A34A' : status === 'Rejected' ? '#DC2626' : status === 'Resubmitted' ? '#2563EB' : '#EA580C', border: '2px solid var(--card-bg)' }} />
    <div style={{ fontSize: '11px', color: 'var(--text-lighter)', marginBottom: '2px' }}>{date}</div>
    <div style={{ fontSize: '13px', color: 'var(--text-main)' }}>{text}</div>
  </div>
);

const ExpiryRow = ({ label, status, color, bg }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: '8px', backgroundColor: bg, border: `1px solid ${color}30` }}>
    <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{label}</span>
    <span style={{ fontSize: '11px', fontWeight: '600', color, padding: '2px 10px', borderRadius: '10px', backgroundColor: `${color}15` }}>{status}</span>
  </div>
);

const SimpleTable = ({ headers, rows }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
    <thead>
      <tr>{headers.map((h,i) => <th key={i} style={{ padding: '10px 14px', fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.3px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)', whiteSpace: 'nowrap', backgroundColor: 'var(--bg-color)' }}>{h}</th>)}</tr>
    </thead>
    <tbody>
      {rows.map((row,ri) => (
        <tr key={ri} style={{ borderBottom: '1px solid var(--border-light)' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor='transparent'}>
          {row.map((cell,ci) => <td key={ci} style={{ padding: '12px 14px', color: 'var(--text-main)', whiteSpace: 'nowrap' }}>{cell}</td>)}
        </tr>
      ))}
    </tbody>
  </table>
);

const SmallBtn = ({ icon, label, danger }) => (
  <button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 10px', borderRadius: '6px', border: `1px solid ${danger ? '#FCA5A5' : 'var(--border-medium)'}`, backgroundColor: danger ? '#FEF2F2' : 'var(--card-bg)', color: danger ? '#DC2626' : 'var(--text-main)', fontSize: '11px', fontWeight: '500', cursor: 'pointer', whiteSpace: 'nowrap' }}>
    {icon} {label}
  </button>
);
