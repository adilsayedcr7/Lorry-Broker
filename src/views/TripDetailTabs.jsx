import React, { useState } from 'react';
import { MapPin, Clock, Package, Truck, CreditCard, CheckCircle, XCircle, AlertTriangle, Eye, Download, Star, ChevronLeft, ChevronRight, Search, FileText, Navigation, Shield, Award, Flag, RefreshCw } from 'lucide-react';

/* ===== SHARED PRIMITIVES ===== */
const PER_PAGE = 10;
const Badge = ({ status }) => { 
  const m = { 
    Active:'info', Completed:'success', Paid:'success', Success:'success', Approved:'success', Verified:'success', Released:'success', Funded:'success', 'Fully Released':'success', 'Yes':'success', 
    Pending:'warning', 'In Escrow':'warning', 'Partially Released':'warning', 'In Progress':'warning', 'On Hold':'warning', 'Under Investigation':'warning', 
    Cancelled:'error', Failed:'error', Rejected:'error', Frozen:'error', Breakdown:'error', Accident:'error', Emergency:'error', No:'error',
    'N/A':'muted', 'Other':'muted', Open:'info', Escalated:'warning', Resolved:'success', Fuel:'info', Toll:'info', Food:'warning', Maintenance:'warning' 
  }; 
  const p = m[status] || 'muted'; 
  const text = p === 'muted' ? 'var(--text-muted)' : `var(--semantic-${p}-text)`;
  const bg = p === 'muted' ? 'var(--bg-color)' : `var(--semantic-${p}-bg)`;
  const border = p === 'muted' ? 'var(--border-medium)' : `var(--semantic-${p}-border)`;
  return <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '20px', backgroundColor: bg, color: text, border: `1px solid ${border}`, whiteSpace: 'nowrap', display: 'inline-block' }}>{status}</span>; 
};
const Th = ({ children, style: s }) => (<th style={{ padding: '11px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)', whiteSpace: 'nowrap', backgroundColor: 'var(--bg-color)', ...s }}>{children}</th>);
const Td = ({ children, style: s }) => (<td style={{ padding: '12px 16px', color: 'var(--text-main)', whiteSpace: 'nowrap', fontSize: '13px', borderBottom: '1px solid var(--border-light)', ...s }}>{children}</td>);
const TR = ({ children }) => (<tr style={{ transition: 'background 0.1s' }} onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>{children}</tr>);
const Link = ({ id }) => <span style={{ color: 'var(--primary-blue)', fontWeight: '600', cursor: 'pointer', fontSize: '13px' }}>{id}</span>;
const Btn = ({ icon, label, primary, danger }) => (<button style={{ display: 'flex', alignItems: 'center', gap: '4px', padding: '5px 12px', borderRadius: '6px', border: `1px solid ${danger ? '#FECACA' : primary ? 'var(--primary-blue)' : 'var(--border-medium)'}`, backgroundColor: danger ? '#FEF2F2' : primary ? 'var(--primary-blue)' : 'var(--card-bg)', color: danger ? '#DC2626' : primary ? 'white' : 'var(--text-main)', fontSize: '11px', fontWeight: '500', cursor: 'pointer', whiteSpace: 'nowrap' }}>{icon} {label}</button>);
const SectionHead = ({ icon, title }) => (<h3 style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 16px 0', textTransform: 'uppercase', letterSpacing: '0.4px', display: 'flex', alignItems: 'center', gap: '8px' }}>{icon} {title}</h3>);
const InfoRow = ({ label, value, note, warn }) => (<div style={{ padding: '6px 0' }}><div style={{ fontSize: '11px', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.4px', marginBottom: '4px' }}>{label}</div><div style={{ fontSize: '13px', color: warn ? 'var(--semantic-error-text)' : 'var(--text-main)', fontWeight: '500' }}>{value} {note && <span style={{ fontSize: '10px', color: 'var(--semantic-success-text)', marginLeft: '6px', fontWeight: '600' }}>{note}</span>}</div></div>);
const MiniStat = ({ label, value, color, icon }) => (<div style={{ padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-light)', backgroundColor: 'var(--card-bg)', flex: '1 1 200px', minWidth: '180px' }}><div style={{ fontSize: '10px', color: 'var(--text-lighter)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '500', display: 'flex', alignItems: 'center', gap: '5px' }}>{icon && <span style={{ fontSize: '13px' }}>{icon}</span>}{label}</div><div style={{ fontSize: '20px', fontWeight: '700', color: color || 'var(--primary-blue)', letterSpacing: '-0.3px' }}>{value}</div></div>);
const SearchInput = ({ value, onChange, placeholder }) => (<div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '7px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', minWidth: '220px' }}><Search size={14} color="var(--text-lighter)" /><input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder || 'Search...'} style={{ border: 'none', outline: 'none', fontSize: '12px', color: 'var(--text-main)', backgroundColor: 'transparent', width: '100%' }} /></div>);
const Pagination = ({ currentPage, totalPages, onPageChange, totalItems }) => (<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px', borderTop: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', marginTop: 'auto' }}><span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>Showing {Math.min((currentPage - 1) * PER_PAGE + 1, totalItems)}–{Math.min(currentPage * PER_PAGE, totalItems)} of {totalItems}</span><div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><PgBtn onClick={() => onPageChange(Math.max(1, currentPage - 1))} disabled={currentPage === 1}><ChevronLeft size={14} /></PgBtn>{Array.from({ length: Math.min(totalPages, 5) }, (_, i) => { let p; if (totalPages <= 5) p = i + 1; else if (currentPage <= 3) p = i + 1; else if (currentPage >= totalPages - 2) p = totalPages - 4 + i; else p = currentPage - 2 + i; return <PgBtn key={p} onClick={() => onPageChange(p)} active={p === currentPage}>{p}</PgBtn>; })}<PgBtn onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))} disabled={currentPage >= totalPages}><ChevronRight size={14} /></PgBtn></div></div>);
const PgBtn = ({ children, onClick, disabled, active }) => (<button onClick={onClick} disabled={disabled} style={{ width: '30px', height: '30px', borderRadius: '8px', border: active ? 'none' : '1px solid var(--border-medium)', backgroundColor: active ? 'var(--primary-blue)' : 'var(--card-bg)', color: active ? 'white' : 'var(--text-main)', cursor: disabled ? 'default' : 'pointer', opacity: disabled ? 0.4 : 1, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: '600' }}>{children}</button>);

/* ===== TAB ROUTER ===== */
export const renderTripTabContent = (tab, t, roles) => {
  const map = { 'Trip Overview': TripOverviewTab, 'Cargo / Consignment': CargoTab, 'Driver & Vehicle': DriverVehicleTab, 'Payment & Escrow': PaymentTab, 'Milestones & Proof': MilestonesTab, 'GPS & Tracking': GPSTab, 'Expenses': ExpensesTab, 'Disputes': DisputesTab, 'SOS & Exceptions': SOSTab, 'Audit Log': AuditTab };
  const C = map[tab]; return C ? <C t={t} roles={roles} /> : null;
};

/* ===== TAB 1: TRIP OVERVIEW ===== */
const TripOverviewTab = ({ t, roles }) => {
  const isCancelled = t.status === 'Cancelled';
  return (<div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px' }}>
      <div><SectionHead icon={<MapPin size={15} color="var(--primary-blue)" />} title="Route Details" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px 32px' }}>
          <InfoRow label="Pickup Location" value={t.from ? `${t.from} — Warehouse A, Industrial Area, Pin 400001` : 'Mumbai — Warehouse A, Industrial Area, Pin 400001'} />
          <InfoRow label="Drop Location" value={t.to ? `${t.to} — Godown B, Main Highway, Pin 110001` : 'Delhi — Godown B, Main Highway, Pin 110001'} />
          <InfoRow label="Gate Instructions (Pickup)" value="Use Gate 3 — Security clearance required" />
          <InfoRow label="Gate Instructions (Delivery)" value="Dock 7 — Contact Manager on arrival" />
        </div>
      </div>
      <div><SectionHead icon={<Clock size={15} color="var(--primary-blue)" />} title="Schedule" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px 32px' }}>
          <InfoRow label="Scheduled Pickup" value={`${t.startDate || '10 Jan 2026'}, 06:00 AM`} />
          <InfoRow label="Actual Pickup" value="10 Jan 2026, 06:45 AM" note="+45 min" />
          <InfoRow label="Scheduled Delivery" value="12 Jan 2026, 10:00 PM" />
          <InfoRow label="Actual Delivery" value={t.status === 'Completed' ? '12 Jan 2026, 08:30 PM' : '—'} />
        </div>
      </div>
    </div>
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <MiniStat icon="🕐" label="Trip Duration" value="1d 14h 30m" />
      {roles.isManagerOrAbove && <MiniStat icon="⏱️" label="Delay" value="45 min" color="var(--semantic-warning-text)" />}
      <MiniStat icon="📏" label="Distance (est.)" value="1,450 km" />
    </div>
    {isCancelled && (<div style={{ borderRadius: '12px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)', padding: '20px 24px' }}>
      <SectionHead icon={<XCircle size={15} color="var(--semantic-error-text)" />} title="Cancellation Details" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '10px 32px' }}>
        <InfoRow label="Cancellation Reason" value="Cargo not ready at pickup" warn />
        <InfoRow label="Cancelled By" value="Company — Reliance Retail" />
        <InfoRow label="Cancellation Date" value="10 Jan 2026, 08:15 AM" />
      </div>
    </div>)}
  </div>);
};

/* ===== TAB 2: CARGO / CONSIGNMENT ===== */
const CargoTab = ({ t, roles }) => (
  <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
    <div><SectionHead icon={<Package size={15} color="var(--primary-blue)" />} title="Cargo Details" />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '10px 32px' }}>
        <InfoRow label="Consignment / Load ID" value={<Link id={t.consignment || 'CON-700001'} />} />
        <InfoRow label="Cargo Category" value={t.cargoType || 'FMCG'} />
        <InfoRow label="Item Description" value="Packaged food products — Mixed SKUs" />
        <InfoRow label="Packaging Type" value="Palletized Cartons" />
        <InfoRow label="Weight" value={t.cargoWeight || '18 tons'} />
        {roles.isFinanceVisible && <InfoRow label="Declared Cargo Value" value="₹12,50,000" />}
        <InfoRow label="Vehicle Type Required" value="Open Body — 16T" />
        <InfoRow label="Vehicle Capacity Required" value="16 tons" />
      </div>
    </div>
    {roles.isFinanceVisible && (<div><SectionHead icon={<Shield size={15} color="var(--primary-blue)" />} title="Insurance" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px 32px' }}>
        <InfoRow label="Insurance Opted?" value="Yes" note="✓ Insured" />
        <InfoRow label="Insurance Premium" value="₹6,250" />
        <InfoRow label="Claim ID" value="—" />
      </div>
    </div>)}
  </div>
);

/* ===== TAB 3: DRIVER & VEHICLE ===== */
const DriverVehicleTab = ({ t, roles }) => (
  <div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
    <div><SectionHead icon={<Truck size={15} color="var(--primary-blue)" />} title="Driver Info" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 32px' }}>
        <InfoRow label="Driver Name" value={<Link id={t.driver || 'Suresh K.'} />} />
        <InfoRow label="Mobile Number" value="+91 98450 12345" note="📞 Call" />
        <InfoRow label="Rating" value="4.3 ⭐" />
        {roles.isHelpdeskOrAbove && <><InfoRow label="Aadhaar Verification" value="✓ Verified" note="DigiLocker" /><InfoRow label="DL Number / Expiry" value="KA50/2020/1234 — Exp: 15 Sep 2028" /></>}
      </div>
    </div>
    <div><SectionHead icon={<Navigation size={15} color="var(--primary-blue)" />} title="Vehicle Info" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 32px' }}>
        <InfoRow label="Registration Number" value={<Link id={t.vehicle || 'KA-01-AB-1234'} />} />
        <InfoRow label="Make & Model" value="Tata Prima 4928.S" />
        <InfoRow label="Type / Category" value="Open Body — 16T" />
        <InfoRow label="Transporter" value={<Link id={t.transporter || 'Ramesh Logistics'} />} />
      </div>
    </div>
    {roles.isHelpdeskOrAbove && (<div><SectionHead icon={<FileText size={15} color="var(--primary-blue)" />} title="Document Expiry" />
      <div style={{ borderRadius: '10px', border: '1px solid var(--border-light)', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '500px' }}><thead><tr><Th>Document</Th><Th>Expiry Date</Th><Th>Status</Th></tr></thead>
          <tbody>{[{ n: 'RC Book', e: '15 Mar 2028', s: 'Active' }, { n: 'Insurance', e: '20 Jun 2026', s: 'Active' }, { n: 'PUC Certificate', e: '10 Apr 2026', s: 'Pending' }, { n: 'Fitness Certificate', e: '01 Jan 2027', s: 'Active' }].map((d, i) => (<TR key={i}><Td style={{ fontWeight: '500' }}>{d.n}</Td><Td>{d.e}</Td><Td><Badge status={d.s} /></Td></TR>))}</tbody>
        </table>
      </div>
    </div>)}
  </div>
);

/* ===== TAB 4: PAYMENT & ESCROW ===== */
const PaymentTab = ({ t, roles }) => {
  if (!roles.isFinanceVisible) return <PermGate label="Payment & Escrow" icon={<CreditCard size={24} />} />;
  const amt = t.amount || 45000;
  return (<div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <MiniStat icon="💰" label="Trip Amount" value={`₹${amt.toLocaleString('en-IN')}`} />
      <MiniStat icon="📥" label="Advance (30%)" value={`₹${Math.round(amt * 0.3).toLocaleString('en-IN')}`} color="var(--primary-blue)" />
      <MiniStat icon="📤" label="Balance (70%)" value={`₹${Math.round(amt * 0.7).toLocaleString('en-IN')}`} color="var(--semantic-warning-text)" />
      <MiniStat icon="🏦" label="Platform Fee (3%)" value={`₹${Math.round(amt * 0.03).toLocaleString('en-IN')}`} color="var(--primary-blue)" />
    </div>
    <div><SectionHead icon={<CreditCard size={15} color="var(--primary-blue)" />} title="Payment Details" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 32px' }}>
        <InfoRow label="Payment Terms" value="30% Advance / 70% on POD" />
        <InfoRow label="Escrow Status" value="Funded" />
        <InfoRow label="Advance Payment Status" value="Released" /><InfoRow label="Advance Released On" value="10 Jan 2026, 07:00 AM" />
        <InfoRow label="Final Payment Status" value={t.payStatus || 'Pending'} /><InfoRow label="Final Released On" value="—" />
      </div>
    </div>
    <div><SectionHead icon={<FileText size={15} color="var(--primary-blue)" />} title="Gateway & Compliance" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 32px' }}>
        <InfoRow label="Gateway Reference IDs" value="pay_LxR1234567890" /><InfoRow label="Payment Failure Reason" value="—" />
        <InfoRow label="Dispute-Frozen Payment?" value="No" /><InfoRow label="Manual Override" value="Not applied" />
      </div>
    </div>
  </div>);
};

/* ===== TAB 5: MILESTONES & PROOF ===== */
const MilestonesTab = ({ t, roles }) => {
  const milestones = [
    { label: 'ASSIGNED', time: '10 Jan 2026, 05:30 AM', status: 'done', note: 'Driver accepted trip' },
    { label: 'ARRIVED AT PICKUP', time: '10 Jan 2026, 06:30 AM', status: 'done', note: 'GPS confirmed arrival' },
    { label: 'LOADING STARTED', time: '10 Jan 2026, 06:45 AM', status: 'done' },
    { label: 'LOADING COMPLETED', time: '10 Jan 2026, 08:00 AM', status: 'done' },
    { label: 'IN TRANSIT', time: '10 Jan 2026, 08:15 AM', status: t.status === 'Active' ? 'current' : 'done' },
    { label: 'ARRIVED AT DELIVERY', time: t.status === 'Completed' ? '12 Jan 2026, 07:30 PM' : '—', status: t.status === 'Completed' ? 'done' : 'pending', note: t.status === 'Completed' ? 'GPS confirmed' : '' },
    { label: 'DELIVERED', time: t.status === 'Completed' ? '12 Jan 2026, 08:00 PM' : '—', status: t.status === 'Completed' ? 'done' : 'pending' },
    { label: 'TRIP CLOSED', time: t.status === 'Completed' ? '12 Jan 2026, 08:30 PM' : '—', status: t.status === 'Completed' ? 'done' : 'pending' },
  ];
  const mColors = { done: 'var(--semantic-success-text)', current: 'var(--primary-blue)', pending: 'var(--text-lighter)' };
  return (<div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
    <div><SectionHead icon={<Clock size={15} color="var(--primary-blue)" />} title="Trip Timeline" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0', marginLeft: '6px' }}>
        {milestones.map((m, i) => (<div key={i} style={{ display: 'flex', gap: '16px', minHeight: '54px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '20px' }}>
            <div style={{ width: '14px', height: '14px', borderRadius: '50%', backgroundColor: mColors[m.status], border: m.status === 'current' ? '3px solid var(--primary-light)' : '3px solid var(--card-bg)', boxShadow: `0 0 0 1px ${mColors[m.status]}`, flexShrink: 0, zIndex: 1 }} />
            {i < milestones.length - 1 && <div style={{ width: '2px', flex: 1, backgroundColor: m.status === 'pending' ? 'var(--border-light)' : 'var(--semantic-success-text)', marginTop: '-1px' }} />}
          </div>
          <div style={{ paddingBottom: '12px' }}>
            <div style={{ fontSize: '12px', fontWeight: '600', color: m.status === 'pending' ? 'var(--text-lighter)' : 'var(--text-main)', letterSpacing: '0.3px' }}>{m.label}</div>
            <div style={{ fontSize: '12px', color: 'var(--text-lighter)', marginTop: '2px' }}>{m.time}</div>
            {m.note && <div style={{ fontSize: '11px', color: 'var(--semantic-success-text)', marginTop: '2px', fontWeight: '500' }}>{m.note}</div>}
          </div>
        </div>))}
      </div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
      <div style={{ borderRadius: '12px', border: '1px solid var(--border-light)', padding: '20px' }}>
        <SectionHead icon={<FileText size={15} color="var(--primary-blue)" />} title="Loading Proof" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <InfoRow label="Photos" value="3 images uploaded" note="View / Download" />
          <InfoRow label="Approval Status" value="Approved" /><InfoRow label="Approved By" value="Company Admin — Reliance Retail" />
        </div>
      </div>
      <div style={{ borderRadius: '12px', border: '1px solid var(--border-light)', padding: '20px' }}>
        <SectionHead icon={<FileText size={15} color="var(--primary-blue)" />} title="POD (Proof of Delivery)" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <InfoRow label="POD Document" value={t.status === 'Completed' ? 'Uploaded' : '—'} note={t.status === 'Completed' ? 'View / Download' : ''} />
          <InfoRow label="POD Photos" value={t.status === 'Completed' ? '2 images' : '—'} />
          <InfoRow label="Delivery Signature" value={t.status === 'Completed' ? 'Captured' : '—'} />
          <InfoRow label="POD Approval" value={t.status === 'Completed' ? 'Approved' : 'Pending'} />
          {t.status === 'Completed' && <InfoRow label="Approved By" value="Company Admin" />}
        </div>
      </div>
    </div>
  </div>);
};

/* ===== TAB 6: GPS & TRACKING ===== */
const GPSTab = ({ t, roles }) => {
  if (!roles.isManagerOrAbove) return <PermGate label="GPS & Tracking" icon={<Navigation size={24} />} />;
  return (<div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
    <div style={{ height: '220px', borderRadius: '12px', border: '1px solid var(--border-light)', backgroundColor: '#F1F5F9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: '8px' }}>
      <Navigation size={32} color="var(--text-lighter)" />
      <span style={{ fontSize: '14px', color: 'var(--text-lighter)', fontWeight: '500' }}>Live Map — Placeholder</span>
      <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>Real-time driver tracking will appear here</span>
    </div>
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <MiniStat icon="📍" label="Current Position" value="19.076°N, 72.877°E" /><MiniStat icon="📡" label="Last GPS Update" value={t.lastGPS || '5 min ago'} color={t.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--text-muted)'} />
      <MiniStat icon="📏" label="Approximate Distance" value="845 km" /><MiniStat icon="⏰" label="ETA" value="6h 30m" color="var(--primary-blue)" />
      <MiniStat icon="🚗" label="Approximate Speed" value="62 km/h" />
    </div>
    <div><SectionHead icon={<Clock size={15} color="var(--primary-blue)" />} title="Location History" />
      <div style={{ borderRadius: '10px', border: '1px solid var(--border-light)', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '600px' }}><thead><tr><Th>Timestamp</Th><Th>Latitude</Th><Th>Longitude</Th><Th>Speed</Th><Th>Event</Th></tr></thead>
          <tbody>{[{ ts: '12 Jan 2026, 02:15 PM', lat: '19.076', lng: '72.877', speed: '62 km/h', ev: 'Moving' }, { ts: '12 Jan 2026, 01:30 PM', lat: '19.234', lng: '73.012', speed: '0 km/h', ev: '⏸ Idle — 45 min' }, { ts: '12 Jan 2026, 12:45 PM', lat: '19.456', lng: '73.345', speed: '58 km/h', ev: 'Moving' }, { ts: '12 Jan 2026, 11:00 AM', lat: '19.789', lng: '73.678', speed: '65 km/h', ev: 'Moving' }].map((r, i) => (<TR key={i}><Td>{r.ts}</Td><Td>{r.lat}</Td><Td>{r.lng}</Td><Td>{r.speed}</Td><Td><span style={{ fontSize: '12px', color: r.ev.includes('Idle') ? 'var(--semantic-warning-text)' : 'var(--semantic-success-text)', fontWeight: '500' }}>{r.ev}</span></Td></TR>))}</tbody>
        </table>
      </div>
    </div>
  </div>);
};

/* ===== TAB 7: EXPENSES ===== */
const ExpensesTab = ({ t, roles }) => {
  if (!roles.isFinanceVisible) return <PermGate label="Expenses" icon={<CreditCard size={24} />} />;
  const expenses = [{ id: 'EXP-001', cat: 'Fuel', amt: '₹4,500', date: '10 Jan 2026', status: 'Approved', approver: 'Transporter Admin' }, { id: 'EXP-002', cat: 'Toll', amt: '₹1,200', date: '11 Jan 2026', status: 'Approved', approver: 'Transporter Admin' }, { id: 'EXP-003', cat: 'Food', amt: '₹350', date: '11 Jan 2026', status: 'Pending', approver: '—' }, { id: 'EXP-004', cat: 'Maintenance', amt: '₹2,800', date: '12 Jan 2026', status: 'Rejected', approver: 'Admin', reason: 'No receipt attached' }];
  return (<div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
      <MiniStat icon="💰" label="Total Approved" value="₹5,700" color="var(--semantic-success-text)" /><MiniStat icon="⏳" label="Pending" value="₹350" color="var(--semantic-warning-text)" /><MiniStat icon="❌" label="Rejected" value="₹2,800" color="var(--semantic-error-text)" />
    </div>
    <div style={{ borderRadius: '10px', border: '1px solid var(--border-light)', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '700px' }}><thead><tr><Th>Expense ID</Th><Th>Category</Th><Th>Amount</Th><Th>Submitted</Th><Th>Status</Th><Th>Approved By</Th><Th>Receipt</Th></tr></thead>
        <tbody>{expenses.map(e => (<TR key={e.id}><Td style={{ fontWeight: '600' }}>{e.id}</Td><Td><Badge status={e.cat} /></Td><Td style={{ fontWeight: '600' }}>{e.amt}</Td><Td>{e.date}</Td><Td><Badge status={e.status} /></Td><Td style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{e.approver}</Td><Td><Btn icon={<Eye size={12} />} label="View" primary /></Td></TR>))}</tbody>
      </table>
    </div>
  </div>);
};

/* ===== TAB 8: DISPUTES ===== */
const DisputesTab = ({ t, roles }) => {
  if (!roles.isManagerOrAbove && !roles.isHelpdeskOrAbove) return <PermGate label="Disputes" icon={<Flag size={24} />} />;
  const disputes = [{ id: 'DIS-4001', category: 'Damage', desc: 'Goods arrived with water damage to 3 cartons', raisedBy: 'Company — Reliance Retail', date: '13 Jan 2026', status: 'Open', resolver: 'Admin — Priya M.', resolution: '—', payFrozen: 'Yes' }];
  return (<div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
    {disputes.length === 0 ? <EmptyState label="No disputes filed for this trip" /> : disputes.map(d => (<div key={d.id} style={{ borderRadius: '12px', border: '1px solid var(--border-light)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}><span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--primary-blue)' }}>{d.id}</span><Badge status={d.status} /><Badge status={d.category} /></div>
        {d.payFrozen === 'Yes' && <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '8px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: '1px solid var(--semantic-error-border)' }}>⚠️ Payment Frozen</span>}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '10px 32px' }}>
        <InfoRow label="Description" value={d.desc} /><InfoRow label="Raised By" value={d.raisedBy} />
        <InfoRow label="Raised On" value={d.date} /><InfoRow label="Evidence" value="2 photos uploaded" note="View" />
        <InfoRow label="Assigned Resolver" value={d.resolver} /><InfoRow label="Resolution Note" value={d.resolution} />
      </div>
    </div>))}
  </div>);
};

/* ===== TAB 9: SOS & EXCEPTIONS ===== */
const SOSTab = ({ t, roles }) => {
  if (!roles.isManagerOrAbove) return <PermGate label="SOS & Exceptions" icon={<AlertTriangle size={24} />} />;
  const hasSOS = t.hasSOS;
  return (<div style={{ padding: '24px 28px', display: 'flex', flexDirection: 'column', gap: '28px' }}>
    {hasSOS ? (<>
      <div style={{ borderRadius: '12px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)', padding: '20px' }}>
        <SectionHead icon={<AlertTriangle size={15} color="var(--semantic-error-text)" />} title="Active SOS Alert" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 32px' }}>
          <InfoRow label="SOS Alert ID" value="SOS-8001" /><InfoRow label="SOS Type" value="Breakdown" warn />
          <InfoRow label="Raised Date & Time" value="12 Jan 2026, 01:45 PM" /><InfoRow label="GPS Location" value="19.234°N, 73.012°E" note="📍 Map" />
          <InfoRow label="Driver Contact" value="+91 98450 12345" note="📞 Call" />
        </div>
      </div>
      <div><SectionHead icon={<FileText size={15} color="var(--primary-blue)" />} title="Resolution" />
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 32px' }}>
          <InfoRow label="Resolution Note" value="—" /><InfoRow label="Resolved By" value="—" />
          <InfoRow label="Resolved At" value="—" />
        </div>
      </div>
    </>) : <EmptyState label="No SOS alerts for this trip" />}
    <div><SectionHead icon={<RefreshCw size={15} color="var(--primary-blue)" />} title="Vehicle Swap" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px 32px' }}>
        <InfoRow label="Old Vehicle" value="—" /><InfoRow label="New Vehicle" value="—" />
        <InfoRow label="Swap Reason" value="—" /><InfoRow label="Authorised By" value="—" />
      </div>
    </div>
  </div>);
};

/* ===== TAB 10: AUDIT LOG ===== */
const AuditTab = ({ t, roles }) => {
  if (!roles.isManagerOrAbove) return <PermGate label="Audit Log" icon={<FileText size={24} />} />;
  const [page, setPage] = useState(1);
  const logs = [
    { ts: '12 Jan 2026, 08:30 PM', action: 'Trip Closed', prev: 'DELIVERED', next: 'CLOSED', by: 'System', reason: 'Auto-close after POD approval', ref: '—' },
    { ts: '12 Jan 2026, 08:00 PM', action: 'Status Changed', prev: 'IN TRANSIT', next: 'DELIVERED', by: 'System', reason: 'GPS milestone', ref: '—' },
    { ts: '12 Jan 2026, 01:45 PM', action: 'SOS Raised', prev: '—', next: 'SOS Active', by: 'Driver — Suresh K.', reason: 'Vehicle breakdown', ref: 'SOS-8001' },
    { ts: '10 Jan 2026, 08:15 AM', action: 'Status Changed', prev: 'LOADING', next: 'IN TRANSIT', by: 'System', reason: 'GPS milestone', ref: '—' },
    { ts: '10 Jan 2026, 07:00 AM', action: 'Payment Released', prev: 'Pending', next: 'Released', by: 'System', reason: 'Auto advance release', ref: 'pay_LxR1234567890' },
    { ts: '10 Jan 2026, 06:45 AM', action: 'Status Changed', prev: 'ASSIGNED', next: 'ARRIVED AT PICKUP', by: 'System', reason: 'GPS confirmed', ref: '—' },
    { ts: '10 Jan 2026, 05:30 AM', action: 'Driver Assigned', prev: '—', next: 'Suresh K.', by: 'Admin — Priya M.', reason: 'Manual assignment', ref: '—' },
    { ts: '09 Jan 2026, 04:00 PM', action: 'Trip Created', prev: '—', next: 'Unassigned', by: 'Company — Reliance Retail', reason: 'New booking', ref: '—' },
  ];
  const tp = Math.max(1, Math.ceil(logs.length / PER_PAGE)); const pg = logs.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  return (<>
    <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}><thead><tr><Th>Timestamp</Th><Th>Action / Event</Th><Th>Previous</Th><Th>New</Th><Th>Performed By</Th><Th>Reason / Note</Th>{roles.isFinanceVisible && <Th>Reference</Th>}</tr></thead>
        <tbody>{pg.map((l, i) => (<TR key={i}><Td style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{l.ts}</Td><Td style={{ fontWeight: '600' }}>{l.action}</Td><Td><Badge status={l.prev} /></Td><Td><Badge status={l.next} /></Td><Td style={{ fontSize: '12px' }}>{l.by}</Td><Td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', color: 'var(--text-muted)' }}>{l.reason}</Td>{roles.isFinanceVisible && <Td style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{l.ref}</Td>}</TR>))}</tbody>
      </table>
    </div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={logs.length} />
  </>);
};

/* ===== UTILITY ===== */
const PermGate = ({ label, icon }) => (<div style={{ padding: '80px 40px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>{React.cloneElement(icon, { color: 'var(--text-lighter)' })}<div style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text-lighter)' }}>You do not have permission to view {label}</div><div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>Contact your administrator for access.</div></div>);
const EmptyState = ({ label }) => (<div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-lighter)', fontSize: '14px', fontWeight: '500' }}>{label}</div>);
