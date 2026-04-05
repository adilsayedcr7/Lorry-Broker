import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Search, ShieldAlert, AlertTriangle, Truck, RotateCw, Ban, User, MapPin, MoreVertical, PhoneCall, CheckCircle, ExternalLink, ArrowRight, CornerRightUp, IndianRupee, Package } from 'lucide-react';

const TABS = ['Trip Cancellation Overrides', 'Vehicle Swap Logs', 'Emergency SOS Cases'];

const mockOverrides = [
  { 
    id: 'OVR-9428', tripId: 'TRP-500002', type: 'Cancellation', status: 'Resolved', initiatedBy: 'Admin - Rajesh', timestamp: '26 Mar 2026, 14:32', 
    reasonCategory: 'Consignor Request', reasonDetail: 'Consignor request due to missing documents', originalState: 'Active', newState: 'Cancelled',
    policyApplied: 'Standard Cancellation (Pre-Pickup)', refundAmount: 7500, refundStatus: 'Completed', adminOverride: false, overrideReason: '', overrideAuthorisedBy: '', dryRunChargeApplied: false, dryRunChargeAmount: 0
  },
  { 
    id: 'OVR-9311', tripId: 'TRP-500099', type: 'Cancellation', status: 'Pending Review', initiatedBy: 'System Auto', timestamp: '25 Mar 2026, 09:12', 
    reasonCategory: 'No Driver Assigned', reasonDetail: 'No driver assignment after 48 hours', originalState: 'Unassigned', newState: 'Cancelled',
    policyApplied: 'Auto-Timeout Protocol', refundAmount: 0, refundStatus: 'Not Applicable', adminOverride: false, overrideReason: '', overrideAuthorisedBy: '', dryRunChargeApplied: false, dryRunChargeAmount: 0
  },
  { 
    id: 'OVR-9102', tripId: 'TRP-500115', type: 'Cancellation', status: 'Resolved', initiatedBy: 'Admin - Priya', timestamp: '24 Mar 2026, 11:45', 
    reasonCategory: 'Vehicle Breakdown', reasonDetail: 'Vehicle breakdown, replacement refused', originalState: 'En-route', newState: 'Cancelled',
    policyApplied: 'Transit Failure', refundAmount: 42000, refundStatus: 'Initiated', adminOverride: true, overrideReason: 'Full refund to retain VIP client', overrideAuthorisedBy: 'SuperAdmin - Anil', dryRunChargeApplied: true, dryRunChargeAmount: 2500
  }
];

const mockSwaps = [
  { 
    id: 'SWP-112', tripId: 'TRP-500045', type: 'Vehicle Swap', initiatedBy: 'Transporter - BlueDart', timestamp: '26 Mar 2026, 10:20', 
    originalVehicle: 'MH-12-AB-1234', newVehicle: 'MH-12-CD-9876', originalDriver: 'Suresh Kumar', newDriver: 'Suresh Kumar', 
    reason: 'Tyre puncture before dispatch', authorisedBy: 'Admin - Priya', statusAtSwap: 'At Loading', gpsLocation: '18.5204° N, 73.8567° E (Pune)', etaImpact: +0
  },
  { 
    id: 'SWP-098', tripId: 'TRP-500088', type: 'Driver Swap', initiatedBy: 'Admin - Rajesh', timestamp: '25 Mar 2026, 16:45', 
    originalVehicle: 'KA-01-EF-4444', newVehicle: 'KA-01-EF-4444', originalDriver: 'Rajiv Menon', newDriver: 'Ramesh Patel', 
    reason: 'Driver reported sick', authorisedBy: 'Admin - Rajesh', statusAtSwap: 'In Transit', gpsLocation: '12.9716° N, 77.5946° E (Bangalore)', etaImpact: +4.5
  },
  { 
    id: 'SWP-074', tripId: 'TRP-500109', type: 'Vehicle Swap', initiatedBy: 'System Auto', timestamp: '23 Mar 2026, 08:30', 
    originalVehicle: 'DL-01-XY-5555', newVehicle: 'DL-01-XY-6666', originalDriver: 'Amit Singh', newDriver: 'Amit Singh', 
    reason: 'Load weight exceeded original vehicle capacity at weighbridge', authorisedBy: 'System Auto', statusAtSwap: 'At Loading', gpsLocation: '28.7041° N, 77.1025° E (Delhi)', etaImpact: +2
  }
];

const mockSOS = [
  { 
    id: 'SOS-991', tripId: 'TRP-500021', type: 'Emergency', status: 'Active', severity: 'Critical', reportedBy: 'Driver', timestamp: '26 Mar 2026, 18:05', 
    location: 'NH-44, near Nagpur', issue: 'Accident reported on highway', driverName: 'Vijay Nair', driverMobile: '+91 98765 43210', vehicleNumber: 'KA-01-XY-1234', 
    responseTimeMins: 12, assignedResponder: 'Admin - Rajesh', resolutionNotes: '', resolvedBy: '', resolvedAt: '', isEscalated: true, escalationReason: 'Medical response required', slaBreach: false 
  },
  { 
    id: 'SOS-882', tripId: 'TRP-500120', type: 'Security', status: 'Resolved', severity: 'High', reportedBy: 'Company', timestamp: '25 Mar 2026, 22:30', 
    location: 'Warehouse Gate 4, Pune', issue: 'Suspicious activity near cargo', driverName: 'Sanjay Dutt', driverMobile: '+91 91234 56789', vehicleNumber: 'MH-14-CZ-7777', 
    responseTimeMins: 4, assignedResponder: 'Admin - Priya', resolutionNotes: 'Local authorities notified, cargo secured.', resolvedBy: 'Admin - Priya', resolvedAt: '25 Mar 2026, 23:15', isEscalated: false, escalationReason: '', slaBreach: false 
  },
  { 
    id: 'SOS-773', tripId: 'TRP-500095', type: 'Mechanical', status: 'Resolved', severity: 'Medium', reportedBy: 'Driver', timestamp: '24 Mar 2026, 14:15', 
    location: 'Rest Stop, Jaipur Hwy', issue: 'Engine overheating', driverName: 'Anil Verma', driverMobile: '+91 99887 76655', vehicleNumber: 'RJ-14-GB-1122', 
    responseTimeMins: 25, assignedResponder: 'Admin - Suresh', resolutionNotes: 'Mechanic arranged. Vehicle swap initiated.', resolvedBy: 'Admin - Suresh', resolvedAt: '24 Mar 2026, 16:00', isEscalated: false, escalationReason: '', slaBreach: true 
  }
];

// Helper component for action dropdowns
const ActionDropdown = ({ actions }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div style={{ position: 'relative' }} ref={ref}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{ padding: '8px', border: 'none', background: 'transparent', cursor: 'pointer', borderRadius: '50%', color: 'var(--text-muted)' }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
      >
        <MoreVertical size={16} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', right: 0, top: '100%', minWidth: '160px', backgroundColor: 'var(--card-bg)',
          borderRadius: '8px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-medium)',
          zIndex: 50, padding: '4px', display: 'flex', flexDirection: 'column', gap: '2px'
        }}>
          {actions.map((act, i) => (
            <button key={i} onClick={() => { setIsOpen(false); if(act.onClick) act.onClick(); }} style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 12px', width: '100%', 
              textAlign: 'left', border: 'none', background: 'transparent', cursor: 'pointer',
              fontSize: '13px', fontWeight: '500', color: act.danger ? 'var(--semantic-error-text)' : 'var(--text-main)', borderRadius: '6px'
            }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
              {act.icon} {act.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const ExceptionsControlsView = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const renderContent = () => {
    if (activeTab === 'Trip Cancellation Overrides') {
      const filtered = mockOverrides.filter(o => o.tripId.includes(searchQuery) || o.id.includes(searchQuery));
      return (
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1100px' }}>
          <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Event & Trip</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Reason & Category</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Financial Impact</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status & Override</th>
              <th style={{ padding: '16px', textAlign: 'right', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>{row.id}</span>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>{row.tripId}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><User size={10}/> {row.initiatedBy}</span>
                  </div>
                </td>
                <td style={{ padding: '16px', maxWidth: '240px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{row.reasonCategory}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.4' }}>{row.reasonDetail}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                       <span style={{ fontSize: '11px', color: 'var(--text-muted)', textDecoration: 'line-through' }}>{row.originalState}</span>
                       <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>→</span>
                       <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)', fontWeight: '600' }}>{row.newState}</span>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '16px' }}>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-main)' }}>{row.policyApplied}</span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: row.refundAmount > 0 ? 'var(--primary-blue)' : 'var(--text-muted)' }}>Refund: ₹{new Intl.NumberFormat('en-IN').format(row.refundAmount)}</span>
                      {row.dryRunChargeApplied && <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>Dry Run: ₹{new Intl.NumberFormat('en-IN').format(row.dryRunChargeAmount)}</span>}
                   </div>
                </td>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'flex-start' }}>
                    <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600', backgroundColor: row.status === 'Resolved' ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)', color: row.status === 'Resolved' ? 'var(--semantic-success-text)' : '#a16207' }}>
                      {row.status}
                    </span>
                    {row.adminOverride && (
                      <div title={row.overrideReason} style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '600', color: '#b91c1c', backgroundColor: '#fef2f2', padding: '2px 6px', borderRadius: '4px', border: '1px solid #fecaca' }}>
                        <ShieldAlert size={12}/> Admin Override ({row.overrideAuthorisedBy})
                      </div>
                    )}
                  </div>
                </td>
                <td style={{ padding: '16px', textAlign: 'right' }}>
                   <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                     <ActionDropdown actions={[
                       { label: 'Process Refund', icon: <IndianRupee size={14} /> },
                       { label: 'Override Refund', icon: < ShieldAlert size={14} />, danger: true }
                     ]} />
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    
    if (activeTab === 'Vehicle Swap Logs') {
      const filtered = mockSwaps.filter(s => s.tripId.includes(searchQuery) || s.id.includes(searchQuery));
      return (
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1100px' }}>
          <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Log ID & Context</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Swap Trace (Original → Replacement)</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Operational Impact</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Reason & Authority</th>
              <th style={{ padding: '16px', textAlign: 'right', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>{row.id}</span>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: '#8b5cf6', cursor: 'pointer' }}>{row.tripId}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{row.timestamp}</span>
                  </div>
                </td>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-light)', minWidth: '120px' }}>
                       <span style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '700', display: 'block', marginBottom: '2px' }}>Original</span>
                       <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600', display: 'block' }}>{row.originalVehicle}</span>
                       <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block' }}>{row.originalDriver}</span>
                    </div>
                    <ArrowRight size={16} color="var(--primary-blue)" />
                    <div style={{ padding: '8px', backgroundColor: 'var(--primary-light)', borderRadius: '8px', border: '1px solid rgba(62, 99, 221, 0.2)', minWidth: '120px' }}>
                       <span style={{ fontSize: '10px', color: 'var(--primary-blue)', textTransform: 'uppercase', fontWeight: '700', display: 'block', marginBottom: '2px' }}>Replacement</span>
                       <span style={{ fontSize: '13px', color: 'var(--primary-blue)', fontWeight: '700', display: 'block' }}>{row.newVehicle}</span>
                       <span style={{ fontSize: '12px', color: 'var(--text-main)', display: 'block' }}>{row.newDriver}</span>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '16px' }}>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '4px' }}><Package size={12}/> {row.statusAtSwap}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12}/> Location Fixed</span>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: row.etaImpact > 0 ? 'var(--semantic-error-text)' : 'var(--semantic-success-text)' }}>ETA Impact: +{row.etaImpact} hrs</span>
                   </div>
                </td>
                <td style={{ padding: '16px', maxWidth: '200px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.4' }}>{row.reason}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Auth by: {row.authorisedBy}</span>
                  </div>
                </td>
                <td style={{ padding: '16px', textAlign: 'right' }}>
                   <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                     <ActionDropdown actions={[
                       { label: 'View Trip', icon: < ExternalLink size={14} /> }
                     ]} />
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    
    if (activeTab === 'Emergency SOS Cases') {
      const filtered = mockSOS.filter(s => s.tripId.includes(searchQuery) || s.id.includes(searchQuery));
      return (
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
          <thead style={{ backgroundColor: '#fef2f2', borderBottom: '1px solid #fecaca' }}>
            <tr>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: '#991b1b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Incident & Scope</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: '#991b1b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Driver & Location</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: '#991b1b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status & SLA</th>
              <th style={{ padding: '16px', textAlign: 'left', fontSize: '11px', color: '#991b1b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resolution Details</th>
              <th style={{ padding: '16px', textAlign: 'right', fontSize: '11px', color: '#991b1b', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--semantic-error-text)' }}>{row.id}</span>
                    <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>{row.tripId}</span>
                    <div style={{ display: 'flex', gap: '4px', marginTop: '4px' }}>
                      <span style={{ padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: '700', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)' }}>{row.type}</span>
                      {row.isEscalated && <span style={{ padding: '2px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: '700', backgroundColor: '#fef2f2', color: '#b91c1c', border: '1px solid #fca5a5' }}>Escalated</span>}
                    </div>
                  </div>
                </td>
                <td style={{ padding: '16px' }}>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}><User size={13}/> {row.driverName}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '2px' }}><PhoneCall size={11} /> {row.driverMobile}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '2px', marginTop: '4px' }}><MapPin size={11}/> {row.location}</span>
                   </div>
                </td>
                <td style={{ padding: '16px' }}>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                      <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '700', backgroundColor: row.status === 'Active' ? 'var(--semantic-error-bg)' : 'var(--semantic-success-bg)', color: row.status === 'Active' ? 'var(--semantic-error-text)' : 'var(--semantic-success-text)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        {row.status === 'Active' && <AlertTriangle size={12}/>} {row.status}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Logged: {row.timestamp}</span>
                      <span style={{ fontSize: '11px', fontWeight: '600', color: row.slaBreach ? 'var(--semantic-error-text)' : 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        Response SLA: {row.responseTimeMins} mins {row.slaBreach && <AlertTriangle size={10} />}
                      </span>
                   </div>
                </td>
                <td style={{ padding: '16px', maxWidth: '250px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>{row.issue}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: row.resolutionNotes ? 'normal' : 'italic' }}>{row.resolutionNotes || 'No resolution notes yet...'}</span>
                    {row.resolvedBy && <span style={{ fontSize: '11px', color: 'var(--semantic-success-text)', marginTop: '4px', fontWeight: '600' }}>Resolved by {row.resolvedBy} at {row.resolvedAt}</span>}
                  </div>
                </td>
                <td style={{ padding: '16px', textAlign: 'right' }}>
                   <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                     <ActionDropdown actions={[
                       { label: 'Mark Resolved', icon: < CheckCircle size={14} /> },
                       { label: 'Contact Driver', icon: < PhoneCall size={14} /> },
                       { label: 'View Trip', icon: < ExternalLink size={14} /> },
                       { label: 'Escalate Case', icon: < CornerRightUp size={14} />, danger: true },
                       { label: 'Initiate Vehicle Swap', icon: < RotateCw size={14} /> }
                     ]} />
                   </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    
    return null;
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0,
        position: 'relative', overflow: 'hidden'
      }}>
        {/* Subtle red accent bar */}
        <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', backgroundColor: 'var(--semantic-error-text)' }} />
        
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldAlert size={28} color="var(--semantic-error-text)" /> Exceptions & Controls
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Audit log for severe operational interventions, automated safety overrides, and emergency cases.
          </p>
        </div>
        
        <div style={{ 
          display: 'flex', alignItems: 'center', backgroundColor: 'var(--semantic-error-bg)', border: '1px solid var(--semantic-error-bg)', 
          padding: '8px 16px', borderRadius: '8px', color: 'var(--semantic-error-text)', gap: '8px', fontWeight: '600', fontSize: '13px' 
        }}>
          <AlertTriangle size={16} /> 1 Active SOS Requires Response
        </div>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Tabs */}
        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0, gap: '8px', scrollbarWidth: 'none'
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab;
            const isSOS = tab.includes('SOS');
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '16px 12px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: isActive ? '600' : '500',
                  color: isActive ? (isSOS ? 'var(--semantic-error-text)' : 'var(--primary-blue)') : 'var(--text-muted)',
                  borderBottom: isActive ? `2px solid ${isSOS ? 'var(--semantic-error-text)' : 'var(--primary-blue)'}` : '2px solid transparent',
                  transition: 'all 0.2s', whiteSpace: 'nowrap'
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', flexShrink: 0 }}>
          <div style={{ 
            position: 'relative', width: '320px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px',
            padding: '8px 12px', transition: 'all 0.2s'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text"
              placeholder={`Search ${activeTab.toLowerCase()}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                border: 'none', background: 'transparent', outline: 'none', width: '100%', 
                marginLeft: '8px', fontSize: '13px', color: 'var(--text-main)'
              }}
            />
          </div>
        </div>

        {/* Audit Tables Container */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {renderContent()}
        </div>

      </div>
    </div>
  );
};

export default ExceptionsControlsView;
