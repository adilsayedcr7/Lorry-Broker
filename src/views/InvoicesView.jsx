import React, { useState } from 'react';
import {
  FileText, Download, RefreshCcw, Search, Filter, ChevronDown,
  Plus, Eye, Calendar, DollarSign, CheckCircle, XCircle, Clock,
  AlertTriangle, Building, Truck, Shield, ArrowUpDown, ArrowUp, ArrowDown,
  ChevronLeft, ChevronRight, MoreVertical, Printer, Mail
} from 'lucide-react';
import EditableStatCard from '../components/EditableStatCard';

const STAT_OPTIONS_INVOICES = ['Total Invoices', 'Paid', 'Pending', 'Overdue', 'Avg Invoice Value', 'Total Value'];
const STAT_OPTIONS_GST = ['Total GST Collected', 'Filed (GSTR-1)', 'Mismatches', 'Not Filed', 'Total ITC', 'Pending Filing'];

// --- Mock Invoice Data ---
const ALL_INVOICES = [
  { id: 'INV-2026-001', date: 'Mar 25, 2026', dueDate: 'Apr 25, 2026', party: 'Kumar Logistics Pvt. Ltd.', partyType: 'Company', type: 'Trip Invoice', amount: '₹1,25,400', gst: '₹22,572', total: '₹1,47,972', status: 'Paid', paidDate: 'Mar 28, 2026' },
  { id: 'INV-2026-002', date: 'Mar 24, 2026', dueDate: 'Apr 24, 2026', party: 'Ramesh Fleet Services', partyType: 'Transporter', type: 'Trip Invoice', amount: '₹89,000', gst: '₹16,020', total: '₹1,05,020', status: 'Pending', paidDate: null },
  { id: 'INV-2026-003', date: 'Mar 22, 2026', dueDate: 'Apr 22, 2026', party: 'ABC Logistics Pvt. Ltd.', partyType: 'Company', type: 'Platform Fee', amount: '₹15,000', gst: '₹2,700', total: '₹17,700', status: 'Paid', paidDate: 'Mar 23, 2026' },
  { id: 'INV-2026-004', date: 'Mar 20, 2026', dueDate: 'Apr 20, 2026', party: 'SK Transport Corp.', partyType: 'Transporter', type: 'Insurance', amount: '₹8,500', gst: '₹1,530', total: '₹10,030', status: 'Overdue', paidDate: null },
  { id: 'INV-2026-005', date: 'Mar 18, 2026', dueDate: 'Apr 18, 2026', party: 'Priya Shipping Co.', partyType: 'Company', type: 'Trip Invoice', amount: '₹2,34,800', gst: '₹42,264', total: '₹2,77,064', status: 'Paid', paidDate: 'Mar 20, 2026' },
  { id: 'INV-2026-006', date: 'Mar 15, 2026', dueDate: 'Apr 15, 2026', party: 'Vijay Transport Services', partyType: 'Transporter', type: 'Platform Fee', amount: '₹12,000', gst: '₹2,160', total: '₹14,160', status: 'Paid', paidDate: 'Mar 16, 2026' },
  { id: 'INV-2026-007', date: 'Mar 12, 2026', dueDate: 'Apr 12, 2026', party: 'Kumar Logistics Pvt. Ltd.', partyType: 'Company', type: 'Insurance', amount: '₹22,000', gst: '₹3,960', total: '₹25,960', status: 'Pending', paidDate: null },
  { id: 'INV-2026-008', date: 'Mar 10, 2026', dueDate: 'Apr 10, 2026', party: 'Meena Freight Lines', partyType: 'Transporter', type: 'Trip Invoice', amount: '₹1,56,300', gst: '₹28,134', total: '₹1,84,434', status: 'Cancelled', paidDate: null },
  { id: 'INV-2026-009', date: 'Mar 08, 2026', dueDate: 'Apr 08, 2026', party: 'ABC Logistics Pvt. Ltd.', partyType: 'Company', type: 'Platform Fee', amount: '₹15,000', gst: '₹2,700', total: '₹17,700', status: 'Paid', paidDate: 'Mar 09, 2026' },
  { id: 'INV-2026-010', date: 'Mar 05, 2026', dueDate: 'Apr 05, 2026', party: 'Apex Carriers Ltd.', partyType: 'Transporter', type: 'Trip Invoice', amount: '₹67,200', gst: '₹12,096', total: '₹79,296', status: 'Overdue', paidDate: null },
];

const STATUS_MAP = {
  Paid: { color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)', icon: CheckCircle },
  Pending: { color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)', icon: Clock },
  Overdue: { color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)', icon: AlertTriangle },
  Cancelled: { color: 'var(--text-muted)', bg: 'var(--bg-color)', icon: XCircle },
};

const TYPE_FILTER = {
  all: 'All Invoices',
  platformFee: 'Platform Fee Invoices',
  insurance: 'Insurance Invoices',
  gst: 'GST Reconciliation',
};

const InvoicesView = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [showStatusFilter, setShowStatusFilter] = useState(false);
  const [page, setPage] = useState(1);
  const perPage = 8;

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const getFilteredInvoices = () => {
    let data = [...ALL_INVOICES];
    // Tab filter
    if (activeTab === 'platformFee') data = data.filter(i => i.type === 'Platform Fee');
    else if (activeTab === 'insurance') data = data.filter(i => i.type === 'Insurance');
    // Status filter
    if (statusFilter !== 'All') data = data.filter(i => i.status === statusFilter);
    // Search
    if (search) data = data.filter(i =>
      i.id.toLowerCase().includes(search.toLowerCase()) ||
      i.party.toLowerCase().includes(search.toLowerCase())
    );
    return data;
  };

  const filtered = getFilteredInvoices();
  const totalPages = Math.ceil(filtered.length / perPage);
  const paged = filtered.slice((page - 1) * perPage, page * perPage);

  // Summary stats
  const totalInvoiced = ALL_INVOICES.length;
  const totalPaid = ALL_INVOICES.filter(i => i.status === 'Paid').length;
  const totalPending = ALL_INVOICES.filter(i => i.status === 'Pending').length;
  const totalOverdue = ALL_INVOICES.filter(i => i.status === 'Overdue').length;

  const [invoiceStats, setInvoiceStats] = useState([
    { label: 'Total Invoices', value: totalInvoiced, icon: <FileText size={22} />, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
    { label: 'Paid', value: totalPaid, icon: <CheckCircle size={22} />, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
    { label: 'Pending', value: totalPending, icon: <Clock size={22} />, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
    { label: 'Overdue', value: totalOverdue, icon: <AlertTriangle size={22} />, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  ]);

  const handleInvoiceStatChange = (index, newLabel) => {
    const newStats = [...invoiceStats];
    const mockData = {
      'Total Invoices': { value: totalInvoiced, icon: <FileText size={22}/>, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
      'Paid': { value: totalPaid, icon: <CheckCircle size={22}/>, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
      'Pending': { value: totalPending, icon: <Clock size={22}/>, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
      'Overdue': { value: totalOverdue, icon: <AlertTriangle size={22}/>, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
      'Avg Invoice Value': { value: '₹1.2L', icon: <DollarSign size={22}/>, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
      'Total Value': { value: '₹9.4L', icon: <FileText size={22}/>, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
    };
    newStats[index] = { label: newLabel, ...mockData[newLabel] };
    setInvoiceStats(newStats);
  };

  if (activeTab === 'gst') return <GSTReconciliationTab onBack={() => setActiveTab('all')} />;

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

      {/* Summary Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)' }}>
        {invoiceStats.map((s, idx) => (
          <EditableStatCard 
            key={idx}
            variant="lucide"
            label={s.label}
            value={s.value}
            icon={s.icon}
            color={s.color}
            bg={s.bg}
            options={STAT_OPTIONS_INVOICES}
            onChangeLabel={(newLabel) => handleInvoiceStatChange(idx, newLabel)}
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
          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', padding: '8px 12px', border: '1px solid var(--border-medium)', width: '240px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input
                placeholder="Search invoice or party..."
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
        </div>

        {/* Table Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1.4fr 1fr 2fr 1.2fr 1fr 1fr 1fr 1.2fr',
          padding: '12px 24px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)'
        }}>
          {[
            { label: 'Invoice #', field: 'id' },
            { label: 'Date', field: 'date' },
            { label: 'Party', field: 'party' },
            { label: 'Type', field: 'type' },
            { label: 'Amount', field: 'amount' },
            { label: 'GST', field: 'gst' },
            { label: 'Status', field: 'status' },
            { label: 'Actions', field: null },
          ].map(col => (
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
            const sm = STATUS_MAP[inv.status];
            const StatusIcon = sm.icon;
            return (
              <div key={inv.id} className="hoverable-row" style={{
                display: 'grid', gridTemplateColumns: '1.4fr 1fr 2fr 1.2fr 1fr 1fr 1fr 1.2fr',
                padding: '14px 24px', borderBottom: '1px solid var(--border-light)', alignItems: 'center'
              }}>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>{inv.id}</span>
                <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{inv.date}</span>
                <div>
                  <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{inv.party}</span>
                  <span style={{
                    fontSize: '10px', fontWeight: '600', marginLeft: '6px', padding: '2px 6px',
                    borderRadius: '4px', backgroundColor: inv.partyType === 'Company' ? 'var(--semantic-info-bg)' : 'var(--semantic-success-bg)',
                    color: inv.partyType === 'Company' ? 'var(--semantic-info-text)' : 'var(--semantic-success-text)',
                  }}>{inv.partyType}</span>
                </div>
                <span style={{
                  fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '6px',
                  backgroundColor: inv.type === 'Platform Fee' ? 'rgba(139,92,246,0.12)' : inv.type === 'Insurance' ? 'var(--semantic-warning-bg)' : 'var(--bg-color)',
                  color: inv.type === 'Platform Fee' ? '#8b5cf6' : inv.type === 'Insurance' ? 'var(--semantic-warning-text)' : 'var(--text-main)',
                  display: 'inline-block', width: 'fit-content'
                }}>{inv.type}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{inv.total}</span>
                <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{inv.gst}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <StatusIcon size={14} color={sm.color} />
                  <span style={{ fontSize: '11px', fontWeight: '600', color: sm.color }}>{inv.status}</span>
                </div>
                <div className="row-actions" style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                  <button title="View" style={actionBtnStyle}><Eye size={14} /></button>
                  <button title="Download PDF" style={actionBtnStyle}><Download size={14} /></button>
                  <button title="Regenerate" style={actionBtnStyle}><RefreshCcw size={14} /></button>
                  <button title="Print" style={actionBtnStyle}><Printer size={14} /></button>
                  <button title="Email" style={actionBtnStyle}><Mail size={14} /></button>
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

// --- GST Reconciliation Tab ---
const GST_MISMATCHES = [
  { id: 'INV-2026-002', party: 'Ramesh Fleet Services', invoiceGST: '₹16,020', filedGST: '₹15,800', diff: '₹220', status: 'Mismatch' },
  { id: 'INV-2026-004', party: 'SK Transport Corp.', invoiceGST: '₹1,530', filedGST: '—', diff: '₹1,530', status: 'Not Filed' },
  { id: 'INV-2026-007', party: 'Kumar Logistics Pvt. Ltd.', invoiceGST: '₹3,960', filedGST: '₹3,960', diff: '₹0', status: 'Matched' },
  { id: 'INV-2026-010', party: 'Apex Carriers Ltd.', invoiceGST: '₹12,096', filedGST: '₹11,500', diff: '₹596', status: 'Mismatch' },
];

const GSTReconciliationTab = ({ onBack }) => {
  const [gstStats, setGstStats] = useState([
    { label: 'Total GST Collected', value: '₹1,33,936', subtitle: 'This quarter', icon: <DollarSign size={22}/>, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
    { label: 'Filed (GSTR-1)', value: '₹1,31,060', subtitle: 'Submitted', icon: <CheckCircle size={22}/>, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
    { label: 'Mismatches', value: '2', subtitle: 'Need review', icon: <AlertTriangle size={22}/>, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
    { label: 'Not Filed', value: '1', subtitle: 'Pending filing', icon: <XCircle size={22}/>, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  ]);

  const handleGstStatChange = (index, newLabel) => {
    const newStats = [...gstStats];
    const mockData = {
      'Total GST Collected': { value: '₹1,33,936', subtitle: 'This quarter', icon: <DollarSign size={22}/>, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
      'Filed (GSTR-1)': { value: '₹1,31,060', subtitle: 'Submitted', icon: <CheckCircle size={22}/>, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
      'Mismatches': { value: '2', subtitle: 'Need review', icon: <AlertTriangle size={22}/>, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
      'Not Filed': { value: '1', subtitle: 'Pending filing', icon: <XCircle size={22}/>, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
      'Total ITC': { value: '₹45,200', subtitle: 'Input Tax Credit', icon: <RefreshCcw size={22}/>, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
      'Pending Filing': { value: '₹2,876', subtitle: 'Draft state', icon: <FileText size={22}/>, color: 'var(--text-main)', bg: 'var(--border-medium)' },
    };
    newStats[index] = { label: newLabel, ...mockData[newLabel] };
    setGstStats(newStats);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', height: '100%', minHeight: 0 }}>

      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '24px 28px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={onBack}
            style={{
              padding: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
              borderRadius: '8px', cursor: 'pointer', color: 'var(--text-main)', display: 'flex'
            }}
          >
            <ChevronLeft size={18} />
          </button>
          <div>
            <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)' }}>GST Reconciliation</h1>
            <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', marginTop: '4px' }}>Compare platform invoices against GST filings to identify mismatches.</p>
          </div>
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
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
            backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px',
            fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
            border: 'none', cursor: 'pointer'
          }}>
            <RefreshCcw size={16} /> Run Reconciliation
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

      {/* Reconciliation Table */}
      <div style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', minHeight: 0
      }}>
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid var(--border-medium)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)' }}>
            Reconciliation Details · <span style={{ color: 'var(--text-lighter)', fontWeight: '400', fontSize: 'var(--body-md)' }}>Q1 FY 2026-27</span>
          </h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{
              padding: '6px 14px', borderRadius: '8px', fontSize: 'var(--body-sm)', fontWeight: '600',
              backgroundColor: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)',
              border: '1px solid var(--semantic-warning-border)', cursor: 'pointer',
            }}>
              Show Mismatches Only
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 2fr 1.2fr 1.2fr 1fr 1fr 0.8fr', padding: '12px 24px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)' }}>
          {['Invoice #', 'Party', 'Invoice GST', 'Filed GST', 'Difference', 'Status', ''].map(h => (
            <span key={h} style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</span>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {GST_MISMATCHES.map(row => {
            const isMatch = row.status === 'Matched';
            const isMismatch = row.status === 'Mismatch';
            const statusColor = isMatch ? 'var(--semantic-success-text)' : isMismatch ? 'var(--semantic-warning-text)' : 'var(--semantic-error-text)';
            const statusBg = isMatch ? 'var(--semantic-success-bg)' : isMismatch ? 'var(--semantic-warning-bg)' : 'var(--semantic-error-bg)';
            return (
              <div key={row.id} className="hoverable-row" style={{
                display: 'grid', gridTemplateColumns: '1.5fr 2fr 1.2fr 1.2fr 1fr 1fr 0.8fr',
                padding: '16px 24px', borderBottom: '1px solid var(--border-light)', alignItems: 'center'
              }}>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--primary-blue)' }}>{row.id}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '500', color: 'var(--text-main)' }}>{row.party}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{row.invoiceGST}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: row.filedGST === '—' ? 'var(--text-lighter)' : 'var(--text-main)' }}>{row.filedGST}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '700', color: row.diff === '₹0' ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }}>{row.diff}</span>
                <span style={{
                  fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '6px',
                  backgroundColor: statusBg, color: statusColor, display: 'inline-block', width: 'fit-content'
                }}>{row.status}</span>
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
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
          })}
        </div>
      </div>
    </div>
  );
};

export default InvoicesView;
