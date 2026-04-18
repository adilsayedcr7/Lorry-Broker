import React, { useState } from 'react';
import { 
  FileText, ShieldCheck, DollarSign, XCircle, FileWarning, Download, Globe, CheckCircle2, Save, Undo2,
  Plus, Pencil, ToggleLeft, ToggleRight, Trash2, Clock, History, Settings, Zap, AlertTriangle,
  Calendar, Eye, Archive, ChevronDown, ChevronRight, Shield, Truck
} from 'lucide-react';

// ── MOCK DATA ──────────────────────────────────────────────────

const CANCELLATION_RULES = [
  { id: 'CR-001', name: 'Pre-Dispatch Cancellation by Company', stage: 'Before Dispatch', cancelledBy: 'Company', refundPct: 100, penaltyValue: 0, penaltyType: '₹', noticePeriod: 0, maxPerMonth: '', status: 'Active', effectiveFrom: '2025-01-01', effectiveTo: '', appliesTo: ['All'] },
  { id: 'CR-002', name: 'Post-Dispatch Pre-Loading Cancellation', stage: 'Post-Dispatch Pre-Loading', cancelledBy: 'Company', refundPct: 80, penaltyValue: 500, penaltyType: '₹', noticePeriod: 2, maxPerMonth: 5, status: 'Active', effectiveFrom: '2025-01-01', effectiveTo: '', appliesTo: ['Company'] },
  { id: 'CR-003', name: 'In-Transit Cancellation by Transporter', stage: 'In Transit', cancelledBy: 'Transporter', refundPct: 50, penaltyValue: 15, penaltyType: '%', noticePeriod: 0, maxPerMonth: 2, status: 'Draft', effectiveFrom: '2025-04-01', effectiveTo: '', appliesTo: ['Transporter'] },
];

const DRY_RUN_CHARGES = [
  { id: 'DR-001', name: 'Standard Dry Run Charge - Short Haul', trigger: 'Vehicle Dispatched + Load Cancelled Before Loading', chargeType: 'Fixed Amount', chargeValue: 1500, maxCap: '', chargedTo: 'Company', distanceThreshold: '', status: 'Active', effectiveFrom: '2025-01-01', effectiveTo: '' },
  { id: 'DR-002', name: 'Long Haul Dry Run - Per KM', trigger: 'Vehicle Arrived at Pickup + Cancelled', chargeType: 'Per KM', chargeValue: 25, maxCap: 5000, chargedTo: 'Company', distanceThreshold: 50, status: 'Active', effectiveFrom: '2025-01-01', effectiveTo: '' },
];

const COMMISSION_RULES = [
  { id: 'COM-001', name: 'Standard Platform Commission – 4%', rate: 4, basis: 'Percentage of Trip Value', appliesTo: 'Transporter', gst: 18, minAmount: 50, maxCap: '', entityOverride: true, status: 'Active', effectiveFrom: '2025-01-01', effectiveTo: '', impact: '₹3.2L revenue at this rate' },
  { id: 'COM-002', name: 'Premium Fleet Commission', rate: 2.5, basis: 'Percentage of Trip Value', appliesTo: 'Both', gst: 18, minAmount: 100, maxCap: 10000, entityOverride: false, status: 'Active', effectiveFrom: '2025-01-01', effectiveTo: '', impact: '₹1.8L revenue at this rate' },
  { id: 'COM-003', name: 'Fixed Per-Trip Booking Fee', rate: 150, basis: 'Fixed Per Trip', appliesTo: 'Company', gst: 18, minAmount: '', maxCap: '', entityOverride: false, status: 'Draft', effectiveFrom: '2025-05-01', effectiveTo: '', impact: 'Estimated ₹45K/mo' },
];

const INSURANCE_RULES = [
  { id: 'INS-001', name: 'Standard Cargo Insurance – In-Transit Cover', coverageType: 'Cargo in Transit', premiumRate: 0.3, minPremium: 200, maxCoverage: 500000, provider: 'ICICI Lombard', sacCode: '997135', gstRate: 18, deductible: 1000, cargoTypes: ['General', 'Electronics'], mandatory: 'Mandatory', status: 'Active', effectiveFrom: '2025-01-01', effectiveTo: '' },
  { id: 'INS-002', name: 'All Risk Premium Cover', coverageType: 'All Risk', premiumRate: 0.8, minPremium: 500, maxCoverage: 2000000, provider: 'Bajaj Allianz', sacCode: '997135', gstRate: 18, deductible: 2500, cargoTypes: ['High Value', 'Fragile'], mandatory: 'Optional', status: 'Active', effectiveFrom: '2025-01-01', effectiveTo: '' },
];

const TERMS_DOCS = [
  { id: 'TOU-v1.2', title: 'Terms of Use – Driver', type: 'Terms of Use', appliesTo: ['Driver'], version: '1.2', publishedDate: 'Mar 10, 2025', effectiveFrom: '2025-03-15', status: 'Published', accepted: 1245, pending: 89 },
  { id: 'PP-v2.0', title: 'Privacy Policy', type: 'Privacy Policy', appliesTo: ['All'], version: '2.0', publishedDate: 'Feb 01, 2025', effectiveFrom: '2025-02-15', status: 'Published', accepted: 3400, pending: 12 },
  { id: 'DA-v1.0', title: 'Driver Agreement', type: 'Driver Agreement', appliesTo: ['Driver'], version: '1.0', publishedDate: 'Jan 15, 2025', effectiveFrom: '2025-01-20', status: 'Published', accepted: 980, pending: 245 },
  { id: 'TA-v1.1', title: 'Transporter Agreement', type: 'Transporter Agreement', appliesTo: ['Transporter'], version: '1.1', publishedDate: '', effectiveFrom: '', status: 'Draft', accepted: 0, pending: 0 },
];

const PLATFORM_CONFIGS = [
  { id: 'CFG-001', category: 'Security', name: 'Stuck Trip Detection: No GPS update > X hours', currentValue: '2', defaultValue: '2', valueType: 'Number', unit: 'Hours', description: 'Triggers stuck trip flag', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Mar 20, 2025' },
  { id: 'CFG-002', category: 'Operational', name: 'Orphan Load Auto-Alert: No applicants after X hours', currentValue: '6', defaultValue: '6', valueType: 'Number', unit: 'Hours', description: 'Alert for unassigned loads', lastModifiedBy: 'sarah.admin', lastModifiedDate: 'Mar 18, 2025' },
  { id: 'CFG-003', category: 'SLA', name: 'KYC Review SLA: Must review within X days', currentValue: '3', defaultValue: '3', valueType: 'Number', unit: 'Days', description: 'KYC processing deadline', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Feb 10, 2025' },
  { id: 'CFG-004', category: 'SLA', name: 'Dispute Resolution SLA: Must resolve within X days', currentValue: '7', defaultValue: '7', valueType: 'Number', unit: 'Days', description: 'Max dispute resolution time', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Feb 10, 2025' },
  { id: 'CFG-005', category: 'Security', name: 'Bank Verification Retry Limit (max attempts)', currentValue: '3', defaultValue: '3', valueType: 'Number', unit: 'Attempts', description: 'Max bank verification retries', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Jan 15, 2025' },
  { id: 'CFG-006', category: 'Security', name: 'Session Timeout (global default)', currentValue: '30', defaultValue: '30', valueType: 'Number', unit: 'Minutes', description: 'User-level override possible', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Jan 10, 2025' },
  { id: 'CFG-007', category: 'Security', name: 'OTP Expiry Duration', currentValue: '10', defaultValue: '10', valueType: 'Number', unit: 'Minutes', description: 'Time before OTP expires', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Jan 10, 2025' },
  { id: 'CFG-008', category: 'Security', name: 'OTP Resend Cooldown', currentValue: '60', defaultValue: '60', valueType: 'Number', unit: 'Seconds', description: 'Wait time between OTP resends', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Jan 10, 2025' },
  { id: 'CFG-009', category: 'Security', name: 'Max Failed Login Attempts before Lockout', currentValue: '5', defaultValue: '5', valueType: 'Number', unit: 'Attempts', description: 'Account lockout threshold', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Jan 10, 2025' },
  { id: 'CFG-010', category: 'Financial', name: 'High Cancellation Rate Flag Threshold', currentValue: '30', defaultValue: '30', valueType: 'Percentage', unit: '%', description: '30% entities above flagged in Risk Monitoring', lastModifiedBy: 'sarah.admin', lastModifiedDate: 'Mar 01, 2025' },
  { id: 'CFG-011', category: 'Operational', name: 'Low Rating Flag Threshold (avg stars)', currentValue: '3.0', defaultValue: '3.0', valueType: 'Number', unit: 'Stars', description: 'Flag entities below this rating', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Feb 15, 2025' },
  { id: 'CFG-012', category: 'Financial', name: 'Escrow Hold Auto-Alert: Held > X days without release', currentValue: '7', defaultValue: '7', valueType: 'Number', unit: 'Days', description: 'Alert for stuck escrow funds', lastModifiedBy: 'manoj_fin', lastModifiedDate: 'Mar 05, 2025' },
  { id: 'CFG-013', category: 'Financial', name: 'Invoice Auto-Delete Retention Period', currentValue: '365', defaultValue: '365', valueType: 'Number', unit: 'Days', description: 'Retention before auto-purge', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Jan 10, 2025' },
  { id: 'CFG-014', category: 'Notifications', name: 'Document Expiry Alert: X days before expiry', currentValue: '30', defaultValue: '30', valueType: 'Number', unit: 'Days', description: 'Also 7 days amber', lastModifiedBy: 'adil_sayed', lastModifiedDate: 'Jan 10, 2025' },
  { id: 'CFG-015', category: 'Financial', name: 'High Value Load Alert Threshold', currentValue: '100000', defaultValue: '100000', valueType: 'Number', unit: '₹', description: 'Shown as badge on load', lastModifiedBy: 'manoj_fin', lastModifiedDate: 'Feb 20, 2025' },
];

const FEATURE_TOGGLES = [
  { id: 'FT-001', name: 'DigiLocker Integration', category: 'Integration', description: 'Enable DigiLocker-based document verification', status: 'Enabled', environment: 'All Environments', affectedRoles: 'Company + Driver', lastChangedBy: 'adil_sayed', lastChangedDate: 'Mar 15, 2025' },
  { id: 'FT-002', name: 'Insurance Module', category: 'Module', description: 'Show insurance options during booking', status: 'Enabled', environment: 'Prod Only', affectedRoles: 'Company + Driver', lastChangedBy: 'adil_sayed', lastChangedDate: 'Feb 20, 2025' },
  { id: 'FT-003', name: 'WhatsApp OTP Chatbot', category: 'Integration', description: 'Send OTPs via WhatsApp instead of SMS', status: 'Disabled', environment: 'Staging Only', affectedRoles: 'All', lastChangedBy: 'adil_sayed', lastChangedDate: 'Mar 10, 2025' },
  { id: 'FT-004', name: 'Dark Mode UI', category: 'UI', description: 'Enable dark theme toggle for admin panel', status: 'Enabled', environment: 'All Environments', affectedRoles: 'Admin', lastChangedBy: 'adil_sayed', lastChangedDate: 'Mar 01, 2025' },
  { id: 'FT-005', name: 'AI Load Matching', category: 'Experimental', description: 'ML-based load-to-vehicle matching suggestions', status: 'Disabled', environment: 'Staging Only', affectedRoles: 'Company', lastChangedBy: 'adil_sayed', lastChangedDate: 'Mar 20, 2025' },
];

const AUDIT_LOG = [
  { id: 'LOG-001', policyChanged: 'Commission Rate updated', tab: 'Commission', prevValue: '3.5%', newValue: '4%', changedBy: 'adil_sayed (Super Admin)', date: 'Mar 24, 2025 14:30', reason: 'Quarterly rate revision', changeStatus: 'Applied' },
  { id: 'LOG-002', policyChanged: 'Dry Run fixed charge updated', tab: 'Dry Run Charges', prevValue: '₹1,000', newValue: '₹1,500', changedBy: 'sarah.admin (Admin)', date: 'Mar 20, 2025 11:15', reason: 'Cost adjustment', changeStatus: 'Applied' },
  { id: 'LOG-003', policyChanged: 'Session Timeout changed', tab: 'Platform Config', prevValue: '60 min', newValue: '30 min', changedBy: 'adil_sayed (Super Admin)', date: 'Mar 18, 2025 09:00', reason: 'Security hardening', changeStatus: 'Applied' },
  { id: 'LOG-004', policyChanged: 'DigiLocker Integration toggled', tab: 'Feature Toggles', prevValue: 'Disabled', newValue: 'Enabled', changedBy: 'adil_sayed (Super Admin)', date: 'Mar 15, 2025 16:45', reason: '', changeStatus: 'Applied' },
];

// ── HELPERS ─────────────────────────────────────────────────────

const statusBadge = (status) => {
  const colors = { Active: 'var(--semantic-success)', Published: 'var(--semantic-success)', Enabled: 'var(--semantic-success)', Draft: 'var(--semantic-warning)', Archived: 'var(--text-muted)', Disabled: 'var(--text-muted)', Applied: 'var(--semantic-success)', 'Rolled Back': 'var(--semantic-error)' };
  const bgColors = { Active: 'var(--semantic-success-bg)', Published: 'var(--semantic-success-bg)', Enabled: 'var(--semantic-success-bg)', Draft: 'var(--semantic-warning-bg)', Archived: 'var(--bg-color)', Disabled: 'var(--bg-color)', Applied: 'var(--semantic-success-bg)', 'Rolled Back': 'var(--semantic-error-bg)' };
  const txtColors = { Active: 'var(--semantic-success-text)', Published: 'var(--semantic-success-text)', Enabled: 'var(--semantic-success-text)', Draft: 'var(--semantic-warning-text)', Archived: 'var(--text-muted)', Disabled: 'var(--text-muted)', Applied: 'var(--semantic-success-text)', 'Rolled Back': 'var(--semantic-error-text)' };
  return <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 8px', borderRadius: '4px', backgroundColor: bgColors[status] || 'var(--bg-color)', color: txtColors[status] || 'var(--text-muted)' }}>{status}</span>;
};

const categoryBadge = (cat) => {
  const colors = { Operational: '#3b82f6', Financial: '#eab308', Notifications: '#8b5cf6', Security: '#ef4444', SLA: '#10b981', Integration: '#3b82f6', Module: '#10b981', UI: '#8b5cf6', Experimental: '#f97316' };
  const c = colors[cat] || '#6b7280';
  return <span style={{ fontSize: '10px', fontWeight: '600', padding: '2px 6px', borderRadius: '4px', backgroundColor: `${c}15`, color: c, border: `1px solid ${c}30` }}>{cat}</span>;
};

const thStyle = { padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' };
const tdStyle = { padding: '14px 16px', fontSize: '13px', color: 'var(--text-main)' };
const tdMuted = { ...tdStyle, color: 'var(--text-muted)', fontSize: '12px' };

const addBtn = (label) => (
  <div style={{ padding: '16px' }}>
    <button style={{ backgroundColor: 'transparent', border: '1px dashed var(--border-medium)', width: '100%', padding: '12px', borderRadius: '8px', color: 'var(--primary-blue)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
      <Plus size={16} /> {label}
    </button>
  </div>
);

// ── COMPONENT ───────────────────────────────────────────────────

const AdminPoliciesView = ({ userRole = 'Super Admin' }) => {
  const [activeTab, setActiveTab] = useState('cancellation');
  const [hasChanges, setHasChanges] = useState(false);
  const [showAudit, setShowAudit] = useState(false);

  const tabs = [
    { id: 'cancellation', label: 'Cancellation Rules', icon: <XCircle size={16} /> },
    { id: 'dryrun', label: 'Dry Run Charges', icon: <Truck size={16} /> },
    { id: 'commission', label: 'Commission Rates', icon: <DollarSign size={16} /> },
    { id: 'insurance', label: 'Insurance Rules', icon: <ShieldCheck size={16} /> },
    { id: 'terms', label: 'Terms of Use', icon: <FileText size={16} /> },
    { id: 'platform', label: 'Platform Config & SLA', icon: <Settings size={16} /> },
    { id: 'features', label: 'Feature Toggles', icon: <Zap size={16} />, superOnly: true },
  ];

  // ── Tab Renderers ───────────────────────────────────────────

  const renderCancellationRules = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={thStyle}>Rule ID</th>
              <th style={thStyle}>Rule Name</th>
              <th style={thStyle}>Cancellation Stage</th>
              <th style={thStyle}>Cancelled By</th>
              <th style={thStyle}>Refund %</th>
              <th style={thStyle}>Penalty</th>
              <th style={thStyle}>Notice (hrs)</th>
              <th style={thStyle}>Max/Month</th>
              <th style={thStyle}>Applies To</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Effective From</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {CANCELLATION_RULES.map(r => (
              <tr key={r.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={tdMuted}>{r.id}</td>
                <td style={{ ...tdStyle, fontWeight: '600' }}>{r.name}</td>
                <td style={tdStyle}><span style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)' }}>{r.stage}</span></td>
                <td style={tdStyle}>{r.cancelledBy}</td>
                <td style={tdStyle}><span style={{ fontWeight: '700', color: r.refundPct === 100 ? 'var(--semantic-success-text)' : 'var(--text-main)' }}>{r.refundPct}%</span></td>
                <td style={tdStyle}>{r.penaltyValue > 0 ? `${r.penaltyType === '%' ? '' : '₹'}${r.penaltyValue}${r.penaltyType === '%' ? '%' : ''}` : '—'}</td>
                <td style={tdStyle}>{r.noticePeriod || '—'}</td>
                <td style={tdStyle}>{r.maxPerMonth || '—'}</td>
                <td style={tdMuted}>{r.appliesTo.join(', ')}</td>
                <td style={tdStyle}>{statusBadge(r.status)}</td>
                <td style={tdMuted}>{r.effectiveFrom}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '11px' }}><Pencil size={12} /></button>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: r.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--text-muted)', fontSize: '11px' }}>{r.status === 'Active' ? <ToggleRight size={14}/> : <ToggleLeft size={14}/>}</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {addBtn('Add New Cancellation Rule')}
    </div>
  );

  const renderDryRunCharges = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1100px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={thStyle}>Policy ID</th>
              <th style={thStyle}>Policy Name</th>
              <th style={thStyle}>Trigger Condition</th>
              <th style={thStyle}>Charge Type</th>
              <th style={thStyle}>Charge Value</th>
              <th style={thStyle}>Max Cap</th>
              <th style={thStyle}>Charged To</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Effective</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {DRY_RUN_CHARGES.map(r => (
              <tr key={r.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={tdMuted}>{r.id}</td>
                <td style={{ ...tdStyle, fontWeight: '600' }}>{r.name}</td>
                <td style={tdStyle}><span style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)' }}>{r.trigger}</span></td>
                <td style={tdStyle}>{r.chargeType}</td>
                <td style={tdStyle}><span style={{ fontWeight: '700' }}>{r.chargeType === 'Per KM' ? `₹${r.chargeValue}/km` : `₹${r.chargeValue}`}</span></td>
                <td style={tdStyle}>{r.maxCap ? `₹${r.maxCap}` : '—'}</td>
                <td style={tdStyle}>{r.chargedTo}</td>
                <td style={tdStyle}>{statusBadge(r.status)}</td>
                <td style={tdMuted}>{r.effectiveFrom}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--text-muted)' }}><Pencil size={12} /></button>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--semantic-success-text)' }}><ToggleRight size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {addBtn('Add New Dry Run Rule')}
    </div>
  );

  const renderCommissionRates = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1400px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={thStyle}>Rule ID</th>
              <th style={thStyle}>Rule Name</th>
              <th style={thStyle}>Rate</th>
              <th style={thStyle}>Basis</th>
              <th style={thStyle}>Applies To</th>
              <th style={thStyle}>GST %</th>
              <th style={thStyle}>Min Amount</th>
              <th style={thStyle}>Max Cap</th>
              <th style={thStyle}>Override</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Impact Preview</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {COMMISSION_RULES.map(r => (
              <tr key={r.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={tdMuted}>{r.id}</td>
                <td style={{ ...tdStyle, fontWeight: '600' }}>{r.name}</td>
                <td style={tdStyle}><span style={{ fontWeight: '700', color: 'var(--primary-blue)' }}>{r.basis === 'Fixed Per Trip' ? `₹${r.rate}` : `${r.rate}%`}</span></td>
                <td style={tdStyle}><span style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)' }}>{r.basis}</span></td>
                <td style={tdStyle}>{r.appliesTo}</td>
                <td style={tdStyle}>{r.gst}%</td>
                <td style={tdStyle}>{r.minAmount ? `₹${r.minAmount}` : '—'}</td>
                <td style={tdStyle}>{r.maxCap ? `₹${r.maxCap}` : '—'}</td>
                <td style={tdStyle}>{r.entityOverride ? <span style={{ color: 'var(--semantic-success-text)', fontSize: '12px' }}>Yes</span> : <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>No</span>}</td>
                <td style={tdStyle}>{statusBadge(r.status)}</td>
                <td style={{ ...tdMuted, fontStyle: 'italic' }}>{r.impact}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--text-muted)' }}><Pencil size={12} /></button>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: r.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--text-muted)' }}>{r.status === 'Active' ? <ToggleRight size={14}/> : <ToggleLeft size={14}/>}</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {addBtn('Add New Commission Rule')}
    </div>
  );

  const renderInsuranceRules = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1500px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={thStyle}>Rule ID</th>
              <th style={thStyle}>Rule Name</th>
              <th style={thStyle}>Coverage Type</th>
              <th style={thStyle}>Premium Rate</th>
              <th style={thStyle}>Min Premium</th>
              <th style={thStyle}>Max Coverage</th>
              <th style={thStyle}>Provider</th>
              <th style={thStyle}>SAC Code</th>
              <th style={thStyle}>GST %</th>
              <th style={thStyle}>Deductible</th>
              <th style={thStyle}>Mandatory</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {INSURANCE_RULES.map(r => (
              <tr key={r.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={tdMuted}>{r.id}</td>
                <td style={{ ...tdStyle, fontWeight: '600' }}>{r.name}</td>
                <td style={tdStyle}><span style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)' }}>{r.coverageType}</span></td>
                <td style={tdStyle}><span style={{ fontWeight: '700' }}>{r.premiumRate}%</span></td>
                <td style={tdStyle}>₹{r.minPremium}</td>
                <td style={tdStyle}>₹{r.maxCoverage.toLocaleString()}</td>
                <td style={tdStyle}>{r.provider}</td>
                <td style={tdMuted}>{r.sacCode}</td>
                <td style={tdStyle}>{r.gstRate}%</td>
                <td style={tdStyle}>₹{r.deductible.toLocaleString()}</td>
                <td style={tdStyle}>{r.mandatory === 'Mandatory' ? <span style={{ color: 'var(--semantic-error-text)', fontWeight: '600', fontSize: '12px' }}>Mandatory</span> : <span style={{ color: 'var(--text-muted)', fontSize: '12px' }}>Optional</span>}</td>
                <td style={tdStyle}>{statusBadge(r.status)}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--text-muted)' }}><Pencil size={12} /></button>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--semantic-success-text)' }}><ToggleRight size={14}/></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {addBtn('Add New Insurance Rule')}
    </div>
  );

  const renderTermsOfUse = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1100px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={thStyle}>Doc ID</th>
              <th style={thStyle}>Document Title</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Applies To</th>
              <th style={thStyle}>Version</th>
              <th style={thStyle}>Published</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Accepted</th>
              <th style={thStyle}>Pending</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {TERMS_DOCS.map(d => (
              <tr key={d.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={tdMuted}>{d.id}</td>
                <td style={{ ...tdStyle, fontWeight: '600' }}>{d.title}</td>
                <td style={tdStyle}>{categoryBadge(d.type === 'Terms of Use' ? 'Operational' : d.type === 'Privacy Policy' ? 'Security' : 'SLA')}<span style={{ marginLeft: '6px', fontSize: '12px' }}>{d.type}</span></td>
                <td style={tdStyle}>{d.appliesTo.join(', ')}</td>
                <td style={tdStyle}><span style={{ fontWeight: '600' }}>v{d.version}</span></td>
                <td style={tdMuted}>{d.publishedDate || '—'}</td>
                <td style={tdStyle}>{statusBadge(d.status)}</td>
                <td style={tdStyle}><span style={{ fontWeight: '600', color: 'var(--semantic-success-text)' }}>{d.accepted.toLocaleString()}</span></td>
                <td style={tdStyle}>{d.pending > 0 ? <span style={{ fontWeight: '600', color: 'var(--semantic-warning-text)' }}>{d.pending}</span> : '—'}</td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '6px' }}>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}><Eye size={12}/></button>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}><Download size={12}/></button>
                    {d.status === 'Draft' && <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--semantic-success-text)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>Publish</button>}
                    {d.status === 'Published' && <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--text-muted)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}><Archive size={12}/></button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {addBtn('Create New Version')}
    </div>
  );

  const renderPlatformConfig = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Configuration Name</th>
              <th style={thStyle}>Current Value</th>
              <th style={thStyle}>Default</th>
              <th style={thStyle}>Type</th>
              <th style={thStyle}>Unit</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Last Modified</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {PLATFORM_CONFIGS.map(c => (
              <tr key={c.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={tdMuted}>{c.id}</td>
                <td style={tdStyle}>{categoryBadge(c.category)}</td>
                <td style={{ ...tdStyle, fontWeight: '500', maxWidth: '300px' }}>{c.name}</td>
                <td style={tdStyle}>
                  <span style={{ fontWeight: '700', color: c.currentValue !== c.defaultValue ? 'var(--semantic-warning-text)' : 'var(--text-main)', padding: '2px 8px', borderRadius: '4px', backgroundColor: c.currentValue !== c.defaultValue ? 'var(--semantic-warning-bg)' : 'transparent' }}>
                    {c.currentValue}
                  </span>
                </td>
                <td style={tdMuted}>{c.defaultValue}</td>
                <td style={tdMuted}>{c.valueType}</td>
                <td style={tdMuted}>{c.unit}</td>
                <td style={{ ...tdMuted, maxWidth: '200px' }}>{c.description}</td>
                <td style={tdMuted}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span>{c.lastModifiedDate}</span>
                    <span style={{ fontSize: '11px' }}>by {c.lastModifiedBy}</span>
                  </div>
                </td>
                <td style={tdStyle}>
                  <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--primary-blue)', fontSize: '11px', fontWeight: '600' }}>Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderFeatureToggles = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ padding: '16px 20px', backgroundColor: 'var(--semantic-warning-bg)', borderBottom: '1px solid var(--border-medium)', display: 'flex', gap: '12px', alignItems: 'center' }}>
        <AlertTriangle size={16} color="var(--semantic-warning-text)" />
        <span style={{ fontSize: '13px', color: 'var(--semantic-warning-text)', fontWeight: '600' }}>Super Admin Only — Changes take instant effect. Confirmation required for each toggle.</span>
      </div>
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1100px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Feature Name</th>
              <th style={thStyle}>Category</th>
              <th style={thStyle}>Description</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Environment</th>
              <th style={thStyle}>Affected Roles</th>
              <th style={thStyle}>Last Changed</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {FEATURE_TOGGLES.map(f => (
              <tr key={f.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={tdMuted}>{f.id}</td>
                <td style={{ ...tdStyle, fontWeight: '600' }}>{f.name}</td>
                <td style={tdStyle}>{categoryBadge(f.category)}</td>
                <td style={{ ...tdMuted, maxWidth: '250px' }}>{f.description}</td>
                <td style={tdStyle}>{statusBadge(f.status)}</td>
                <td style={tdStyle}><span style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)' }}>{f.environment}</span></td>
                <td style={tdMuted}>{f.affectedRoles}</td>
                <td style={tdMuted}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span>{f.lastChangedDate}</span>
                    <span style={{ fontSize: '11px' }}>by {f.lastChangedBy}</span>
                  </div>
                </td>
                <td style={tdStyle}>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 12px', cursor: 'pointer', color: f.status === 'Enabled' ? 'var(--semantic-success-text)' : 'var(--text-muted)', fontWeight: '600', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      {f.status === 'Enabled' ? <><ToggleRight size={14} /> ON</> : <><ToggleLeft size={14} /> OFF</>}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderAuditTrail = () => (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><History size={18}/> Policy Change Audit Trail</h3>
        <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', background: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}><Download size={14}/> Export History</button>
      </div>
      <div style={{ overflowX: 'auto', flex: 1 }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1100px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={thStyle}>Log ID</th>
              <th style={thStyle}>Policy / Config Changed</th>
              <th style={thStyle}>Tab</th>
              <th style={thStyle}>Previous Value</th>
              <th style={thStyle}>New Value</th>
              <th style={thStyle}>Changed By</th>
              <th style={thStyle}>Date & Time</th>
              <th style={thStyle}>Reason</th>
              <th style={thStyle}>Status</th>
              <th style={thStyle}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {AUDIT_LOG.map(l => (
              <tr key={l.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={tdMuted}>{l.id}</td>
                <td style={{ ...tdStyle, fontWeight: '500' }}>{l.policyChanged}</td>
                <td style={tdStyle}>{categoryBadge(l.tab === 'Commission' ? 'Financial' : l.tab === 'Platform Config' ? 'Security' : l.tab === 'Feature Toggles' ? 'Integration' : 'Operational')}<span style={{ marginLeft: '6px', fontSize: '12px' }}>{l.tab}</span></td>
                <td style={tdStyle}><span style={{ backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', padding: '2px 6px', borderRadius: '4px', fontSize: '11px' }}>{l.prevValue}</span></td>
                <td style={tdStyle}><span style={{ backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', padding: '2px 6px', borderRadius: '4px', fontSize: '11px' }}>{l.newValue}</span></td>
                <td style={tdMuted}>{l.changedBy}</td>
                <td style={tdMuted}>{l.date}</td>
                <td style={tdMuted}>{l.reason || '—'}</td>
                <td style={tdStyle}>{statusBadge(l.changeStatus)}</td>
                <td style={tdStyle}>
                  {userRole === 'Super Admin' && <button style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--semantic-error-text)', fontSize: '11px', fontWeight: '600' }}>Rollback</button>}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContent = () => {
    if (showAudit) return renderAuditTrail();
    switch (activeTab) {
      case 'cancellation': return renderCancellationRules();
      case 'dryrun': return renderDryRunCharges();
      case 'commission': return renderCommissionRates();
      case 'insurance': return renderInsuranceRules();
      case 'terms': return renderTermsOfUse();
      case 'platform': return renderPlatformConfig();
      case 'features': return renderFeatureToggles();
      default: return null;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Policy Management</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Configure platform-wide operational and financial policies</p>
          <div style={{ display: 'flex', gap: '16px', marginTop: '8px', fontSize: '12px', color: 'var(--text-lighter)' }}>
            <span>Last updated: <strong style={{ color: 'var(--text-muted)' }}>Mar 24, 2025 14:30</strong></span>
            <span>By: <strong style={{ color: 'var(--text-muted)' }}>adil_sayed</strong></span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            <Download size={16} /> Export Config
          </button>
          <button 
            onClick={() => { setShowAudit(!showAudit); }}
            style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: showAudit ? 'var(--primary-light)' : 'var(--bg-color)', border: `1px solid ${showAudit ? 'var(--primary-blue)' : 'var(--border-medium)'}`, color: showAudit ? 'var(--primary-blue)' : 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            <History size={16} /> {showAudit ? 'Back to Policies' : 'Change History'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flex: 1, minHeight: 0, flexWrap: 'wrap' }}>
        {/* Sidebar Tabs */}
        {!showAudit && (
          <div style={{
            width: '240px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
            display: 'flex', flexDirection: 'column', padding: '16px', flexShrink: 0
          }}>
            <h3 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '16px', paddingLeft: '8px' }}>Policy Categories</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderRadius: '8px', border: 'none',
                    backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
                    color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                    cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '600' : '500',
                    textAlign: 'left', fontSize: '13px'
                  }}
                  onMouseOver={(e) => { if(activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)' } }}
                  onMouseOut={(e) => { if(activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)' } }}
                >
                  {tab.icon} 
                  <span style={{ flex: 1 }}>{tab.label}</span>
                  {tab.superOnly && <span style={{ fontSize: '9px', fontWeight: '700', padding: '1px 4px', borderRadius: '3px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' }}>SA</span>}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Dynamic Content Panel */}
        <div style={{
          flex: '1 1 500px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          {!showAudit && (
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>{tabs.find(t => t.id === activeTab)?.label}</h2>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                {hasChanges && (
                  <>
                    <button onClick={() => setHasChanges(false)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}><Undo2 size={14} /> Discard</button>
                    <button onClick={() => setHasChanges(false)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', backgroundColor: 'var(--semantic-success-text)', border: 'none', color: '#101010', fontSize: '12px', fontWeight: '700', cursor: 'pointer' }}><Save size={14} /> Publish</button>
                  </>
                )}
              </div>
            </div>
          )}
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

export default AdminPoliciesView;
