import React, { useState } from 'react';
import { 
  Download, RefreshCcw, Calendar, Building2, FileType, 
  CheckCircle, Clock, AlertTriangle, XCircle, Mail,
  Search, ChevronDown, Trash2
} from 'lucide-react';

const RECENT_JOBS = [
  { id: 'JOB-2026-042', type: 'Bulk Download', types: 'Trip Service, Platform Fee', scope: 'All Entities', range: 'Apr 01 - Apr 20, 2026', count: 342, size: '48.5 MB', initiator: 'ZipAdmin', date: 'Apr 22, 2026 10:15 AM', status: 'Completed' },
  { id: 'JOB-2026-041', type: 'Bulk Regenerate', types: 'Insurance', scope: 'SK Transport Corp.', range: 'Mar 01 - Mar 31, 2026', count: 120, size: '22.1 MB', initiator: 'Priya (Finance)', date: 'Apr 21, 2026 04:30 PM', status: 'Completed' },
  { id: 'JOB-2026-040', type: 'Bulk Download', types: 'All Invoices', scope: 'All Entities', range: 'Feb 01 - Feb 28, 2026', count: 890, size: '—', initiator: 'ZipAdmin', date: 'Apr 21, 2026 11:20 AM', status: 'Failed', reason: 'Storage Limit Exceeded' },
];

const DownloadRegenerateTab = () => {
  const [selectedTypes, setSelectedTypes] = useState(['Trip Service']);
  const [format, setFormat] = useState('PDF');
  const [emailToggle, setEmailToggle] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [jobs, setJobs] = useState(RECENT_JOBS);

  const triggerJob = (type) => {
    setIsProcessing(true);
    
    // Simulate job creation
    const newJob = {
      id: `JOB-2026-${Math.floor(Math.random() * 900) + 100}`,
      type: type,
      types: selectedTypes.join(', '),
      scope: 'All Entities',
      range: 'Apr 01 - Apr 22, 2026',
      count: 342,
      size: '—',
      initiator: 'ZipAdmin',
      date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
      status: 'Processing'
    };
    
    setJobs([newJob, ...jobs]);

    // Simulate completion
    setTimeout(() => {
      setJobs(prev => prev.map(j => 
        j.id === newJob.id ? { ...j, status: 'Completed', size: '42.8 MB' } : j
      ));
      setIsProcessing(false);
    }, 3000);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Forms Section */}
      <div style={{ 
        padding: '24px', 
        display: 'grid', 
        gridTemplateColumns: '1fr 1fr', 
        gap: '40px',
        backgroundColor: 'var(--bg-color)',
        borderRadius: '0 0 16px 16px',
        borderBottom: '1px solid var(--border-medium)'
      }}>
        {/* Bulk Download Column */}
        <div>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: 'var(--heading-md)', color: 'var(--text-main)', marginBottom: '4px' }}>Bulk Download</h3>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>Generate a ZIP archive of invoice PDFs based on filters.</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={labelStyle}>Invoice Type(s)</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '6px' }}>
                {['Trip Service', 'Platform Fee', 'Insurance', 'All'].map(t => (
                  <button 
                    key={t}
                    onClick={() => {
                      if (t === 'All') setSelectedTypes(['Trip Service', 'Platform Fee', 'Insurance']);
                      else setSelectedTypes(prev => prev.includes(t) ? prev.filter(x => x !== t) : [...prev, t]);
                    }}
                    style={{
                      padding: '6px 12px', borderRadius: '6px', fontSize: '13px', fontWeight: '500',
                      border: '1px solid var(--border-medium)', cursor: 'pointer',
                      backgroundColor: selectedTypes.includes(t) ? 'var(--primary-blue)' : 'var(--card-bg)',
                      color: selectedTypes.includes(t) ? 'white' : 'var(--text-main)'
                    }}
                  >{t}</button>
                ))}
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div>
                <label style={labelStyle}>Entity Selector</label>
                <div style={inputContainerStyle}>
                  <Building2 size={16} color="var(--text-lighter)" />
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>All Entities</span>
                  <ChevronDown size={14} style={{ marginLeft: 'auto' }} />
                </div>
              </div>
              <div>
                <label style={labelStyle}>Date Range</label>
                <div style={inputContainerStyle}>
                  <Calendar size={16} color="var(--text-lighter)" />
                  <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>Apr 01 - Apr 22, 2026</span>
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
              <div style={{ display: 'flex', gap: '12px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Format:</span>
                {['PDF', 'Excel'].map(f => (
                  <label key={f} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', cursor: 'pointer' }}>
                    <input type="radio" checked={format === f} onChange={() => setFormat(f)} name="format" /> {f}
                  </label>
                ))}
              </div>
              <div style={{ fontSize: '13px', color: 'var(--semantic-info-text)', fontWeight: '600' }}>
                ~342 invoices will be included
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', marginTop: '12px' }}>
              <button 
                onClick={() => triggerJob('Bulk Download')}
                disabled={isProcessing}
                style={{
                flex: 1, padding: '12px', backgroundColor: isProcessing ? 'var(--text-lighter)' : 'var(--primary-blue)', color: 'white',
                borderRadius: '10px', border: 'none', fontWeight: '700', fontSize: '14px',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: isProcessing ? 'not-allowed' : 'pointer'
              }}>
                {isProcessing ? <RefreshCcw size={18} className="animate-spin" /> : <Download size={18} />} 
                {isProcessing ? 'Creating Archive...' : 'Download as ZIP'}
              </button>
              <button 
                onClick={() => setEmailToggle(!emailToggle)}
                style={{
                  padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)',
                  backgroundColor: emailToggle ? 'var(--semantic-success-bg)' : 'var(--card-bg)',
                  color: emailToggle ? 'var(--semantic-success-text)' : 'var(--text-main)',
                  cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <Mail size={18} /> {emailToggle ? 'Email Enabled' : 'Email when ready'}
              </button>
            </div>
          </div>
        </div>

        {/* Bulk Regenerate Column */}
        <div style={{ borderLeft: '1px solid var(--border-medium)', paddingLeft: '40px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: 'var(--heading-md)', color: 'var(--text-main)', marginBottom: '4px' }}>Bulk Regenerate</h3>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>Regenerate PDF files from current system data (overwrites existing files).</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div style={{ padding: '12px', backgroundColor: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: '8px' }}>
              <p style={{ fontSize: '12px', color: '#d97706', lineHeight: '1.5' }}>
                <AlertTriangle size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'text-bottom' }} />
                Regeneration will update the invoice PDF content with latest trip details. This is an audited event.
              </p>
            </div>

            <textarea 
              placeholder="Reason for Regeneration (e.g., Tax rate correction)..."
              style={{
                width: '100%', height: '80px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                padding: '12px', fontSize: '13px', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)',
                resize: 'none', outline: 'none'
              }}
            />

            <button 
              onClick={() => triggerJob('Bulk Regenerate')}
              disabled={isProcessing}
              style={{
              width: '100%', padding: '12px', backgroundColor: 'var(--card-bg)', color: isProcessing ? 'var(--text-lighter)' : 'var(--semantic-error-text)',
              borderRadius: '10px', border: '1px solid var(--semantic-error-border)', fontWeight: '700', fontSize: '14px',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: isProcessing ? 'not-allowed' : 'pointer'
            }}>
              {isProcessing ? <RefreshCcw size={18} className="animate-spin" /> : <RefreshCcw size={18} />} 
              {isProcessing ? 'Processing...' : 'Regenerate 120 Invoices'}
            </button>
          </div>
        </div>
      </div>

      {/* Jobs Log Table */}
      <div style={{ flex: 1, padding: '24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <h3 style={{ fontSize: 'var(--body-md)', fontWeight: '700', color: 'var(--text-main)' }}>Recent Download & Regeneration Jobs</h3>
          <button style={{ fontSize: '12px', color: 'var(--primary-blue)', border: 'none', background: 'none', cursor: 'pointer', fontWeight: '600' }}>View All Jobs</button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.5fr 1.5fr 1fr 1.2fr 1fr 0.8fr', padding: '10px 16px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', borderRadius: '8px 8px 0 0' }}>
          {['Job ID', 'Type', 'Invoices', 'Scope', 'Count', 'Date & Time', 'Status', 'Action'].map(h => (
            <span key={h} style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase' }}>{h}</span>
          ))}
        </div>

        <div style={{ border: '1px solid var(--border-light)', borderRadius: '0 0 12px 12px', borderTop: 'none' }}>
          {jobs.map((job, idx) => {
            const statusConfig = {
              'Completed': { icon: <CheckCircle size={14} />, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
              'Failed': { icon: <XCircle size={14} />, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
              'Processing': { icon: <RefreshCcw size={14} className="animate-spin" />, color: 'var(--primary-blue)', bg: 'var(--primary-light)' }
            };
            const status = statusConfig[job.status] || statusConfig['Processing'];
            
            return (
              <div key={job.id} style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr 1.5fr 1.5fr 1fr 1.2fr 1fr 0.8fr',
                padding: '12px 16px', borderBottom: idx === jobs.length - 1 ? 'none' : '1px solid var(--border-light)',
                alignItems: 'center'
              }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>{job.id}</span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>{job.type}</span>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{job.types}</span>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                   <span style={{ fontSize: '12px', color: 'var(--text-main)', fontWeight: '500' }}>{job.scope}</span>
                   <span style={{ fontSize: '10px', color: 'var(--text-lighter)' }}>{job.range}</span>
                </div>
                <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>{job.count}</span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{job.date}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 8px', borderRadius: '6px', backgroundColor: status.bg, width: 'fit-content' }}>
                  <span style={{ color: status.color }}>{status.icon}</span>
                  <span style={{ fontSize: '11px', fontWeight: '700', color: status.color }}>{job.status}</span>
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <button title="Re-download" style={actionBtnSmall} disabled={job.status !== 'Completed'}><Download size={14} /></button>
                  <button title="Delete log" style={actionBtnSmall}><Trash2 size={14} /></button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const labelStyle = {
  fontSize: '12px', fontWeight: '600', color: 'var(--text-lighter)', marginBottom: '8px', display: 'block'
};

const inputContainerStyle = {
  display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 14px',
  backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
  borderRadius: '8px', cursor: 'pointer'
};

const actionBtnSmall = {
  padding: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
  borderRadius: '6px', color: 'var(--text-lighter)', cursor: 'pointer', display: 'flex',
  alignItems: 'center', justifyContent: 'center'
};

export default DownloadRegenerateTab;
