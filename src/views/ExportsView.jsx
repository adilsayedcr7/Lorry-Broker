import React, { useState } from 'react';
import { 
  Download, FileSpreadsheet, FileText, Calendar, CalendarClock, Clock, Mail, 
  Trash2, Plus, BellRing, Settings2, ChevronDown
} from 'lucide-react';

const mockSchedules = [
  { id: 1, name: 'Weekly Finance Summary', format: 'Excel', frequency: 'Weekly (Monday)', recipients: 'finance@lorrydriver.in', lastRun: 'Mar 24' },
  { id: 2, name: 'Daily Compliance Report', format: 'CSV', frequency: 'Daily (9:00 AM)', recipients: 'audit@lorrydriver.in, ops@lorrydriver.in', lastRun: 'Mar 25' },
];

const EXPORT_MODULES = {
  trips: { 
    label: 'Trips & Operations', 
    subCategories: [
      { value: 'all_trips', label: 'All Trips Report' },
      { value: 'active_trips', label: 'Active Trips Report' },
      { value: 'completed_trips', label: 'Completed Trips Report' },
      { value: 'cancelled_trips', label: 'Cancelled Trips Report' },
      { value: 'stuck_trips', label: 'Stuck / Delayed Trips Report' },
      { value: 'orphan_trips', label: 'Unassigned / Orphan Trips Report' },
      { value: 'vehicle_swap', label: 'Vehicle Swap Log Report' },
      { value: 'emergency_sos', label: 'Emergency SOS Report' },
      { value: 'load_board', label: 'Load Board Activity Report' },
      { value: 'pod_submission', label: 'POD Submission Report' },
      { value: 'otp_performance', label: 'On-Time Performance Report' },
      { value: 'gps_tracking', label: 'Driver GPS Tracking Log Report' }
    ] 
  },
  finance: { 
    label: 'Financial Transactions', 
    subCategories: [
      { value: 'all_txns', label: 'All Transactions Report' },
      { value: 'payouts', label: 'Settlement Payouts Report' },
      { value: 'escrow_balance', label: 'Escrow Balance Report' },
      { value: 'advance_payments', label: 'Advance Payments Report' },
      { value: 'final_settlements', label: 'Final Settlements Report' },
      { value: 'failed_reversed', label: 'Failed / Reversed Transactions Report' },
      { value: 'refunds', label: 'Refunds Report' },
      { value: 'platform_revenue', label: 'Platform Revenue / Commission Report' },
      { value: 'gst_tax', label: 'GST / Tax Report' },
      { value: 'insurance_txns', label: 'Insurance Transactions Report' },
      { value: 'wallet_balance', label: 'Wallet Balance Summary Report' },
      { value: 'cost_adjustment', label: 'Trip Cost Adjustment Log Report' }
    ] 
  },
  users: { 
    label: 'User Entities', 
    subCategories: [
      { value: 'all_users', label: 'All Registered Users Report' },
      { value: 'company_profiles', label: 'Company Profiles Report' },
      { value: 'transporter_profiles', label: 'Transporter Profiles Report' },
      { value: 'driver_profiles', label: 'Driver Profiles Report' },
      { value: 'kyc_status', label: 'KYC Verification Status Report' },
      { value: 'doc_expiry', label: 'Document Expiry Report' },
      { value: 'bank_status', label: 'Bank Verification Status Report' },
      { value: 'blocked_users', label: 'Blocked / Suspended Users Report' },
      { value: 'ratings_reviews', label: 'Ratings & Reviews Report' },
      { value: 'rewards_incentives', label: 'Rewards & Incentives Report' },
      { value: 'fleet_vehicle', label: 'Fleet / Vehicle Report' }
    ] 
  },
  support: { 
    label: 'Support & Disputations', 
    subCategories: [
      { value: 'all_tickets', label: 'All Support Tickets Report' },
      { value: 'onboarding_tickets', label: 'Onboarding Tickets Report' },
      { value: 'disputes', label: 'Disputes Report' },
      { value: 'refund_requests', label: 'Refund Requests Report' },
      { value: 'fund_release', label: 'Fund Release Requests Report' },
      { value: 'incident_reports', label: 'Incident / Support Cases Report' },
      { value: 'high_priority', label: 'High Priority Tickets Report' },
      { value: 'escalation_report', label: 'Escalation Report' },
      { value: 'blacklist_report', label: 'Blacklist Report' }
    ] 
  },
  logs: { 
    label: 'System Audit Logs', 
    subCategories: [
      { value: 'login_activity', label: 'Login Activity Log' },
      { value: 'admin_audit', label: 'Admin Actions Audit Log' },
      { value: 'kyc_audit', label: 'KYC Approval / Rejection Audit Log' },
      { value: 'finance_audit', label: 'Payment / Financial Actions Audit Log' },
      { value: 'exception_audit', label: 'Trip Override / Exception Audit Log' },
      { value: 'profile_audit', label: 'Profile / Data Change Audit Log' },
      { value: 'notification_audit', label: 'Notification Delivery Log' },
      { value: 'api_audit', label: 'API Integration Log' },
      { value: 'config_audit', label: 'Feature Flag / Config Change Log' }
    ] 
  }
};

const InputGroup = ({ label, type = 'text', value, onChange, options, icon }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
      {label}
    </label>
    <div style={{
      display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)',
      border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px', gap: '10px',
      transition: 'border-color 0.2s', focusWithin: { borderColor: 'var(--primary-blue)' }
    }}>
      {icon && <div style={{ color: 'var(--text-lighter)', display: 'flex', alignItems: 'center' }}>{icon}</div>}
      {options ? (
        <div style={{ display: 'flex', alignItems: 'center', width: '100%' }}>
          <select 
            value={value} onChange={onChange}
            style={{ 
              border: 'none', backgroundColor: 'transparent', color: 'var(--text-main)', 
              fontSize: '14px', width: '100%', outline: 'none', cursor: 'pointer', appearance: 'none'
            }}
          >
            {options.map(opt => <option key={opt.value} value={opt.value} style={{ backgroundColor: 'var(--card-bg)' }}>{opt.label}</option>)}
          </select>
          <ChevronDown size={14} color="var(--text-muted)" style={{ pointerEvents: 'none' }} />
        </div>
      ) : (
        <input 
          type={type} 
          value={value} onChange={onChange}
          style={{ 
            border: 'none', backgroundColor: 'transparent', color: 'var(--text-main)', 
            fontSize: '14px', width: '100%', outline: 'none'
          }} 
        />
      )}
    </div>
  </div>
);

const ExportsView = ({ userRole }) => {
  const [selectedCategory, setSelectedCategory] = useState('trips');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all_trips');
  const [exportFormat, setExportFormat] = useState('excel');
  const [dateRange, setDateRange] = useState('7d');

  const handleCategoryChange = (e) => {
    const newCat = e.target.value;
    setSelectedCategory(newCat);
    setSelectedSubCategory(EXPORT_MODULES[newCat].subCategories[0].value);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)', paddingBottom: '24px' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Data Exports & Automation</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Extract platform data and manage automated report deliveries.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
          backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
          fontSize: '13px', fontWeight: '600', cursor: 'pointer'
        }}>
          <Settings2 size={16} /> API Integration settings
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1 }}>
        
        {/* Manual Export Card - Redesigned Horizontal Layout */}
        <div style={{
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Advanced Data Export</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Select an entity module, refine your timeframe, and immediately extract the data payload.</p>
          </div>
          
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {/* Top row filters */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px' }}>
              <InputGroup 
                label="Data Module" 
                value={selectedCategory}
                onChange={handleCategoryChange}
                options={Object.keys(EXPORT_MODULES).map(k => ({ value: k, label: EXPORT_MODULES[k].label }))} 
              />
              <InputGroup 
                label={`${EXPORT_MODULES[selectedCategory].label} Report Type`}
                value={selectedSubCategory}
                onChange={(e) => setSelectedSubCategory(e.target.value)}
                options={EXPORT_MODULES[selectedCategory].subCategories} 
              />
              <InputGroup 
                label="Date Range" 
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                options={[
                  { value: '7d', label: 'Last 7 Days' },
                  { value: '30d', label: 'Last 30 Days' },
                  { value: 'ytd', label: 'Year to Date' },
                  { value: 'custom', label: 'Custom Range...' }
                ]} 
              />
            </div>

            {/* Custom Date Range Picker */}
            {dateRange === 'custom' && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '20px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px dashed var(--border-medium)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>From Date</label>
                  <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px', gap: '10px' }}>
                    <Calendar size={14} color="var(--text-muted)" />
                    <input type="date" style={{ border: 'none', backgroundColor: 'transparent', color: 'var(--text-main)', fontSize: '14px', width: '100%', outline: 'none' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>To Date</label>
                  <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px', gap: '10px' }}>
                    <Calendar size={14} color="var(--text-muted)" />
                    <input type="date" style={{ border: 'none', backgroundColor: 'transparent', color: 'var(--text-main)', fontSize: '14px', width: '100%', outline: 'none' }} />
                  </div>
                </div>
              </div>
            )}
            
            {/* Bottom Row formats & actions */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '24px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Export Format
                </label>
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                  <button
                    onClick={() => setExportFormat('excel')}
                    style={{
                      flex: 1, padding: '12px 20px', borderRadius: '8px', border: `2px solid ${exportFormat === 'excel' ? 'var(--semantic-success-text)' : 'var(--border-medium)'}`,
                      backgroundColor: exportFormat === 'excel' ? 'rgba(52, 211, 153, 0.05)' : 'var(--bg-color)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s', maxWidth: '200px'
                    }}
                  >
                    <FileSpreadsheet size={18} color={exportFormat === 'excel' ? 'var(--semantic-success-text)' : 'var(--text-muted)'} />
                    <span style={{ fontSize: '13px', fontWeight: '600', color: exportFormat === 'excel' ? 'var(--text-main)' : 'var(--text-muted)' }}>Excel (.xlsx)</span>
                  </button>
                  <button
                    onClick={() => setExportFormat('csv')}
                    style={{
                      flex: 1, padding: '12px 20px', borderRadius: '8px', border: `2px solid ${exportFormat === 'csv' ? 'var(--primary-blue)' : 'var(--border-medium)'}`,
                      backgroundColor: exportFormat === 'csv' ? 'rgba(59, 130, 246, 0.05)' : 'var(--bg-color)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s', maxWidth: '200px'
                    }}
                  >
                    <FileText size={18} color={exportFormat === 'csv' ? 'var(--primary-blue)' : 'var(--text-muted)'} />
                    <span style={{ fontSize: '13px', fontWeight: '600', color: exportFormat === 'csv' ? 'var(--text-main)' : 'var(--text-muted)' }}>CSV Format</span>
                  </button>
                </div>
              </div>

              <div style={{ flex: '1 1 200px', display: 'flex', justifyContent: 'flex-end' }}>
                <button style={{
                  padding: '14px 28px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)',
                  border: 'none', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)',
                  width: '100%', maxWidth: '300px'
                }}>
                  <Download size={18} /> Generate Export File
                </button>
              </div>
            </div>
            
          </div>
        </div>

        {/* Scheduled Reports List */}
        <div style={{
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden', flex: 1, minHeight: 0
        }}>
          <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Scheduled Reports</h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Automated delivery to stakeholders.</p>
            </div>
            <button style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
              backgroundColor: 'var(--primary-light)', border: 'none', color: 'var(--primary-blue)',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer'
            }}>
              <Plus size={16} /> New Schedule
            </button>
          </div>

          <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', overflowY: 'auto' }}>
            {mockSchedules.map(schedule => (
              <div key={schedule.id} style={{
                backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)',
                padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', transition: 'border-color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--primary-blue)'}
              onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-medium)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ 
                      width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--primary-light)', 
                      display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-blue)' 
                    }}>
                      <CalendarClock size={20} />
                    </div>
                    <div>
                      <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>{schedule.name}</h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} color="var(--primary-blue)" /> {schedule.frequency}
                        </span>
                        <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <FileText size={12} /> {schedule.format}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <button style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)', padding: '4px' }} title="Pause Schedule">
                      <BellRing size={16} />
                    </button>
                    <button style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)', padding: '4px' }} title="Delete Schedule">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                <div style={{ height: '1px', backgroundColor: 'var(--border-light)' }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-main)', flexWrap: 'wrap' }}>
                    <Mail size={14} color="var(--text-muted)" />
                    <span style={{ fontWeight: '500' }}>To:</span>
                    <span style={{ wordBreak: 'break-all' }}>{schedule.recipients}</span>
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--semantic-info-text)', backgroundColor: 'rgba(56, 189, 248, 0.1)', padding: '4px 8px', borderRadius: '4px', fontWeight: '600' }}>
                    Last run: {schedule.lastRun}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ExportsView;
