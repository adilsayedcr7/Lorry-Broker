import React, { useState, useRef } from 'react';
import { 
  Database, UploadCloud, RefreshCw, HardDriveDownload, 
  History, AlertTriangle, CheckCircle, Search, Save,
  FileSpreadsheet, ArrowRightLeft, Clock, ServerOff
} from 'lucide-react';

const MOCK_BACKUPS = [
  { id: 'BKP-2026-03-24', type: 'Automated Daily', size: '4.2 GB', status: 'Healthy', time: 'Mar 24, 02:00 AM', entities: 14502 },
  { id: 'BKP-2026-03-23', type: 'Automated Daily', size: '4.1 GB', status: 'Healthy', time: 'Mar 23, 02:00 AM', entities: 14210 },
  { id: 'BKP-2026-03-22', type: 'Manual Snapshot', size: '4.1 GB', status: 'Healthy', time: 'Mar 22, 14:30 PM', entities: 14005 },
  { id: 'BKP-2026-03-21', type: 'Automated Daily', size: '4.0 GB', status: 'Corrupted', time: 'Mar 21, 02:00 AM', entities: '--' }
];

const SystemDataManagementView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('Data Import');
  const [fileSelected, setFileSelected] = useState(false);
  const fileInputRef = useRef(null);

  const tabs = [
    { id: 'Data Import', icon: <UploadCloud size={16} /> },
    { id: 'Data Migration', icon: <ArrowRightLeft size={16} /> },
    { id: 'Backups', icon: <HardDriveDownload size={16} /> },
    { id: 'Restore History', icon: <History size={16} /> }
  ];

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFileSelected(true);
    }
  };

  const renderDataImport = () => (
    <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', overflowY: 'auto' }}>
      <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '32px', textAlign: 'center', borderStyle: fileSelected ? 'solid' : 'dashed' }}>
        {!fileSelected ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '50%', color: 'var(--primary-blue)' }}>
              <FileSpreadsheet size={32} />
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>Upload Transporters/Drivers CSV or Excel</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, maxWidth: '400px' }}>Drag and drop your legacy records here, or click to browse. Maximum file size is 50MB.</p>
            </div>
            <input type="file" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" style={{ display: 'none' }} ref={fileInputRef} onChange={handleFileUpload} />
            <button onClick={() => fileInputRef.current?.click()} style={{ padding: '10px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginTop: '8px' }}>
              Browse Files
            </button>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <FileSpreadsheet size={24} color="var(--semantic-success-text)" />
                <div>
                  <h4 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>legacy_transporters_2025.xlsx</h4>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>420 rows detected • Transporter Mapping Selected</p>
                </div>
              </div>
              <button onClick={() => setFileSelected(false)} style={{ backgroundColor: 'transparent', border: '1px solid var(--border-medium)', borderRadius: '6px', padding: '6px 12px', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer' }}>Change File</button>
            </div>

            {/* Field Mapping UI */}
            <div>
              <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Database size={16} color="var(--primary-blue)" /> Map Excel Columns to Database Fields
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { db: 'Company Name', excel: 'Transporter_Name' },
                  { db: 'Contact Phone', excel: 'Mobile_Number' },
                  { db: 'GST Number', excel: 'GSTIN' },
                  { db: 'Address', excel: '-- Select Column --', warning: true }
                ].map((row, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '16px', backgroundColor: 'var(--bg-color)', padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1, fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{row.db} <span style={{ color: 'var(--semantic-error-text)' }}>*</span></div>
                    <ArrowRightLeft size={14} color="var(--text-muted)" />
                    <select style={{ color: 'var(--text-main)', flex: 1, backgroundColor: 'var(--card-bg)', border: `1px solid ${row.warning ? 'var(--semantic-error-text)' : 'var(--border-medium)'}`, borderRadius: '6px', padding: '8px 12px', color: row.warning ? 'var(--semantic-error-text)' : 'var(--text-main)', fontSize: '13px', outline: 'none' }}>
                      <option>{row.excel}</option>
                      {row.warning && <option>Address_Line_1</option>}
                    </select>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '16px' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px', backgroundColor: 'var(--semantic-success-text)', color: '#101010', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}>
                <UploadCloud size={16} /> Import 420 Records
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  const renderBackups = () => (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', borderBottom: '1px solid var(--border-light)', flexShrink: 0 }}>
        {/* Snapshot Tool */}
        <div style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
             <div style={{ padding: '8px', backgroundColor: 'rgba(59, 130, 246, 0.1)', borderRadius: '8px', color: 'var(--primary-blue)' }}><Database size={20} /></div>
             <div>
               <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Cluster Snapshot</h3>
               <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Current Size: 4.2 GB</p>
             </div>
           </div>
           <button style={{ width: '100%', padding: '10px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--primary-blue)', color: 'var(--primary-blue)', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
             Trigger Manual Backup
           </button>
        </div>

        <div style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
           <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
             <div style={{ padding: '8px', backgroundColor: 'rgba(245, 158, 11, 0.1)', borderRadius: '8px', color: '#f59e0b' }}><Clock size={20} /></div>
             <div>
               <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Automated Schedule</h3>
               <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Next run: 02:00 AM</p>
             </div>
           </div>
           <select style={{ color: 'var(--text-main)', width: '100%', padding: '10px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', borderRadius: '8px', fontSize: '13px', outline: 'none', cursor: 'pointer' }}>
             <option>Daily at 02:00 AM (UTC)</option>
             <option>Weekly (Sundays)</option>
             <option>Every 12 Hours</option>
           </select>
        </div>

        <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '12px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <ServerOff size={20} color="var(--semantic-error-text)" style={{ flexShrink: 0 }} />
            <p style={{ fontSize: '12px', color: 'var(--text-main)', margin: 0, lineHeight: '1.5' }}>
              <strong style={{ color: 'var(--semantic-error-text)' }}>Disaster Recovery:</strong> Restoring a previous snapshot will immediately overwrite current DB state. Users actively logged in may be disrupted.
            </p>
          </div>
        </div>
      </div>

      {/* Backup Log */}
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Backup ID & Time</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Type</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Size</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Health</th>
              <th style={{ padding: '16px 24px', width: '40px' }}></th>
            </tr>
          </thead>
          <tbody>
            {MOCK_BACKUPS.map((bkp, idx) => (
              <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s' }}>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{bkp.id}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{bkp.time}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)' }}>{bkp.type}</td>
                <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{bkp.size}</td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '600', color: bkp.status === 'Healthy' ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)', backgroundColor: bkp.status === 'Healthy' ? 'rgba(52, 211, 153, 0.15)' : 'rgba(239, 68, 68, 0.15)', padding: '4px 10px', borderRadius: '12px' }}>
                    {bkp.status === 'Healthy' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />} {bkp.status}
                  </span>
                </td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <button style={{ backgroundColor: 'transparent', border: '1px solid var(--border-medium)', padding: '6px 12px', borderRadius: '6px', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: bkp.status === 'Healthy' ? 'pointer' : 'not-allowed', opacity: bkp.status === 'Healthy' ? 1 : 0.5 }}>
                    Restore Point
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Data Management</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Manage database imports, migrations, and automatic snapshot configurations.</p>
        </div>
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: '4px' }}>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
                backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
                color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '600' : '500'
              }}
            >
              {tab.icon} {tab.id}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        {activeTab === 'Data Import' && renderDataImport()}
        {(activeTab === 'Backups' || activeTab === 'Restore History') && renderBackups()}
        {activeTab === 'Data Migration' && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowRightLeft size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
            <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>Migration Tools</p>
            <p style={{ fontSize: '13px', maxWidth: '300px' }}>Database migration utilities are currently handled via backend CLI.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SystemDataManagementView;
