import React, { useState, useMemo } from 'react';
import { Search, AlertTriangle, FileWarning, FileCheck, CalendarClock, ShieldAlert, Filter, CalendarX2 } from 'lucide-react';

const TABS = [
  { id: 'Upcoming Expiry', label: 'Upcoming Expiry', icon: CalendarClock, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
  { id: 'Expired', label: 'Expired Documents', icon: CalendarX2, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  { id: 'Manual Overrides', label: 'Manual Overrides', icon: ShieldAlert, color: 'var(--primary-blue)', bg: 'var(--primary-light)' }
];

const mockDocuments = [
  { id: 'DOC-8811', entityName: 'Ramesh Patel', entityType: 'Driver', docType: 'Driving License', expiryDate: '30 Mar 2026', daysLeft: 4, status: 'Upcoming Expiry' },
  { id: 'DOC-8812', entityName: 'Delhivery Hub', entityType: 'Company', docType: 'GST Certificate', expiryDate: '15 Apr 2026', daysLeft: 20, status: 'Upcoming Expiry' },
  { id: 'DOC-8813', entityName: 'MH-12-AB-1234', entityType: 'Vehicle', docType: 'Fitness Certificate', expiryDate: '10 Apr 2026', daysLeft: 15, status: 'Upcoming Expiry' },
  { id: 'DOC-8814', entityName: 'Suresh Kumar', entityType: 'Driver', docType: 'Hazardous Cargo License', expiryDate: '24 Mar 2026', daysLeft: -2, status: 'Expired' },
  { id: 'DOC-8815', entityName: 'Karan Transport', entityType: 'Transporter', docType: 'Trade License', expiryDate: '01 Mar 2026', daysLeft: -25, status: 'Expired' },
  { id: 'DOC-8816', entityName: 'DL-01-XY-5555', entityType: 'Vehicle', docType: 'Insurance Policy', expiryDate: '26 Mar 2026', daysLeft: 0, status: 'Expired' },
];

const mockOverrides = [
  { id: 'OVR-101', entityName: 'Alpha Logistics', docType: 'Trade License', overrideBy: 'Admin - Priya', validUntil: '15 Apr 2026', reason: 'Govt portal down, conditional approval given.', status: 'Active' },
  { id: 'OVR-102', entityName: 'Vijay Nair', docType: 'Driving License', overrideBy: 'System', validUntil: '28 Mar 2026', reason: 'Grace period applied automatically.', status: 'Active' },
];

const DocumentControlView = () => {
  const [activeTab, setActiveTab] = useState('Upcoming Expiry');
  const [expiryFilter, setExpiryFilter] = useState('All'); // 'All', '< 7 Days', '< 30 Days'
  const [searchQuery, setSearchQuery] = useState('');

  const filteredDocs = useMemo(() => {
    return mockDocuments.filter(doc => {
      if (doc.status !== activeTab) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return doc.entityName.toLowerCase().includes(q) || doc.id.toLowerCase().includes(q);
      }
      if (activeTab === 'Upcoming Expiry') {
        if (expiryFilter === '< 7 Days' && doc.daysLeft > 7) return false;
        if (expiryFilter === '< 30 Days' && doc.daysLeft > 30) return false;
      }
      return true;
    });
  }, [activeTab, expiryFilter, searchQuery]);

  const filteredOverrides = useMemo(() => {
    return mockOverrides.filter(ovr => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return ovr.entityName.toLowerCase().includes(q) || ovr.id.toLowerCase().includes(q);
      }
      return true;
    });
  }, [searchQuery]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileWarning size={28} color="var(--semantic-warning-text)" /> Document Control
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Track document validity, identify critical expirations, and manage supervisor overrides.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: 'var(--semantic-error-bg)', border: '1px solid var(--semantic-error-bg)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)', textTransform: 'uppercase' }}>Total Expired</span>
            <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--semantic-error-text)' }}>3</span>
          </div>
          <div style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: 'var(--semantic-warning-bg)', border: '1px solid var(--semantic-warning-bg)', display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-warning-text)', textTransform: 'uppercase' }}>Expiring &lt; 7 Days</span>
            <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--semantic-warning-text)' }}>1</span>
          </div>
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
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 16px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: isActive ? '600' : '500',
                  color: isActive ? tab.color : 'var(--text-muted)',
                  borderBottom: isActive ? `2px solid ${tab.color}` : '2px solid transparent',
                  transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <Icon size={16} color={isActive ? tab.color : 'var(--text-lighter)'} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Filters & Search */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ 
            position: 'relative', width: '300px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px',
            padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder="Search Entity, Document ID..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          {activeTab === 'Upcoming Expiry' && (
            <>
              <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Filter size={14}/> Threshold:
                </span>
                {['All', '< 30 Days', '< 7 Days'].map(filter => (
                  <button 
                    key={filter} onClick={() => setExpiryFilter(filter)}
                    style={{
                      padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: expiryFilter === filter ? '600' : '500',
                      border: expiryFilter === filter ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                      backgroundColor: expiryFilter === filter ? 'var(--primary-light)' : 'var(--card-bg)',
                      color: expiryFilter === filter ? 'var(--primary-blue)' : 'var(--text-muted)',
                      cursor: 'pointer', transition: 'all 0.15s'
                    }}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content Table */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          {(activeTab === 'Upcoming Expiry' || activeTab === 'Expired') ? (
             <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
               <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', position: 'sticky', top: 0 }}>
                 <tr>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Document Info</th>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Entity</th>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Expiration Date</th>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</th>
                   <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action</th>
                 </tr>
               </thead>
               <tbody>
                 {filteredDocs.map(doc => (
                   <tr key={doc.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                     <td style={{ padding: '16px 24px' }}>
                       <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                         <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{doc.docType}</span>
                         <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{doc.id}</span>
                       </div>
                     </td>
                     <td style={{ padding: '16px 24px' }}>
                       <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)', display: 'block' }}>{doc.entityName}</span>
                       <span style={{ fontSize: '12px', color: 'var(--primary-blue)', fontWeight: '500' }}>{doc.entityType}</span>
                     </td>
                     <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>
                       {doc.expiryDate}
                     </td>
                     <td style={{ padding: '16px 24px' }}>
                       <span style={{ 
                         padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '700',
                         backgroundColor: doc.daysLeft < 0 ? 'var(--semantic-error-bg)' : doc.daysLeft <= 7 ? 'var(--semantic-warning-bg)' : 'var(--semantic-success-bg)',
                         color: doc.daysLeft < 0 ? 'var(--semantic-error-text)' : doc.daysLeft <= 7 ? 'var(--semantic-warning-text)' : 'var(--semantic-success-text)',
                         display: 'inline-flex', alignItems: 'center', gap: '4px'
                       }}>
                         {doc.daysLeft < 0 ? <CalendarX2 size={12}/> : <CalendarClock size={12}/>}
                         {doc.daysLeft < 0 ? `Expired ${Math.abs(doc.daysLeft)} days ago` : `Expires in ${doc.daysLeft} days`}
                       </span>
                     </td>
                     <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                       {doc.daysLeft < 0 ? (
                         <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                           <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>
                             Notify
                           </button>
                           <button style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--semantic-error-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer' }}>
                             Override
                           </button>
                         </div>
                       ) : (
                         <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>
                           Remind Upload
                         </button>
                       )}
                     </td>
                   </tr>
                 ))}
                 {filteredDocs.length === 0 && (
                   <tr>
                     <td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                       No documents found matching the filters.
                     </td>
                   </tr>
                 )}
               </tbody>
             </table>
          ) : (
             <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
               <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Override ID</th>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Target</th>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reason</th>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Valid Until</th>
                   <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Authorizer</th>
                 </tr>
               </thead>
               <tbody>
                 {filteredOverrides.map(ovr => (
                   <tr key={ovr.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                     <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{ovr.id}</td>
                     <td style={{ padding: '16px 24px' }}>
                       <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                         <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{ovr.entityName}</span>
                         <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{ovr.docType}</span>
                       </div>
                     </td>
                     <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-main)', maxWidth: '200px' }}>{ovr.reason}</td>
                     <td style={{ padding: '16px 24px', fontSize: '13px', color: '#8b5cf6', fontWeight: '600' }}>{ovr.validUntil}</td>
                     <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-main)' }}>{ovr.overrideBy}</td>
                   </tr>
                 ))}
                 {filteredOverrides.length === 0 && (
                   <tr>
                     <td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                       No active overrides found.
                     </td>
                   </tr>
                 )}
               </tbody>
             </table>
          )}
        </div>

      </div>
    </div>
  );
};

export default DocumentControlView;
