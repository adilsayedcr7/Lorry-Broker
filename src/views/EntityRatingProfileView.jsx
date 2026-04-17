import React from 'react';
import { ArrowLeft, Star, Download, BarChart2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const renderStars = (rating) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
      {[...Array(5)].map((_, i) => (
         <Star key={i} size={14} fill={i < rating ? 'var(--semantic-warning-text)' : 'transparent'} color={i < rating ? 'var(--semantic-warning-text)' : 'var(--border-medium)'} />
      ))}
    </div>
  );
};

const EntityRatingProfileView = ({ onBack }) => {
  const navigate = useNavigate();
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%', overflow: 'auto', padding: '24px' }}>
      
      {/* Header Info */}
      <div>
         <button onClick={onBack} style={{ background: 'none', border: 'none', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', padding: 0, marginBottom: '24px' }}>
            <ArrowLeft size={16} /> Back to Ratings Hub
         </button>
         <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
           Ramesh Patel
           <span style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '4px', textTransform: 'uppercase' }}>Driver</span>
         </h1>
         <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '14px' }}>Long-term historical rating analysis and thematic performance extraction.</p>
      </div>

      {/* Aggregate Stats Layer */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', gap: '24px' }}>
         <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', padding: '32px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
            <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Overall Average</span>
            <span style={{ fontSize: '56px', fontWeight: '800', color: 'var(--semantic-warning-text)', lineHeight: 1 }}>2.8</span>
            <div style={{ marginTop: '8px' }}>{renderStars(3)}</div>
            <p style={{ margin: '16px 0 0', fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>Out of <strong>104</strong> Total Deliveries</p>
         </div>

         <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', padding: '32px', border: '1px solid var(--border-medium)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
               <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Rating Distribution</span>
               <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--semantic-error-text)', backgroundColor: 'var(--semantic-error-bg)', padding: '4px 8px', borderRadius: '6px' }}>Heavy Negative Skew</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
               {[
                  { star: 5, pct: '10%' },
                  { star: 4, pct: '15%' },
                  { star: 3, pct: '10%' },
                  { star: 2, pct: '25%' },
                  { star: 1, pct: '40%' },
               ].map(row => (
                  <div key={row.star} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                     <span style={{ fontSize: '13px', fontWeight: '600', width: '40px', color: 'var(--text-main)' }}>{row.star} Star</span>
                     <div style={{ flex: 1, backgroundColor: 'var(--bg-color)', height: '12px', borderRadius: '6px', overflow: 'hidden' }}>
                        <div style={{ width: row.pct, backgroundColor: row.star < 3 ? 'var(--semantic-error-text)' : 'var(--semantic-success-text)', height: '100%' }} />
                     </div>
                     <span style={{ fontSize: '12px', color: 'var(--text-muted)', width: '32px', textAlign: 'right' }}>{row.pct}</span>
                  </div>
               ))}
            </div>
         </div>

         <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', padding: '32px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '24px' }}>NLP Discovered Themes</span>
            
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '16px' }}>
               <div>
                  <span style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: 'var(--semantic-error-text)', textTransform: 'uppercase', marginBottom: '8px' }}>Top Negative Issues</span>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                     {['Delay (82%)', 'Rude/Unprofessional (45%)', 'Extortion (12%)'].map(t => <span key={t} style={{ padding: '6px 10px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', borderRadius: '8px', fontSize: '12px', fontWeight: '600' }}>{t}</span>)}
                  </div>
               </div>
               <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-light)' }} />
               <div>
                  <span style={{ display: 'block', fontSize: '11px', fontWeight: '700', color: 'var(--semantic-success-text)', textTransform: 'uppercase', marginBottom: '8px' }}>Top Positive Highlights</span>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                     {['Safe Driving (22%)'].map(t => <span key={t} style={{ padding: '6px 10px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', borderRadius: '8px', fontSize: '12px', fontWeight: '600' }}>{t}</span>)}
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Profile Historical Review Feed */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', marginTop: '24px', overflow: 'hidden' }}>
         <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Review History Log</h2>
            <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Download size={16}/> Export Entity History
            </button>
         </div>
         <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
               {['Review Date', 'Given By (Company)', 'Rating', 'Feedback Snippet', 'Trip Ref', 'Status'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}
            </tr>
            </thead>
            <tbody>
               <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>14 Mar 2026</td>
                  <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>Alpha Logistics</td>
                  <td style={{ padding: '16px' }}>{renderStars(1)}</td>
                  <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)', maxWidth: '300px' }}>"Driver arrived extremely late without answering..."</td>
                  <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>TRP-8104</td>
                  <td style={{ padding: '16px' }}><span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' }}>Flagged</span></td>
               </tr>
               <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>01 Mar 2026</td>
                  <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>Delhivery Hub</td>
                  <td style={{ padding: '16px' }}>{renderStars(4)}</td>
                  <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)', maxWidth: '300px' }}>"Good driver, arrived safely."</td>
                  <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>TRP-7155</td>
                  <td style={{ padding: '16px' }}><span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)' }}>Active</span></td>
               </tr>
            </tbody>
         </table>
      </div>

    </div>
  );
};

export default EntityRatingProfileView;
