import React, { useState, useMemo } from 'react';
import { Search, ShieldAlert, AlertTriangle, Truck, RotateCw, Ban, User, MapPin } from 'lucide-react';

const TABS = ['Trip Cancellation Overrides', 'Vehicle Swap Logs', 'Emergency SOS Cases'];

const mockOverrides = [
  { id: 'OVR-9428', tripId: 'TRP-500002', type: 'Cancellation', status: 'Resolved', initiatedBy: 'Admin - Rajesh', timestamp: '26 Mar 2026, 14:32', reason: 'Consignor request due to missing documents', originalState: 'Active', newState: 'Cancelled' },
  { id: 'OVR-9311', tripId: 'TRP-500099', type: 'Cancellation', status: 'Pending Review', initiatedBy: 'System Auto', timestamp: '25 Mar 2026, 09:12', reason: 'No driver assignment after 48 hours', originalState: 'Unassigned', newState: 'Cancelled' },
  { id: 'OVR-9102', tripId: 'TRP-500115', type: 'Cancellation', status: 'Resolved', initiatedBy: 'Admin - Priya', timestamp: '24 Mar 2026, 11:45', reason: 'Vehicle breakdown, replacement refused', originalState: 'En-route', newState: 'Cancelled' }
];

const mockSwaps = [
  { id: 'SWP-112', tripId: 'TRP-500045', type: 'Vehicle Swap', initiatedBy: 'Transporter - BlueDart', timestamp: '26 Mar 2026, 10:20', originalVehicle: 'MH-12-AB-1234', newVehicle: 'MH-12-CD-9876', reason: 'Tyre puncture before dispatch' },
  { id: 'SWP-098', tripId: 'TRP-500088', type: 'Driver Swap', initiatedBy: 'Admin - Rajesh', timestamp: '25 Mar 2026, 16:45', originalDriver: 'Suresh Kumar', newDriver: 'Ramesh Patel', reason: 'Driver reported sick' },
  { id: 'SWP-074', tripId: 'TRP-500109', type: 'Vehicle Swap', initiatedBy: 'System Auto', timestamp: '23 Mar 2026, 08:30', originalVehicle: 'DL-01-XY-5555', newVehicle: 'DL-01-XY-6666', reason: 'Load weight exceeded original vehicle capacity' }
];

const mockSOS = [
  { id: 'SOS-991', tripId: 'TRP-500021', type: 'Emergency', status: 'Active', severity: 'Critical', reportedBy: 'Driver - Vijay Nair', timestamp: '26 Mar 2026, 18:05', location: 'NH-44, near Nagpur', issue: 'Accident reported on highway' },
  { id: 'SOS-882', tripId: 'TRP-500120', type: 'Security', status: 'Resolved', severity: 'High', reportedBy: 'Company - Tata Motors', timestamp: '25 Mar 2026, 22:30', location: 'Warehouse Gate 4, Pune', issue: 'Suspicious activity near cargo' },
  { id: 'SOS-773', tripId: 'TRP-500095', type: 'Mechanical', status: 'Resolved', severity: 'Medium', reportedBy: 'Driver - Anil Verma', timestamp: '24 Mar 2026, 14:15', location: 'Rest Stop, Jaipur Hwy', issue: 'Engine overheating' }
];

const ExceptionsControlsView = () => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const renderContent = () => {
    if (activeTab === 'Trip Cancellation Overrides') {
      const filtered = mockOverrides.filter(o => o.tripId.includes(searchQuery) || o.id.includes(searchQuery));
      return (
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Event ID</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Timestamp</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Initiated By</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Transition</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reason</th>
              <th style={{ padding: '16px 16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>
                  {row.id} <br/><span style={{ fontSize: '11px', color: 'var(--primary-blue)' }}>{row.tripId}</span>
                </td>
                <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{row.timestamp}</td>
                <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <User size={14} color="var(--text-lighter)"/> {row.initiatedBy}
                  </div>
                </td>
                <td style={{ padding: '16px', fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-muted)', textDecoration: 'line-through' }}>{row.originalState}</span>
                  <span style={{ margin: '0 6px', color: 'var(--text-lighter)' }}>→</span>
                  <span style={{ color: 'var(--semantic-error-text)', fontWeight: '500' }}>{row.newState}</span>
                </td>
                <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-muted)', maxWidth: '200px' }}>{row.reason}</td>
                <td style={{ padding: '16px', textAlign: 'center' }}>
                  <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600', backgroundColor: row.status === 'Resolved' ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)', color: row.status === 'Resolved' ? 'var(--semantic-success-text)' : '#a16207' }}>
                    {row.status}
                  </span>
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
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Event ID</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Timestamp</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Initiated By</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Swap Details</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reason</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>
                  {row.id} <br/><span style={{ fontSize: '11px', color: '#8b5cf6' }}>{row.tripId}</span>
                </td>
                <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{row.timestamp}</td>
                <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <User size={14} color="var(--text-lighter)"/> {row.initiatedBy}
                  </div>
                </td>
                <td style={{ padding: '16px', fontSize: '13px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: 'var(--text-muted)', padding: '2px 6px', backgroundColor: 'var(--bg-color)', borderRadius: '4px' }}>
                      {row.type === 'Vehicle Swap' ? row.originalVehicle : row.originalDriver}
                    </span>
                    <RotateCw size={14} color="var(--text-lighter)"/>
                    <span style={{ color: 'var(--primary-blue)', fontWeight: '600', padding: '2px 6px', backgroundColor: 'var(--primary-light)', borderRadius: '4px' }}>
                      {row.type === 'Vehicle Swap' ? row.newVehicle : row.newDriver}
                    </span>
                  </div>
                </td>
                <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-muted)', maxWidth: '200px' }}>{row.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      );
    }
    
    if (activeTab === 'Emergency SOS Cases') {
      const filtered = mockSOS.filter(s => s.tripId.includes(searchQuery) || s.id.includes(searchQuery));
      return (
        <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
          <thead style={{ backgroundColor: 'var(--semantic-error-bg)', borderBottom: '1px solid var(--semantic-error-bg)' }}>
            <tr>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--semantic-error-text)', textTransform: 'uppercase' }}>Incident ID</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--semantic-error-text)', textTransform: 'uppercase' }}>Reported At</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--semantic-error-text)', textTransform: 'uppercase' }}>Reporter</th>
              <th style={{ padding: '16px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--semantic-error-text)', textTransform: 'uppercase' }}>Location & Issue</th>
              <th style={{ padding: '16px 16px', textAlign: 'center', fontSize: '12px', color: 'var(--semantic-error-text)', textTransform: 'uppercase' }}>Status</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(row => (
              <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>
                  {row.id} <br/><span style={{ fontSize: '11px', color: 'var(--semantic-error-text)' }}>{row.tripId}</span>
                </td>
                <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{row.timestamp}</td>
                <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <User size={14} color="var(--text-lighter)"/> {row.reportedBy}
                  </div>
                </td>
                <td style={{ padding: '16px', fontSize: '13px', maxWidth: '250px' }}>
                  <p style={{ margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500', color: 'var(--text-main)' }}><MapPin size={12}/> {row.location}</p>
                  <p style={{ margin: 0, color: 'var(--text-muted)' }}>{row.issue}</p>
                </td>
                <td style={{ padding: '16px', textAlign: 'center' }}>
                  <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600', backgroundColor: row.status === 'Active' ? 'var(--semantic-error-bg)' : 'var(--semantic-success-bg)', color: row.status === 'Active' ? 'var(--semantic-error-text)' : 'var(--semantic-success-text)', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    {row.status === 'Active' && <AlertTriangle size={12}/>} {row.status}
                  </span>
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
          overflowX: 'auto', flexShrink: 0, gap: '8px'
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
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)' }}>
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
