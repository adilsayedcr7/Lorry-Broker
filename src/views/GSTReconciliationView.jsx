import React, { useState, useEffect } from 'react';
import { 
  Download, RefreshCcw, ChevronLeft, Search, Filter,
  CheckCircle, AlertTriangle, XCircle, DollarSign, FileText
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import EditableStatCard from '../components/EditableStatCard';
import { getInvoices } from '../services/invoiceService';

const STAT_OPTIONS_GST = ['Total GST Collected', 'Filed (GSTR-1)', 'Mismatches', 'Not Filed', 'Total ITC', 'Pending Filing'];

const GST_MISMATCHES = [
  { id: 'INV-2026-002', party: 'Ramesh Fleet Services', invoiceGST: '₹16,020', filedGST: '₹15,800', diff: '₹220', status: 'Mismatch' },
  { id: 'INV-2026-004', party: 'SK Transport Corp.', invoiceGST: '₹1,530', filedGST: '—', diff: '₹1,530', status: 'Not Filed' },
  { id: 'INV-2026-007', party: 'Kumar Logistics Pvt. Ltd.', invoiceGST: '₹3,960', filedGST: '₹3,960', diff: '₹0', status: 'Matched' },
  { id: 'INV-2026-010', party: 'Apex Carriers Ltd.', invoiceGST: '₹12,096', filedGST: '₹11,500', diff: '₹596', status: 'Mismatch' },
];

const GSTReconciliationView = () => {
  const navigate = useNavigate();
  const [activeSubTab, setActiveSubTab] = useState('summary');
  const [search, setSearch] = useState('');
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMismatchesOnly, setShowMismatchesOnly] = useState(false);
  
  const [gstStats, setGstStats] = useState([
    { label: 'Total GST Collected', value: '₹0', subtitle: 'This quarter', icon: <DollarSign size={22}/>, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
    { label: 'Filed (GSTR-1)', value: '₹0', subtitle: 'Submitted', icon: <CheckCircle size={22}/>, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
    { label: 'Mismatches', value: '0', subtitle: 'Need review', icon: <AlertTriangle size={22}/>, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
    { label: 'Not Filed', value: '0', subtitle: 'Pending filing', icon: <XCircle size={22}/>, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  ]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);
      const data = await getInvoices();
      setInvoices(data);
      
      const totalTax = data.reduce((sum, inv) => sum + parseFloat(inv.total_tax_amount || 0), 0);
      const matched = data.filter(i => i.reconciliation_status === 'Matched').reduce((sum, inv) => sum + parseFloat(inv.total_tax_amount || 0), 0);
      const mismatches = data.filter(i => i.reconciliation_status === 'Mismatch').length;
      const missing = data.filter(i => i.reconciliation_status === 'Missing').length;

      setGstStats([
        { label: 'Total GST Collected', value: `₹${totalTax.toLocaleString('en-IN')}`, subtitle: 'This quarter', icon: <DollarSign size={22}/>, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
        { label: 'Filed (GSTR-1)', value: `₹${matched.toLocaleString('en-IN')}`, subtitle: 'Submitted', icon: <CheckCircle size={22}/>, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
        { label: 'Mismatches', value: String(mismatches), subtitle: 'Need review', icon: <AlertTriangle size={22}/>, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
        { label: 'Not Filed', value: String(missing), subtitle: 'Pending filing', icon: <XCircle size={22}/>, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
      ]);
    } catch (err) {
      console.error('GST load error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleGstStatChange = (index, newLabel) => {
    // Advanced mock for the other options
    const mockData = {
      'Total ITC': { value: '₹45,200', subtitle: 'Input Tax Credit', icon: <RefreshCcw size={22}/>, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
      'Pending Filing': { value: '₹2,876', subtitle: 'Draft state', icon: <FileText size={22}/>, color: 'var(--text-main)', bg: 'var(--border-medium)' },
    };
    
    if (mockData[newLabel]) {
      const newStats = [...gstStats];
      newStats[index] = { label: newLabel, ...mockData[newLabel] };
      setGstStats(newStats);
    } else {
      loadData(); // Reset to core stats if re-selected
    }
  };

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = inv.id.toLowerCase().includes(search.toLowerCase()) || 
                          (inv.party && inv.party.toLowerCase().includes(search.toLowerCase()));
    const matchesMismatch = showMismatchesOnly ? inv.reconciliation_status !== 'Matched' : true;
    return matchesSearch && matchesMismatch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', height: '100%', minHeight: 0 }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '24px 28px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)' }}>GST Reconciliation</h1>
          <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', marginTop: '4px' }}>Compare platform invoices against GST filings to identify mismatches.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
            backgroundColor: 'var(--card-bg)', color: 'var(--text-main)',
            border: '1px solid var(--border-medium)', borderRadius: '10px',
            fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer'
          }}>
            <Download size={16} /> Export Report
          </button>
          <button 
            onClick={loadData}
            style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
            backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px',
            fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
            border: 'none', cursor: 'pointer'
          }}>
            <RefreshCcw size={16} className={loading ? 'animate-spin' : ''} /> {loading ? 'Syncing...' : 'Run Reconciliation'}
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)' }}>
        {gstStats.map((s, idx) => (
          <EditableStatCard 
            key={idx}
            variant="lucide"
            label={s.label}
            value={s.value}
            subtitle={s.subtitle}
            icon={s.icon}
            color={s.color}
            bg={s.bg}
            options={STAT_OPTIONS_GST}
            onChangeLabel={(newLabel) => handleGstStatChange(idx, newLabel)}
            activeStats={gstStats.map(stat => stat.label)}
          />
        ))}
      </div>

      {/* Reconciliation Table Card */}
      <div style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', minHeight: 0
      }}>
        {/* Sub-tabs per PRD */}
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid var(--border-medium)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-color)', borderRadius: '10px', padding: '3px' }}>
            {[
              { id: 'summary', label: 'Summary Cases' },
              { id: 'gstr1', label: 'GSTR-1 Summary' },
              { id: 'gstr3b', label: 'GSTR-3B Summary' },
              { id: 'hsn', label: 'HSN / SAC Summary' },
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id)}
                style={{
                  padding: '8px 16px', borderRadius: '8px', border: 'none',
                  fontSize: 'var(--body-sm)', fontWeight: '600', cursor: 'pointer',
                  backgroundColor: activeSubTab === tab.id ? 'var(--card-bg)' : 'transparent',
                  color: activeSubTab === tab.id ? 'var(--text-main)' : 'var(--text-lighter)',
                  boxShadow: activeSubTab === tab.id ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={() => setShowMismatchesOnly(!showMismatchesOnly)}
              style={{
              padding: '6px 14px', borderRadius: '8px', fontSize: 'var(--body-sm)', fontWeight: '600',
              backgroundColor: showMismatchesOnly ? 'var(--semantic-warning-text)' : 'var(--semantic-warning-bg)',
              color: showMismatchesOnly ? 'white' : 'var(--semantic-warning-text)',
              border: '1px solid var(--semantic-warning-border)', cursor: 'pointer',
            }}>
              {showMismatchesOnly ? 'Showing Mismatches' : 'Show Mismatches Only'}
            </button>
          </div>
        </div>

        {/* Filters bar */}
        <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '12px', alignItems: 'center' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', padding: '8px 12px', border: '1px solid var(--border-medium)', width: '240px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                placeholder="Search Entity or ID..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ border: 'none', background: 'none', outline: 'none', fontSize: 'var(--body-sm)', color: 'var(--text-main)', width: '100%' }} />
            </div>
            <button style={filterBtnStyle}>Tax Period: Q1 FY26 <ChevronLeft size={12} style={{ transform: 'rotate(-90deg)' }} /></button>
            <button style={filterBtnStyle}>GST Type: All <ChevronLeft size={12} style={{ transform: 'rotate(-90deg)' }} /></button>
            <button style={filterBtnStyle}>Status: All <ChevronLeft size={12} style={{ transform: 'rotate(-90deg)' }} /></button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr 1fr 1fr 1fr 1fr 1fr', padding: '12px 24px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)' }}>
          {['Invoice #', 'Party', 'Taxable Amt', 'CGST', 'SGST', 'IGST', 'Status'].map(h => (
            <span key={h} style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</span>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {loading ? (
             <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>Loading records...</div>
          ) : filteredInvoices.length > 0 ? filteredInvoices.map(row => {
            const status = row.reconciliation_status || 'Pending';
            const isMatch = status === 'Matched';
            const isMismatch = status === 'Mismatch';
            const statusColor = isMatch ? 'var(--semantic-success-text)' : isMismatch ? 'var(--semantic-warning-text)' : 'var(--semantic-error-text)';
            const statusBg = isMatch ? 'var(--semantic-success-bg)' : isMismatch ? 'var(--semantic-warning-bg)' : 'var(--semantic-error-bg)';
            
            return (
              <div key={row.id} className="hoverable-row" style={{
                display: 'grid', gridTemplateColumns: '1.2fr 2fr 1fr 1fr 1fr 1fr 1fr',
                padding: '16px 24px', borderBottom: '1px solid var(--border-light)', alignItems: 'center'
              }}>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--primary-blue)' }}>{row.id}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '500', color: 'var(--text-main)' }}>{row.party || '—'}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>₹{parseFloat(row.taxable_amount || 0).toLocaleString('en-IN')}</span>
                <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>₹{parseFloat(row.cgst_amount || 0).toLocaleString('en-IN')}</span>
                <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>₹{parseFloat(row.sgst_amount || 0).toLocaleString('en-IN')}</span>
                <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>₹{parseFloat(row.igst_amount || 0).toLocaleString('en-IN')}</span>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{
                    fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '6px',
                    backgroundColor: statusBg, color: statusColor, display: 'inline-block'
                  }}>{status}</span>
                  {!isMatch && (
                    <button style={{
                      padding: '5px 12px', borderRadius: '6px', fontSize: '11px', fontWeight: '600',
                      backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
                      color: 'var(--text-main)', cursor: 'pointer'
                    }}>Resolve</button>
                  )}
                </div>
              </div>
            );
          }) : (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No reconciliation records found.</div>
          )}
        </div>
      </div>
    </div>
  );
};

const filterBtnStyle = {
  display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px',
  backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
  borderRadius: '8px', fontSize: 'var(--body-sm)', fontWeight: '500',
  color: 'var(--text-main)', cursor: 'pointer'
};

export default GSTReconciliationView;
