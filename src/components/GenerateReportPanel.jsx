import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, FileText, Calendar, DownloadCloud, AlertCircle } from 'lucide-react';

const CATEGORY_MAP = {
  'Trips': ['All Completed Trips', 'Stuck / Delayed Trips Report', 'Cancellation Reasons', 'Route Performance Analysis'],
  'Revenue': ['Platform Escrow Flow', 'Settlement Payouts Report', 'Commission & Fees Earned'],
  'GST / Tax': ['GST Summary Report (monthly)', 'TDS Deduction Log', 'Invoices Generated'],
  'Insurance Claims': ['Insurance Claims Report', 'Premium Collected vs Payouts'],
  'Dispute': ['Dispute Resolution Time Report', 'Active Disputes Backlog']
};

export default function GenerateReportPanel({ onClose }) {
  const [activeCategory, setActiveCategory] = useState('Trips');
  const [isGenerating, setIsGenerating] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const handleGenerate = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      onClose();
    }, 1500);
  };

  const portalContent = (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10000, display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)', animation: 'modalFadeIn 0.2s ease-out' }} onClick={onClose} />
      
      <div style={{ width: '480px', backgroundColor: 'var(--bg-color)', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 24px rgba(0,0,0,0.15)', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Generate Custom Report</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Configure parameters for data extraction</p>
          </div>
          <button onClick={onClose} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Report Identifying Name <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
            <input type="text" placeholder="e.g. Q1 North Region Trips" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Primary Category <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
                <select value={activeCategory} onChange={(e) => setActiveCategory(e.target.value)} style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none' }}>
                   {Object.keys(CATEGORY_MAP).map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
             </div>

             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Data Sub-Type <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
                <select style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none' }}>
                   {CATEGORY_MAP[activeCategory].map(sub => <option key={sub} value={sub}>{sub}</option>)}
                </select>
             </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Date Period Covered <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
               <div style={{ position: 'relative' }}>
                  <Calendar size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                  <input type="date" style={{ width: '100%', boxSizing: 'border-box', padding: '12px 16px 12px 36px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none', colorScheme: 'dark' }} />
               </div>
               <div style={{ position: 'relative' }}>
                  <Calendar size={16} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '14px' }} />
                  <input type="date" style={{ width: '100%', boxSizing: 'border-box', padding: '12px 16px 12px 36px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none', colorScheme: 'dark' }} />
               </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Expected Output Format</label>
            <div style={{ display: 'flex', gap: '12px' }}>
               {['CSV Data Log', 'Excel Matrix', 'Visual PDF'].map(fmt => (
                 <label key={fmt} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 16px', border: '1px solid var(--border-medium)', borderRadius: '8px', backgroundColor: 'var(--card-bg)', flex: 1, cursor: 'pointer' }}>
                    <input type="radio" name="format" defaultChecked={fmt === 'Excel Matrix'} />
                    <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{fmt.split(' ')[0]}</span>
                 </label>
               ))}
            </div>
          </div>

          <div style={{ marginTop: 'auto', backgroundColor: 'var(--primary-light)', padding: '16px', borderRadius: '8px', border: '1px solid var(--primary-blue)', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <AlertCircle size={20} color="var(--primary-blue)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
               <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', margin: 0 }}>Note on Large Datasets</p>
               <p style={{ fontSize: '12px', color: 'var(--text-main)', margin: '4px 0 0 0', lineHeight: 1.5 }}>Extracts containing over 50,000 rows may take up to 3 minutes to process. You will receive an email and system notification once ready.</p>
            </div>
          </div>

        </div>

        <div style={{ padding: '24px', borderTop: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', display: 'flex', gap: '12px' }}>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
          <button onClick={handleGenerate} disabled={isGenerating} style={{ flex: 2, padding: '12px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '14px', fontWeight: '600', cursor: isGenerating ? 'not-allowed' : 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', opacity: isGenerating ? 0.7 : 1 }}>
            {isGenerating ? <div className="spinner" style={{ width: '18px', height: '18px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%', animation: 'spin 1s linear infinite' }} /> : <><DownloadCloud size={16} /> Initate Generation</>}
          </button>
        </div>

      </div>

      <style>{`
        @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );

  return createPortal(portalContent, document.body);
}
