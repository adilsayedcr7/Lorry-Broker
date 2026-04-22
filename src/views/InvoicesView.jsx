import React, { useState, useEffect } from 'react';
import { 
  CheckCircle, Clock, AlertTriangle, XCircle, Download, 
  Plus, FileText, Filter, ChevronDown, ArrowUp, ArrowDown, 
  Eye, RefreshCcw, Printer, Mail, ChevronLeft, ChevronRight, 
  Search, DollarSign
} from 'lucide-react';
import { getInvoices, getBillingSummary } from '../services/invoiceService';
import EditableStatCard from '../components/EditableStatCard';
import DownloadRegenerateTab from '../components/invoices/DownloadRegenerateTab';
import InvoiceDetailPanel from '../components/invoices/InvoiceDetailPanel';

const STAT_OPTIONS_INVOICES = ['Total Invoices', 'Total Value', 'Paid (Amount)', 'Pending (Amount)', 'Overdue', 'Avg Invoice Value', 'Total GST'];

const STATUS_MAP = {
  Paid: { color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)', icon: CheckCircle },
  Pending: { color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)', icon: Clock },
  Overdue: { color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)', icon: AlertTriangle },
  Cancelled: { color: 'var(--text-muted)', bg: 'var(--bg-color)', icon: XCircle },
  Disputed: { color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', icon: AlertTriangle }
};

const TYPE_FILTER = {
  all: 'All Invoices',
  platformFee: 'Platform Fee Invoices',
  insurance: 'Insurance Invoices',
  bulk: 'Download / Regenerate',
};

const InvoicesView = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [page, setPage] = useState(1);
  const [invoices, setInvoices] = useState([]);
  const [billingSummary, setBillingSummary] = useState(null);
  const [displayedStats, setDisplayedStats] = useState([
    'Total Invoices', 'Total Value', 'Pending', 'Overdue'
  ]);
  const [loading, setLoading] = useState(true);
  const [selectedInvoice, setSelectedInvoice] = useState(null);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  
  const perPage = 8;

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [invData, summary] = await Promise.all([getInvoices(), getBillingSummary()]);
      setInvoices(invData);
      setBillingSummary(summary);
    } catch (err) {
      console.error('Failed to fetch invoices:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleStatChange = (index, newLabel) => {
    const newDisplayed = [...displayedStats];
    newDisplayed[index] = newLabel;
    setDisplayedStats(newDisplayed);
  };

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const getFilteredInvoices = () => {
    let data = [...invoices];
    // Tab filter
    if (activeTab === 'platformFee') data = data.filter(i => i.type === 'Platform Fee');
    else if (activeTab === 'insurance') data = data.filter(i => i.type === 'Insurance');
    else if (activeTab === 'bulk') return [];
    
    // Status filter
    if (statusFilter !== 'All') data = data.filter(i => i.status === statusFilter);
    // Search
    if (search) data = data.filter(i =>
      String(i.id).toLowerCase().includes(search.toLowerCase()) ||
      String(i.party || '').toLowerCase().includes(search.toLowerCase()) ||
      String(i.trip_id || '').toLowerCase().includes(search.toLowerCase())
    );
    return data;
  };

  const filtered = getFilteredInvoices();
  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  // Summary stats logic
  const statConfig = {
    'Total Invoices': { value: billingSummary?.totalCount || 0, icon: <FileText size={22} />, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
    'Total Value': { value: `₹${(billingSummary?.totalValue || 0).toLocaleString('en-IN')}`, icon: <DollarSign size={22} />, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
    'Pending': { value: billingSummary?.pendingCount || 0, icon: <Clock size={22} />, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
    'Overdue': { value: billingSummary?.overdueCount || 0, icon: <AlertTriangle size={22} />, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
    'Total GST': { value: `₹${(billingSummary?.totalGst || 0).toLocaleString('en-IN')}`, icon: <RefreshCcw size={22} />, color: '#7c3aed', bg: '#f5f3ff' },
    'Avg Invoice Value': { value: `₹${(billingSummary ? (billingSummary.totalValue / billingSummary.totalCount || 0) : 0).toLocaleString('en-IN')}`, icon: <ArrowUp size={22} />, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
    'Mismatch Count': { value: billingSummary?.mismatchCount || 0, icon: <AlertTriangle size={22} />, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  };

  const invoiceStats = displayedStats.map(label => ({
    label,
    ...statConfig[label]
  }));

  const handleRowClick = (inv) => {
    setSelectedInvoice(inv);
    setIsPanelOpen(true);
  };

  const renderContent = () => {
    if (activeTab === 'bulk') return <DownloadRegenerateTab />;

    // Column logic based on tab
    let columns = [];
    if (activeTab === 'all') {
      columns = [
        { label: 'Invoice #', field: 'id', grid: '1.2fr' },
        { label: 'Date', field: 'date', grid: '1fr' },
        { label: 'Party', field: 'party', grid: '2fr' },
        { label: 'Type', field: 'type', grid: '1.2fr' },
        { label: 'Amount', field: 'amount', grid: '1.2fr' },
        { label: 'GST', field: 'total_tax_amount', grid: '1fr' },
        { label: 'Status', field: 'status', grid: '1fr' },
        { label: 'Actions', field: null, grid: '1fr' },
      ];
    } else if (activeTab === 'platformFee') {
      columns = [
        { label: 'Invoice #', field: 'id', grid: '1.2fr' },
        { label: 'Date', field: 'date', grid: '1fr' },
        { label: 'Transporter', field: 'party', grid: '2fr' },
        { label: 'Trip ID', field: 'trip_id', grid: '1fr' },
        { label: 'Fee Amount', field: 'amount', grid: '1.2fr' },
        { label: 'Comm. Rate', field: 'commission_rate', grid: '1fr' },
        { label: 'Status', field: 'status', grid: '1fr' },
        { label: 'Actions', field: null, grid: '1fr' },
      ];
    } else if (activeTab === 'insurance') {
      columns = [
        { label: 'Invoice #', field: 'id', grid: '1.2fr' },
        { label: 'Date', field: 'date', grid: '1fr' },
        { label: 'Entity', field: 'party', grid: '1.8fr' },
        { label: 'Policy #', field: 'insurance_policy_number', grid: '1.5fr' },
        { label: 'Premium', field: 'amount', grid: '1.2fr' },
        { label: 'Claim', field: 'claim_status', grid: '1fr' },
        { label: 'Status', field: 'status', grid: '1fr' },
        { label: 'Actions', field: null, grid: '1fr' },
      ];
    }

    const gridTemplate = columns.map(c => c.grid).join(' ');

    return (
      <>
        {/* Table Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: gridTemplate,
          padding: '12px 24px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)'
        }}>
          {columns.map(col => (
            <div
              key={col.label}
              onClick={() => col.field && toggleSort(col.field)}
              style={{
                fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)',
                textTransform: 'uppercase', cursor: col.field ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', gap: '4px', userSelect: 'none'
              }}
            >
              {col.label}
              {col.field && sortField === col.field && (
                sortDir === 'asc' ? <ArrowUp size={11} /> : <ArrowDown size={11} />
              )}
            </div>
          ))}
        </div>

        {/* Table Body */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {paged.length > 0 ? paged.map(inv => {
            const sm = STATUS_MAP[inv.status] || { color: 'var(--text-muted)', bg: 'var(--bg-color)', icon: FileText };
            const StatusIcon = sm.icon;
            return (
              <div 
                key={inv.id} 
                className="hoverable-row" 
                onClick={() => handleRowClick(inv)}
                style={{
                  display: 'grid', gridTemplateColumns: gridTemplate,
                  padding: '14px 24px', borderBottom: '1px solid var(--border-light)', alignItems: 'center',
                  cursor: 'pointer'
                }}
              >
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--primary-blue)' }}>{inv.id}</span>
                <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{inv.date}</span>
                
                {/* Variant Column Party/Entity */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{inv.party}</span>
                  {activeTab === 'all' && (
                    <span style={{
                      fontSize: '9px', fontWeight: '800', padding: '2px 6px', textTransform: 'uppercase',
                      borderRadius: '4px', backgroundColor: inv.isCompany ? 'var(--semantic-info-bg)' : 'var(--semantic-success-bg)',
                      color: inv.isCompany ? 'var(--semantic-info-text)' : 'var(--semantic-success-text)',
                    }}>{inv.isCompany ? 'Co' : 'Tr'}</span>
                  )}
                </div>

                {/* Tab specific dynamic columns */}
                {activeTab === 'all' && <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)' }}>{inv.type}</span>}
                {activeTab === 'platformFee' && <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '500' }}>{inv.trip_id || '—'}</span>}
                {activeTab === 'insurance' && <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '500' }}>{inv.insurance_policy_number || '—'}</span>}

                <span style={{ fontSize: 'var(--body-md)', fontWeight: '800', color: 'var(--text-main)' }}>{inv.displayAmount}</span>
                
                {activeTab === 'all' && <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{inv.displayTax}</span>}
                {activeTab === 'platformFee' && <span style={{ fontSize: '12px', color: 'var(--text-main)', fontWeight: '600' }}>{inv.commission_rate}%</span>}
                {activeTab === 'insurance' && (
                  <div style={{
                    fontSize: '10px', fontWeight: '700', padding: '2px 8px', borderRadius: '4px',
                    backgroundColor: inv.claim_raised ? 'var(--semantic-error-bg)' : 'var(--bg-color)',
                    color: inv.claim_raised ? 'var(--semantic-error-text)' : 'var(--text-lighter)',
                    width: 'fit-content', border: inv.claim_raised ? 'none' : '1px solid var(--border-medium)'
                  }}>
                    {inv.claim_raised ? 'CLAIMED' : 'NONE'}
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <StatusIcon size={14} color={sm.color} />
                  <span style={{ fontSize: '11px', fontWeight: '600', color: sm.color }}>{inv.status}</span>
                </div>

                <div className="row-actions" style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                  <button title="View" style={actionBtnStyle}><Eye size={14} /></button>
                  <button title="Download" style={actionBtnStyle}><Download size={14} /></button>
                </div>
              </div>
            );
          }) : (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <FileText size={32} style={{ marginBottom: '12px', opacity: 0.4 }} />
              <p>No invoices found matching your criteria.</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div style={{
            padding: '12px 24px', borderTop: '1px solid var(--border-light)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center'
          }}>
            <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>
              Showing {(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)} of {filtered.length}
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                style={{ ...paginationBtnStyle, opacity: page === 1 ? 0.4 : 1 }}
              ><ChevronLeft size={14} /></button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  style={{
                    ...paginationBtnStyle,
                    backgroundColor: page === i + 1 ? 'var(--primary-blue)' : 'transparent',
                    color: page === i + 1 ? 'white' : 'var(--text-main)',
                    fontWeight: page === i + 1 ? '700' : '500',
                  }}
                >{i + 1}</button>
              ))}
              <button
                onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                style={{ ...paginationBtnStyle, opacity: page === totalPages ? 0.4 : 1 }}
              ><ChevronRight size={14} /></button>
            </div>
          </div>
        )}
      </>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', height: '100%', minHeight: 0 }}>

      <InvoiceDetailPanel 
        isOpen={isPanelOpen} 
        onClose={() => setIsPanelOpen(false)} 
        invoice={selectedInvoice} 
      />

      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '24px 28px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)' }}>Invoices & Tax</h1>
          <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', marginTop: '4px' }}>Manage invoices, download documents, and reconcile GST filings.</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
            backgroundColor: 'var(--card-bg)', color: 'var(--text-main)',
            border: '1px solid var(--border-medium)', borderRadius: '10px',
            fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer'
          }}>
            <Download size={16} /> Export All
          </button>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
            backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px',
            fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
            border: 'none', cursor: 'pointer'
          }}>
            <Plus size={16} /> Generate Invoice
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)' }}>
        {invoiceStats.map((s, idx) => (
          <EditableStatCard 
            key={idx}
            variant="lucide"
            label={s.label}
            value={loading ? '...' : s.value}
            icon={s.icon}
            color={s.color}
            bg={s.bg}
            options={STAT_OPTIONS_INVOICES}
            onChangeLabel={(newLabel) => handleStatChange(idx, newLabel)} 
            activeStats={invoiceStats.map(stat => stat.label)}
          />
        ))}
      </div>

      {/* Table Card */}
      <div style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', minHeight: 0
      }}>
        {/* Tabs + Search */}
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid var(--border-light)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-color)', borderRadius: '10px', padding: '3px' }}>
            {Object.entries(TYPE_FILTER).map(([key, label]) => (
              <button
                key={key}
                onClick={() => { setActiveTab(key); setPage(1); }}
                style={{
                  padding: '8px 16px', borderRadius: '8px', border: 'none',
                  fontSize: 'var(--body-sm)', fontWeight: '600', cursor: 'pointer',
                  backgroundColor: activeTab === key ? 'var(--card-bg)' : 'transparent',
                  color: activeTab === key ? 'var(--text-main)' : 'var(--text-lighter)',
                  boxShadow: activeTab === key ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                }}
              >
                {label}
              </button>
            ))}
          </div>
          {activeTab !== 'bulk' && (
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', padding: '8px 12px', border: '1px solid var(--border-medium)', width: '240px' }}>
                <Search size={14} color="var(--text-lighter)" />
                <input
                  placeholder="Search invoice, trip or party..."
                  value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }}
                  style={{ border: 'none', background: 'none', outline: 'none', fontSize: 'var(--body-sm)', color: 'var(--text-main)', width: '100%' }}
                />
              </div>
              <div style={{ position: 'relative' }}>
                <button
                  onClick={() => setShowStatusFilter(!showStatusFilter)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 14px',
                    backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
                    borderRadius: '8px', fontSize: 'var(--body-sm)', fontWeight: '500',
                    color: 'var(--text-main)', cursor: 'pointer'
                  }}
                >
                  <Filter size={14} /> {statusFilter} <ChevronDown size={12} />
                </button>
                {showStatusFilter && (
                  <div style={{
                    position: 'absolute', top: '100%', right: 0, zIndex: 20, marginTop: '4px', minWidth: '140px',
                    backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
                    borderRadius: '8px', boxShadow: 'var(--shadow-lg)', overflow: 'hidden'
                  }}>
                    {['All', 'Paid', 'Pending', 'Overdue', 'Cancelled'].map(s => (
                      <div
                        key={s}
                        onClick={() => { setStatusFilter(s); setShowStatusFilter(false); setPage(1); }}
                        style={{
                          padding: '10px 14px', fontSize: 'var(--body-sm)', cursor: 'pointer',
                          fontWeight: s === statusFilter ? '600' : '400',
                          color: s === statusFilter ? 'var(--primary-blue)' : 'var(--text-main)',
                          backgroundColor: s === statusFilter ? 'var(--primary-light)' : 'transparent',
                        }}
                        onMouseOver={(e) => { if (s !== statusFilter) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                        onMouseOut={(e) => { if (s !== statusFilter) e.currentTarget.style.backgroundColor = 'transparent'; }}
                      >
                        {s}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {renderContent()}
      </div>
    </div>
  );
};

const actionBtnStyle = {
  padding: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
  borderRadius: '6px', color: 'var(--text-lighter)', cursor: 'pointer', display: 'flex',
  alignItems: 'center', justifyContent: 'center',
};

const paginationBtnStyle = {
  padding: '6px 10px', border: '1px solid var(--border-medium)', borderRadius: '6px',
  backgroundColor: 'transparent', fontSize: '12px', cursor: 'pointer', color: 'var(--text-main)',
  display: 'flex', alignItems: 'center', justifyContent: 'center', minWidth: '32px',
};


export default InvoicesView;
