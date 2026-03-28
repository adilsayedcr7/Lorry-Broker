import React, { useState } from 'react';
import { 
  AlertTriangle, Filter, Search, ChevronDown, ChevronLeft, ChevronRight, 
  ArrowUp, ArrowDown, UserX, Truck, User, FileX, BarChart2, ShieldAlert,
  Eye, Bell, Ban, Mail
} from 'lucide-react';
import EditableStatCard from '../components/EditableStatCard';

const STAT_OPTIONS = ['Critical Risks', 'High Cancel Rate', 'Poor Ratings', 'POD Disputes', 'Suspended Pending', 'Warning Issued Users', 'Total Monitoring'];

const TABS = [
  { id: 'cancellations', label: 'High Cancellation Users', icon: UserX },
  { id: 'transporters', label: 'Low-Rated Transporters', icon: Truck },
  { id: 'drivers', label: 'Low-Rated Drivers', icon: User },
  { id: 'pod', label: 'Repeated POD Rejections', icon: FileX },
];

// --- Mock Data ---
const CANCEL_DATA = [
  { id: 'USR-2024-089', name: 'Kumar Logistics Pvt. Ltd.', type: 'Company', cancelRate: '28%', lastCancel: '2 hrs ago', status: 'Warning Issued' },
  { id: 'USR-2024-112', name: 'Apex Carriers Ltd.', type: 'Transporter', cancelRate: '35%', lastCancel: '1 day ago', status: 'Suspended' },
  { id: 'USR-2024-045', name: 'Global Supply Chain Co.', type: 'Company', cancelRate: '18%', lastCancel: '4 hrs ago', status: 'Monitoring' },
  { id: 'USR-2024-003', name: 'Rapid Transport Services', type: 'Transporter', cancelRate: '42%', lastCancel: '3 days ago', status: 'Suspended' },
];

const TRANSPORTER_DATA = [
  { id: 'TRP-1092', name: 'Ramesh Fleet Services', rating: 2.1, totalTrips: 154, recentFeedback: 'Consistently late on deliveries', status: 'Under Review' },
  { id: 'TRP-2045', name: 'Southern Express Lines', rating: 2.4, totalTrips: 89, recentFeedback: 'Vehicle broken down midway twice', status: 'Warning Issued' },
  { id: 'TRP-0881', name: 'FastTrack Logistics', rating: 1.8, totalTrips: 42, recentFeedback: 'Unprofessional behavior reported from companies', status: 'Suspended' },
];

const DRIVER_DATA = [
  { id: 'DRV-5092', name: 'Ali Mohammed', phone: '+91 9876543210', rating: 2.2, transporter: 'Ramesh Fleet Services', recentFeedback: 'Rude to warehouse staff', status: 'Training Required' },
  { id: 'DRV-1109', name: 'Singh Jaspreet', phone: '+91 8765432109', rating: 1.5, transporter: 'Western Freight Cargo', recentFeedback: 'Failed breathalyzer check at gate', status: 'Banned' },
  { id: 'DRV-4432', name: 'Manoj Kumar', phone: '+91 7654321098', rating: 2.4, transporter: 'Southern Express Lines', recentFeedback: 'Reckless driving reported by GPS tracker', status: 'Warning Issued' },
];

const POD_DATA = [
  { id: 'POD-TR-99021', tripId: 'TR-99021', company: 'BuildRite Cement', transporter: 'ABC Logistics Pvt. Ltd.', rejections: 3, lastReason: 'Illegible signature and missing receiver stamp', status: 'Payment Held' },
  { id: 'POD-TR-88123', tripId: 'TR-88123', company: 'FreshFoods Distributors', transporter: 'Apex Carriers Ltd.', rejections: 4, lastReason: 'Uploaded wrong document entirely', status: 'Manual Verification' },
  { id: 'POD-TR-77234', tripId: 'TR-77234', company: 'Global Supply Chain Co.', transporter: 'Ramesh Fleet Services', rejections: 2, lastReason: 'Blurry photo, cannot read quantities', status: 'Warning Issued' },
];


const RiskMonitoringView = () => {
  const [activeTab, setActiveTab] = useState('cancellations');
  const [search, setSearch] = useState('');
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('desc');

  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('desc'); }
  };

  const statusColors = {
    'Suspended': { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' },
    'Banned': { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' },
    'Payment Held': { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' },
    'Warning Issued': { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' },
    'Under Review': { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' },
    'Manual Verification': { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' },
    'Training Required': { bg: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)' },
    'Monitoring': { bg: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)' },
  };

  const [summaryStats, setSummaryStats] = useState([
    { label: 'Critical Risks', value: '12', subtitle: 'Action required immediately', icon: <ShieldAlert size={22} />, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
    { label: 'High Cancel Rate', value: '8', subtitle: '>20% cancellation', icon: <UserX size={22} />, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
    { label: 'Poor Ratings', value: '24', subtitle: 'Average < 2.5 stars', icon: <BarChart2 size={22} />, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
    { label: 'POD Disputes', value: '15', subtitle: 'Multiple rejections', icon: <FileX size={22} />, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
  ]);

  const handleStatChange = (index, newLabel) => {
    const newStats = [...summaryStats];
    const mockData = {
      'Critical Risks': { value: '12', subtitle: 'Action required immediately', icon: <ShieldAlert size={22} />, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
      'High Cancel Rate': { value: '8', subtitle: '>20% cancellation', icon: <UserX size={22} />, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
      'Poor Ratings': { value: '24', subtitle: 'Average < 2.5 stars', icon: <BarChart2 size={22} />, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
      'POD Disputes': { value: '15', subtitle: 'Multiple rejections', icon: <FileX size={22} />, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
      'Suspended Pending': { value: '5', subtitle: 'Requires review', icon: <Ban size={22} />, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
      'Warning Issued Users': { value: '42', subtitle: 'Last 7 days', icon: <Mail size={22} />, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
      'Total Monitoring': { value: '108', subtitle: 'Active flags open', icon: <Eye size={22} />, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
    };
    newStats[index] = { label: newLabel, ...mockData[newLabel] };
    setSummaryStats(newStats);
  };

  const renderTable = () => {
    let headers = [];
    let data = [];
    let renderRow = null;

    if (activeTab === 'cancellations') {
      headers = [
        { label: 'User / Entity ID', field: 'id' },
        { label: 'Name', field: 'name' },
        { label: 'Type', field: 'type' },
        { label: 'Cancel Rate', field: 'cancelRate' },
        { label: 'Last Cancellation', field: 'lastCancel' },
        { label: 'Status', field: 'status' },
      ];
      data = CANCEL_DATA;
    } else if (activeTab === 'transporters') {
      headers = [
        { label: 'Transporter ID', field: 'id' },
        { label: 'Name', field: 'name' },
        { label: 'Avg Rating', field: 'rating' },
        { label: 'Total Trips', field: 'totalTrips' },
        { label: 'Recent Feedback Issue', field: 'recentFeedback' },
        { label: 'Status', field: 'status' },
      ];
      data = TRANSPORTER_DATA;
    } else if (activeTab === 'drivers') {
      headers = [
        { label: 'Driver ID', field: 'id' },
        { label: 'Name & Phone', field: 'name' },
        { label: 'Avg Rating', field: 'rating' },
        { label: 'Transporter', field: 'transporter' },
        { label: 'Recent Feedback Issue', field: 'recentFeedback' },
        { label: 'Status', field: 'status' },
      ];
      data = DRIVER_DATA;
    } else if (activeTab === 'pod') {
      headers = [
        { label: 'Trip ID', field: 'tripId' },
        { label: 'Company', field: 'company' },
        { label: 'Transporter', field: 'transporter' },
        { label: 'Rejection Count', field: 'rejections' },
        { label: 'Last Rejection Reason', field: 'lastReason' },
        { label: 'Status', field: 'status' },
      ];
      data = POD_DATA;
    }

    // Default column layout based on 6 headers
    const gridCols = '1.2fr 2fr 1fr 1.5fr 2fr 1fr 1fr';

    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <div style={{
          display: 'grid', gridTemplateColumns: gridCols, padding: '12px 24px',
          borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)'
        }}>
          {headers.map(col => (
            <div
              key={col.label}
              onClick={() => toggleSort(col.field)}
              style={{
                fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)',
                textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', userSelect: 'none'
              }}
            >
              {col.label}
              {sortField === col.field && (sortDir === 'asc' ? <ArrowUp size={11} /> : <ArrowDown size={11} />)}
            </div>
          ))}
          <div style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', textAlign: 'right' }}>Actions</div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          {data.length > 0 ? data.map((row, idx) => {
            const statusStyle = statusColors[row.status] || { bg: 'var(--bg-color)', color: 'var(--text-muted)' };
            
            return (
              <div key={idx} className="hoverable-row" style={{
                display: 'grid', gridTemplateColumns: gridCols, padding: '16px 24px',
                borderBottom: '1px solid var(--border-light)', alignItems: 'center'
              }}>
                {/* ID Column */}
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>
                  {row.id || row.tripId}
                </span>

                {/* Name / Primary Info */}
                <div>
                  <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{row.name || row.company}</span>
                  {activeTab === 'drivers' && <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{row.phone}</div>}
                </div>

                {/* Third Column (Type / Rating / Transporter) */}
                {activeTab === 'cancellations' && (
                  <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '6px', backgroundColor: row.type === 'Company' ? 'var(--semantic-info-bg)' : 'var(--semantic-success-bg)', color: row.type === 'Company' ? 'var(--semantic-info-text)' : 'var(--semantic-success-text)', display: 'inline-block', width: 'fit-content' }}>{row.type}</span>
                )}
                {activeTab === 'transporters' && <span style={{ fontSize: 'var(--body-md)', fontWeight: '700', color: 'var(--semantic-error-text)' }}>{row.rating} ⭐</span>}
                {activeTab === 'drivers' && <span style={{ fontSize: 'var(--body-md)', fontWeight: '700', color: 'var(--semantic-error-text)' }}>{row.rating} ⭐</span>}
                {activeTab === 'pod' && <span style={{ fontSize: 'var(--body-md)', fontWeight: '500', color: 'var(--text-main)' }}>{row.transporter}</span>}

                {/* Fourth Column */}
                {activeTab === 'cancellations' && <span style={{ fontSize: 'var(--body-md)', fontWeight: '700', color: 'var(--semantic-error-text)' }}>{row.cancelRate}</span>}
                {activeTab === 'transporters' && <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{row.totalTrips}</span>}
                {activeTab === 'drivers' && <span style={{ fontSize: 'var(--body-md)', fontWeight: '500', color: 'var(--text-main)' }}>{row.transporter}</span>}
                {activeTab === 'pod' && <span style={{ fontSize: 'var(--body-md)', fontWeight: '700', color: 'var(--semantic-error-text)' }}>{row.rejections} times</span>}

                {/* Fifth Column (Reason / Feedback) */}
                <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>
                  {row.lastCancel || row.recentFeedback || row.lastReason}
                </span>

                {/* Status Column */}
                <span style={{ fontSize: '11px', fontWeight: '600', padding: '4px 10px', borderRadius: '6px', backgroundColor: statusStyle.bg, color: statusStyle.color, display: 'inline-block', width: 'fit-content' }}>
                  {row.status}
                </span>

                {/* Actions */}
                <div className="row-actions" style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end' }}>
                  <button title="View Details" style={actionBtnStyle}><Eye size={14} /></button>
                  <button title="Send Warning" style={actionBtnStyle}><Mail size={14} /></button>
                  <button title="Suspend Entity" style={{...actionBtnStyle, color: 'var(--semantic-error-text)', borderColor: 'var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)'}}><Ban size={14} /></button>
                </div>
              </div>
            );
          }) : (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <AlertTriangle size={32} style={{ marginBottom: '12px', opacity: 0.4 }} />
              <p>No risk flags found in this category.</p>
            </div>
          )}
        </div>
      </div>
    );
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
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)' }}>Risk Monitoring</h1>
          <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', marginTop: '4px' }}>Automatically flagged entities violating platform policies or Service Level Agreements (SLAs).</p>
        </div>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 18px',
            backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px',
            fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
            border: 'none', cursor: 'pointer'
          }}>
            <Bell size={16} /> Automation Rules
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)' }}>
        {summaryStats.map((s, idx) => (
          <EditableStatCard 
            key={idx}
            variant="lucide"
            label={s.label}
            value={s.value}
            subtitle={s.subtitle}
            icon={s.icon}
            color={s.color}
            bg={s.bg}
            options={STAT_OPTIONS}
            onChangeLabel={(newLabel) => handleStatChange(idx, newLabel)}
            activeStats={summaryStats.map(stat => stat.label)}
          />
        ))}
      </div>

      {/* Main Table Card */}
      <div style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', minHeight: 0
      }}>
        {/* Tabs & Filters */}
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid var(--border-light)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', overflowX: 'auto'
        }}>
          <div style={{ display: 'flex', gap: '4px', backgroundColor: 'var(--bg-color)', borderRadius: '10px', padding: '3px' }}>
            {TABS.map(tab => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '8px 16px', borderRadius: '8px', border: 'none',
                    fontSize: 'var(--body-sm)', fontWeight: '600', cursor: 'pointer',
                    backgroundColor: activeTab === tab.id ? 'var(--card-bg)' : 'transparent',
                    color: activeTab === tab.id ? 'var(--text-main)' : 'var(--text-lighter)',
                    boxShadow: activeTab === tab.id ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
                    transition: 'all 0.2s'
                  }}
                >
                  <Icon size={14} color={activeTab === tab.id ? 'var(--primary-blue)' : 'currentColor'} />
                  {tab.label}
                </button>
              );
            })}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', padding: '8px 12px', border: '1px solid var(--border-medium)', width: '240px' }}>
            <Search size={14} color="var(--text-lighter)" />
            <input
              placeholder="Search ID or Name..."
              value={search} onChange={(e) => setSearch(e.target.value)}
              style={{ border: 'none', background: 'none', outline: 'none', fontSize: 'var(--body-sm)', color: 'var(--text-main)', width: '100%' }}
            />
          </div>
        </div>

        {renderTable()}

      </div>
    </div>
  );
};

const actionBtnStyle = {
  padding: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
  borderRadius: '6px', color: 'var(--text-lighter)', cursor: 'pointer', display: 'flex',
  alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s',
};

export default RiskMonitoringView;
