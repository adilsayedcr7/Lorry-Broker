import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ListChecks, XCircle, AlertCircle, Clock, Edit3, FileText, 
  ShieldAlert, Download, Search, Filter 
} from 'lucide-react';
import { getComplianceRequests } from '../services/complianceService';

const TABS = [
  { id: 'All', label: 'All Documents', icon: ListChecks },
  { id: 'Expired', label: 'Expired', icon: XCircle },
  { id: 'Expiring7', label: 'Expiring < 7 Days', icon: AlertCircle },
  { id: 'Expiring30', label: 'Expiring < 30 Days', icon: Clock },
  { id: 'Override', label: 'Manual Overrides', icon: Edit3 },
];

const getBadgeStyle = (status) => {
  switch (status) {
    case 'Valid': return { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)' };
    case 'Expired': return { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' };
    case 'Expiring < 7 Days': return { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' };
    case 'Expiring < 30 Days': return { bg: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)' };
    case 'Manual Override': return { bg: 'var(--accent-purple-bg)', color: 'var(--accent-purple-text)' }; // Semantic Purple
    default: return { bg: 'var(--bg-color)', color: 'var(--text-muted)' };
  }
};

const DocumentControlView = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);
  const [docItems, setDocItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getComplianceRequests('DOC');
        setDocItems(data.map(d => ({ 
          ...d, 
          hashId: d.id, 
          status: d.docStatus, 
          entityName: d.name,
          entityType: d.role,
          docType: 'Compliance Doc', // Status-based generic
          docNumber: `DOC-ID-${d.id.slice(-4)}`,
          expiryDate: 'Pending Update',
          daysRemaining: 15 // Mock logic for live data display
        })));
      } catch (err) {
        console.error('Failed to fetch doc items:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredData = useMemo(() => {
    return docItems.filter(item => {
      if (activeTab === 'Expired' && item.status !== 'Expired') return false;
      if (activeTab === 'Expiring7' && item.status !== 'Expiring < 7 Days') return false;
      if (activeTab === 'Expiring30' && item.status !== 'Expiring < 30 Days') return false;
      if (activeTab === 'Override' && !item.isOverride) return false;
      
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return item.entityName?.toLowerCase().includes(q) || item.docNumber?.toLowerCase().includes(q);
      }
      return true;
    });
  }, [docItems, activeTab, searchQuery]);

  const kpis = {
    totalExpired: docItems.filter(d => d.status === 'Expired').length,
    exp7: docItems.filter(d => d.status === 'Expiring < 7 Days').length,
    exp30: docItems.filter(d => d.status === 'Expiring < 30 Days').length,
    overrides: docItems.filter(d => d.isOverride).length,
    allValid: docItems.filter(d => d.status === 'Valid').length
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) setSelectedIds(filteredData.map(d => d.hashId));
    else setSelectedIds([]);
  };

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) setSelectedIds(selectedIds.filter(i => i !== id));
    else setSelectedIds([...selectedIds, id]);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header & KPIs */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div style={{ flex: '1 1 auto', minWidth: '200px' }}>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={28} color="var(--primary-blue)" /> Document Control
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Fleet-wide regulatory tracking, Expiry monitoring, and Exception Management.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { label: 'Total Expired', val: kpis.totalExpired, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
            { label: 'Expiring < 7D', val: kpis.exp7, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
            { label: 'Expiring < 30D', val: kpis.exp30, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
            { label: 'Active Overrides', val: kpis.overrides, color: 'var(--accent-purple-text)', bg: 'var(--accent-purple-bg)' },
            { label: '100% Valid Entities', val: kpis.allValid, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
          ].map((k) => (
             <div key={k.label} style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: k.bg, border: `1px solid ${k.bg}`, display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '100px' }}>
                <span style={{ fontSize: '11px', fontWeight: '600', color: k.color, textTransform: 'uppercase' }}>{k.label}</span>
                <span style={{ fontSize: '20px', fontWeight: '700', color: k.color }}>{k.val}</span>
             </div>
          ))}
        </div>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Bulk Actions Bar */}
        {selectedIds.length > 0 && (
           <div style={{ padding: '12px 16px', backgroundColor: 'var(--primary-light)', borderBottom: '1px solid var(--primary-blue)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', animation: 'fadeIn 0.2s' }}>
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>
                 {selectedIds.length} Documents Selected
              </div>
              <div style={{ display: 'flex', gap: '12px' }}>
                 <button style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldAlert size={14}/> Bulk Send Reminder
                 </button>
                 <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Download size={14}/> Export list
                 </button>
              </div>
           </div>
        )}

        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            let count = 0;
            if(tab.id === 'All') count = docItems.length;
            if(tab.id === 'Expired') count = kpis.totalExpired;
            if(tab.id === 'Expiring7') count = kpis.exp7;
            if(tab.id === 'Expiring30') count = kpis.exp30;
            if(tab.id === 'Override') count = kpis.overrides;
            
            return (
              <button
                key={tab.id} onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 16px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: isActive ? '600' : '500',
                  color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)',
                  borderBottom: isActive ? `2px solid var(--primary-blue)` : '2px solid transparent',
                  transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <Icon size={16} color={isActive ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
                {tab.label}
                <span style={{ 
                  padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '700',
                  backgroundColor: isActive ? 'var(--primary-light)' : 'var(--border-light)', color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)'
                }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filters & Search */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ 
            position: 'relative', width: '260px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder="Search Entity or Doc #..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
             <option>All Document Types</option>
             <option>RC Book</option>
             <option>Insurance</option>
             <option>PUC</option>
          </select>

          <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
             <option>Severity: All</option>
             <option>Expired Only</option>
          </select>
          
          <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', cursor: 'pointer' }}>
             <Filter size={14}/> Reset
          </button>
        </div>

        {/* Table Container */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
            <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', position: 'sticky', top: 0, zIndex: 10 }}>
              <tr>
                <th style={{ padding: '16px 20px', width: '40px' }}>
                   <input type="checkbox" checked={selectedIds.length > 0 && selectedIds.length === filteredData.length} onChange={handleSelectAll} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Entity Info</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Document Type & Number</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Expiry Timelines</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Tracking Status</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center' }}>Loading document control data...</td></tr>
              ) : filteredData.map((row) => {
                const badge = getBadgeStyle(row.status);
                return (
                  <tr key={row.hashId} style={{ borderBottom: '1px solid var(--border-light)', backgroundColor: selectedIds.includes(row.hashId) ? 'var(--primary-light)' : 'transparent' }}>
                    <td style={{ padding: '16px 20px' }}>
                       <input type="checkbox" checked={selectedIds.includes(row.hashId)} onChange={() => toggleSelect(row.hashId)} />
                    </td>
                    
                    <td style={{ padding: '16px 12px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }} onClick={() => navigate('/admin/document-control/detail')}>{row.entityName}</span>
                        <span style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: 'var(--bg-color)', borderRadius: '4px', width: 'fit-content' }}>{row.entityType}</span>
                      </div>
                    </td>

                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{row.docType}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{row.docNumber}</span>
                      </div>
                    </td>

                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>Expiry: {row.expiryDate}</span>
                        {row.daysRemaining < 0 ? (
                           <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)', fontWeight: '600' }}>{Math.abs(row.daysRemaining)} Days Expired</span>
                        ) : (
                           <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{row.daysRemaining} Days Left</span>
                        )}
                      </div>
                    </td>

                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                        <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: badge.bg, color: badge.color }}>
                          {row.status}
                        </span>
                        {row.isOverride && <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Valid till {row.overrideExpiry}</span>}
                      </div>
                    </td>

                    <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        <button onClick={() => navigate('/admin/document-control/detail')} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--primary-blue)', backgroundColor: 'transparent', fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>
                          View Cards
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {!loading && filteredData.length === 0 && (
                <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center' }}>No documents in this queue.</td></tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default DocumentControlView;
