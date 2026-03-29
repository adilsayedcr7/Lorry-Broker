import React, { useState } from 'react';
import { 
  Download, FileSpreadsheet, FileText, CalendarClock, Clock, Mail, 
  Trash2, Plus, BellRing, Settings2
} from 'lucide-react';

const mockSchedules = [
  { id: 1, name: 'Weekly Finance Summary', format: 'Excel', frequency: 'Weekly (Monday)', recipients: 'finance@lorrydriver.in', lastRun: 'Mar 24' },
  { id: 2, name: 'Daily Compliance Report', format: 'CSV', frequency: 'Daily (9:00 AM)', recipients: 'audit@lorrydriver.in, ops@lorrydriver.in', lastRun: 'Mar 25' },
];

const InputGroup = ({ label, type = 'text', defaultValue, options, icon }) => (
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
        <select 
          defaultValue={defaultValue}
          style={{ 
            border: 'none', backgroundColor: 'transparent', color: 'var(--text-main)', 
            fontSize: '14px', width: '100%', outline: 'none', cursor: 'pointer', appearance: 'none'
          }}
        >
          {options.map(opt => <option key={opt.value} value={opt.value} style={{ backgroundColor: 'var(--card-bg)' }}>{opt.label}</option>)}
        </select>
      ) : (
        <input 
          type={type} 
          defaultValue={defaultValue}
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
  const [exportFormat, setExportFormat] = useState('excel');

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)', paddingBottom: '24px' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0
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

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 2fr', gap: 'var(--island-gap)', flex: 1 }}>
        
        {/* Manual Export Card */}
        <div style={{
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column'
        }}>
          <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Manual Data Export</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Download specific datasets immediately.</p>
          </div>
          
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
            <InputGroup 
              label="Data Module" 
              options={[
                { value: 'trips', label: 'Trips & Operations' },
                { value: 'finance', label: 'Financial Transactions' },
                { value: 'logs', label: 'System Audit Logs' },
                { value: 'users', label: 'User Entities' }
              ]} 
            />
            
            <InputGroup 
              label="Date Range" 
              options={[
                { value: '7d', label: 'Last 7 Days' },
                { value: '30d', label: 'Last 30 Days' },
                { value: 'ytd', label: 'Year to Date' },
                { value: 'custom', label: 'Custom Range...' }
              ]} 
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                Format
              </label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <button
                  onClick={() => setExportFormat('excel')}
                  style={{
                    padding: '16px', borderRadius: '8px', border: `2px solid ${exportFormat === 'excel' ? 'var(--semantic-success-text)' : 'var(--border-medium)'}`,
                    backgroundColor: exportFormat === 'excel' ? 'rgba(52, 211, 153, 0.05)' : 'var(--bg-color)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s'
                  }}
                >
                  <FileSpreadsheet size={24} color={exportFormat === 'excel' ? 'var(--semantic-success-text)' : 'var(--text-muted)'} />
                  <span style={{ fontSize: '13px', fontWeight: '600', color: exportFormat === 'excel' ? 'var(--text-main)' : 'var(--text-muted)' }}>Excel (.xlsx)</span>
                </button>
                <button
                  onClick={() => setExportFormat('csv')}
                  style={{
                    padding: '16px', borderRadius: '8px', border: `2px solid ${exportFormat === 'csv' ? 'var(--primary-blue)' : 'var(--border-medium)'}`,
                    backgroundColor: exportFormat === 'csv' ? 'rgba(59, 130, 246, 0.05)' : 'var(--bg-color)',
                    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s'
                  }}
                >
                  <FileText size={24} color={exportFormat === 'csv' ? 'var(--primary-blue)' : 'var(--text-muted)'} />
                  <span style={{ fontSize: '13px', fontWeight: '600', color: exportFormat === 'csv' ? 'var(--text-main)' : 'var(--text-muted)' }}>CSV</span>
                </button>
              </div>
            </div>
          </div>
          
          <div style={{ padding: '24px', borderTop: '1px solid var(--border-light)', marginTop: 'auto' }}>
            <button style={{
              width: '100%', padding: '14px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)',
              border: 'none', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
            }}>
              <Download size={18} /> Generate Export
            </button>
          </div>
        </div>

        {/* Scheduled Reports List */}
        <div style={{
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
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

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-main)' }}>
                    <Mail size={14} color="var(--text-muted)" />
                    <span style={{ fontWeight: '500' }}>To:</span>
                    <span>{schedule.recipients}</span>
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
