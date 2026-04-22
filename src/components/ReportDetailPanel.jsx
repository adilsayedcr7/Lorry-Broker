import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, FileText, Download, RefreshCcw, Trash2, Calendar, User, AlignLeft, Info } from 'lucide-react';

export default function ReportDetailPanel({ report, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!report) return null;

  // Mock generic data for preview
  const generatePreviewData = () => {
    if (report.recordCount === 0 || report.status === 'Failed') return [];
    return Array(15).fill(0).map((_, i) => ({
      'Row ID': `REC-${1000 + i}`,
      'Date Identified': `Mar ${24 - (i % 5)}`,
      'Primary Entity': i % 2 === 0 ? 'SK Transport' : 'Ramesh Logistics',
      'Ref Number': `REF-${Math.floor(Math.random() * 90000) + 10000}`,
      'Value Amount': `₹${(Math.random() * 50000).toFixed(0)}`,
      'Current Status': i % 3 === 0 ? 'Pending' : 'Completed'
    }));
  };

  const previewData = generatePreviewData();
  const headers = previewData.length > 0 ? Object.keys(previewData[0]) : [];

  const portalContent = (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10000, display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)', animation: 'modalFadeIn 0.2s ease-out' }} onClick={onClose} />
      
      <div style={{ width: '850px', backgroundColor: 'var(--bg-color)', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 24px rgba(0,0,0,0.15)', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
             <div style={{ width: '48px', height: '48px', backgroundColor: 'var(--primary-light)', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-blue)' }}>
               <FileText size={24} />
             </div>
             <div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{report.title}</h2>
                  <span style={{ fontSize: '11px', fontWeight: '600', backgroundColor: report.status === 'Failed' ? 'var(--semantic-error-bg)' : 'var(--semantic-success-bg)', color: report.status === 'Failed' ? 'var(--semantic-error-text)' : 'var(--semantic-success-text)', padding: '2px 6px', borderRadius: '4px' }}>{report.status}</span>
               </div>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>{report.id}</span>
                  <span style={{ fontSize: '10px', color: 'var(--border-medium)' }}>•</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{report.category} / {report.subType}</span>
               </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
             <button style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', cursor: 'pointer', color: 'var(--semantic-error-text)', padding: '8px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '600' }}>
               <Trash2 size={16} /> Delete
             </button>
             <button onClick={onClose} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
               <X size={18} />
             </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)' }}>
          
           {/* Metadata Overview */}
           <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1px', backgroundColor: 'var(--border-light)', borderBottom: '1px solid var(--border-medium)' }}>
              <div style={{ backgroundColor: 'var(--card-bg)', padding: '20px' }}>
                 <p style={{ margin: '0 0 6px 0', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}><Calendar size={12} /> Target Period</p>
                 <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>{report.period}</p>
              </div>
              <div style={{ backgroundColor: 'var(--card-bg)', padding: '20px' }}>
                 <p style={{ margin: '0 0 6px 0', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}><AlignLeft size={12} /> Total Records</p>
                 <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>{report.recordCount.toLocaleString()}</p>
              </div>
              <div style={{ backgroundColor: 'var(--card-bg)', padding: '20px' }}>
                 <p style={{ margin: '0 0 6px 0', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}><User size={12} /> Initiated By</p>
                 <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>{report.generatedBy}</p>
                 <p style={{ margin: '2px 0 0 0', fontSize: '11px', color: 'var(--text-lighter)' }}>{report.generatedDate}</p>
              </div>
              <div style={{ backgroundColor: 'var(--card-bg)', padding: '20px' }}>
                 <p style={{ margin: '0 0 6px 0', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}><Info size={12} /> File Specs</p>
                 <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>{report.format} ({report.size})</p>
                 <p style={{ margin: '2px 0 0 0', fontSize: '11px', color: 'var(--text-lighter)' }}>Expires: {report.expiry}</p>
              </div>
           </div>

           {/* Data Preview */}
           <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
             <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Data Preview Log (First 15 Rows)</h3>
                {report.status === 'Generated' && (
                   <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Complete extract available in download.</span>
                )}
             </div>

             <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                {previewData.length > 0 ? (
                   <div style={{ overflowX: 'auto', overflowY: 'auto' }}>
                      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '700px' }}>
                         <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', zIndex: 1 }}>
                            <tr>
                               {headers.map(h => <th key={h} style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}
                            </tr>
                         </thead>
                         <tbody>
                            {previewData.map((row, idx) => (
                               <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                                  {headers.map((h, i) => (
                                     <td key={h} style={{ padding: '12px 16px', fontSize: '13px', color: i === 0 ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: i === 0 ? '600' : '400' }}>{row[h]}</td>
                                  ))}
                               </tr>
                            ))}
                         </tbody>
                      </table>
                   </div>
                ) : (
                   <div style={{ padding: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', gap: '16px', height: '100%' }}>
                      <FileWarning size={48} style={{ opacity: 0.3 }} />
                      <p style={{ margin: 0, fontSize: '14px', fontWeight: '500' }}>No preview data available for this report.</p>
                   </div>
                )}
             </div>
           </div>

        </div>

        <div style={{ padding: '24px', borderTop: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
          <button style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <RefreshCcw size={16} /> Regenerate Data
          </button>
          <button disabled={report.status !== 'Generated'} style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '13px', fontWeight: '600', cursor: report.status !== 'Generated' ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', opacity: report.status !== 'Generated' ? 0.5 : 1 }}>
             <Download size={16} /> Download Full Payload
          </button>
        </div>

      </div>

      <style>{`
        @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}</style>
    </div>
  );

  return createPortal(portalContent, document.body);
}
