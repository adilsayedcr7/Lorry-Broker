import React, { useState } from 'react';
import { 
  FileText, Search, Filter, Download, ArrowRight, Wallet, ShieldAlert, FileWarning, Calendar, ChevronDown, CheckCircle2, RefreshCcw, Plus, Calculator, Settings
} from 'lucide-react';

import GenerateReportPanel from '../components/GenerateReportPanel';
import ReportDetailPanel from '../components/ReportDetailPanel';

const mockReports = [
  { id: 'RPT-3091', title: 'Q1 Outstanding Payments', category: 'Revenue', subType: 'Settlement Payouts Report', period: 'Jan 01 - Mar 31', format: 'PDF', size: '2.4 MB', generatedBy: 'admin_sarah', generatedDate: 'Mar 24, 10:30 AM', status: 'Generated', expiry: 'Apr 24 (30d)', recordCount: 4218 },
  { id: 'RPT-3092', title: 'March Delhi Trips Error Log', category: 'Trips', subType: 'Stuck / Delayed Trips Report', period: 'Mar 01 - Mar 24', format: 'Excel', size: '4.1 MB', generatedBy: 'sys_auto', generatedDate: 'Mar 24, 08:00 AM', status: 'Generated', expiry: 'Apr 24 (30d)', recordCount: 84 },
  { id: 'RPT-3093', title: 'System Dispute SLA Audit', category: 'Dispute', subType: 'Dispute Resolution Time Report', period: 'Jan 01 - Mar 24', format: 'CSV', size: '840 KB', generatedBy: 'admin_mike', generatedDate: 'Mar 23, 14:15 PM', status: 'Generating', expiry: 'Apr 23 (30d)', recordCount: 1040 },
  { id: 'RPT-3094', title: 'Fleet A Insurance Ledger', category: 'Insurance Claims', subType: 'Insurance Claims Report', period: 'Feb 01 - Feb 28', format: 'PDF', size: '1.2 MB', generatedBy: 'finance_k', generatedDate: 'Mar 22, 09:10 AM', status: 'Failed', expiry: 'N/A', recordCount: 0 },
  { id: 'RPT-3095', title: 'GSTR-1 Monthly Summary', category: 'GST / Tax', subType: 'GST Summary Report (monthly)', period: 'Feb 01 - Feb 28', format: 'Excel', size: '12 MB', generatedBy: 'sys_auto', generatedDate: 'Mar 05, 01:00 AM', status: 'Generated', expiry: 'Never', recordCount: 45092 }
];

const ReportsView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isGenerateOpen, setIsGenerateOpen] = useState(false);
  const [activeDetailReport, setActiveDetailReport] = useState(null);

  const tabs = [
    { id: 'all', label: 'All Reports', count: 124 },
    { id: 'Trips', label: 'Trips Report', count: 42, icon: <FileText size={14} /> },
    { id: 'Revenue', label: 'Revenue Report', count: 28, icon: <Wallet size={14} /> },
    { id: 'GST / Tax', label: 'GST / Tax Report', count: 12, icon: <Calculator size={14} /> },
    { id: 'Insurance Claims', label: 'Insurance Claims Report', count: 18, icon: <ShieldAlert size={14} /> },
    { id: 'Dispute', label: 'Dispute Report', count: 24, icon: <FileWarning size={14} /> }
  ];

  const getFilteredData = () => {
    let data = mockReports;
    if (activeTab !== 'all') {
      data = data.filter(r => r.category === activeTab);
    }
    if (searchQuery) {
      data = data.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.id.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return data;
  };

  const getStatusNode = (status) => {
    switch (status) {
      case 'Generated': return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}><CheckCircle2 size={12} /> {status}</span>;
      case 'Generating': return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}><RefreshCcw size={12} className="spin-animation" /> {status}</span>;
      case 'Failed': return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}><Settings size={12} /> {status}</span>;
      default: return <span>{status}</span>;
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 'var(--island-gap)', minHeight: 0 }}>
      {/* Dynamic Slide Overs */}
      {isGenerateOpen && <GenerateReportPanel onClose={() => setIsGenerateOpen(false)} />}
      {activeDetailReport && <ReportDetailPanel report={activeDetailReport} onClose={() => setActiveDetailReport(null)} />}
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Reports</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Generate, view and download platform data reports</p>
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reports Generated (Mo)</span>
              <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' }}>1,492 <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--semantic-success-text)' }}>+12%</span></span>
           </div>
           <div style={{ width: '1px', height: '32px', backgroundColor: 'var(--border-medium)' }} />
           <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Last Generated</span>
              <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Mar 24, 10:30 AM</span>
           </div>
          <button 
             onClick={() => setIsGenerateOpen(true)}
             style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px',
                backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)',
                marginLeft: '12px'
            }}>
            <Plus size={16} /> Generate New Report
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        
        {/* Tab Navigation */}
        <div style={{
          display: 'flex', borderBottom: '1px solid var(--border-light)', padding: '0 16px', overflowX: 'auto', WebkitOverflowScrolling: 'touch'
        }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 20px', border: 'none',
                backgroundColor: 'transparent', cursor: 'pointer', fontSize: '14px', fontWeight: '600',
                color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                borderBottom: activeTab === tab.id ? '2px solid var(--primary-blue)' : '2px solid transparent',
                transition: 'all 0.2s', marginBottom: '-1px', flexShrink: 0, whiteSpace: 'nowrap'
              }}
            >
              {tab.icon} {tab.label} <span style={{ fontSize: '11px', fontWeight: '600', backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'var(--bg-color)', color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)', padding: '2px 6px', borderRadius: '12px', marginLeft: '4px' }}>{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Dense Filters Row */}
        <div style={{ display: 'flex', padding: '16px 24px', gap: '12px', alignItems: 'center', backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)', flexWrap: 'wrap' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--card-bg)',
            border: '1px solid var(--border-medium)', borderRadius: '6px', padding: '6px 12px', width: '260px'
          }}>
            <Search size={14} color="var(--text-lighter)" />
            <input 
              type="text"
              placeholder="Search Report Name or ID"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '12px', width: '100%' }}
            />
          </div>
          
          <select style={{ color: 'var(--text-main)', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--card-bg)' }}>
             <option>Report Format (All)</option><option>CSV</option><option>Excel</option><option>PDF</option>
          </select>

          <select style={{ color: 'var(--text-main)', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--card-bg)' }}>
             <option>Status (All)</option><option>Generated</option><option>Generating</option><option>Failed</option>
          </select>

          <button style={{
            display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px',
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '12px'
          }}>
            <Calendar size={14} /> Created: This Month
          </button>
          
          <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', backgroundColor: 'transparent', border: '1px solid transparent', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer' }}>
            <Filter size={14} /> Reset Filters
          </button>
        </div>

        {/* Dynamic Table */}
        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1100px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
              <tr>
                <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Report ID</th>
                <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Title & Category</th>
                <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Data Period</th>
                <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Fmt / Size</th>
                <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Generated Config</th>
                <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                <th style={{ padding: '12px 24px', width: '100px' }}></th>
              </tr>
            </thead>
            <tbody>
              {getFilteredData().map((row, idx) => (
                <tr key={idx} 
                  onClick={() => setActiveDetailReport(row)}
                  style={{ 
                  borderBottom: '1px solid var(--border-light)', 
                  transition: 'background-color 0.15s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={{ padding: '16px 24px', fontSize: '12px', fontWeight: '600', color: 'var(--text-lighter)' }}>{row.id}</td>
                  <td style={{ padding: '16px 24px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{row.title}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                           <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{row.category}</span>
                           <span style={{ fontSize: '8px', color: 'var(--border-medium)' }}>•</span>
                           <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{row.subType}</span>
                        </div>
                     </div>
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '12px', color: 'var(--text-main)' }}>{row.period}</td>
                  <td style={{ padding: '16px 24px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '10px', fontWeight: '700', backgroundColor: 'var(--border-light)', padding: '2px 4px', borderRadius: '4px', color: 'var(--text-muted)' }}>{row.format}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-light)' }}>{row.size}</span>
                     </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-main)' }}>{row.generatedBy}</span>
                        <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{row.generatedDate}</span>
                     </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                     {getStatusNode(row.status)}
                  </td>
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', opacity: 0.7 }}>
                       {row.status === 'Generated' && <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-blue)' }} title="Download"><Download size={16} /></button>}
                       {row.status === 'Failed' && <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--semantic-error-text)' }} title="Regenerate"><RefreshCcw size={16} /></button>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ReportsView;
