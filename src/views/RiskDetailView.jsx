import React, { useState } from 'react';
import { ArrowLeft, UserX, ShieldAlert, FileX, Truck, Users, Activity, BarChart2, PieChart, ShieldBan, ShieldCheck, Mail, Send, AlertTriangle } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const renderBadge = (level) => {
  if (!level) return null;
  const map = {
    'Critical': { bg: 'var(--semantic-error-bg)', col: 'var(--semantic-error-text)' },
    'High': { bg: 'var(--semantic-warning-bg)', col: 'var(--semantic-warning-text)' },
    'Medium': { bg: 'var(--semantic-info-bg)', col: 'var(--semantic-info-text)' },
    'Low': { bg: 'var(--semantic-success-bg)', col: 'var(--semantic-success-text)' }
  };
  const st = map[level] || map['Medium'];
  return (
    <span style={{ padding: '8px 12px', borderRadius: '8px', fontSize: '13px', fontWeight: '700', backgroundColor: st.bg, color: st.col, display: 'inline-block' }}>
      {level} Risk Level
    </span>
  );
};

const renderMiniBadge = (txt, type='neutral') => {
  const map = {
    'error': { bg: 'var(--semantic-error-bg)', col: 'var(--semantic-error-text)' },
    'warning': { bg: 'var(--semantic-warning-bg)', col: 'var(--semantic-warning-text)' },
    'neutral': { bg: 'var(--bg-color)', col: 'var(--text-muted)' }
  };
  const st = map[type];
  return <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: st.bg, color: st.col }}>{txt}</span>;
}

const CancellationDetail = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', padding: '24px 32px' }}>
     <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr)', gap: '24px' }}>
       <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}>Cancellation Analytics</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)' }}>Cancellation Rate: <strong style={{ color: 'var(--semantic-error-text)', fontSize: '24px' }}>31%</strong></p>
             <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)' }}>Peak Cancellation Period: <strong>Mondays & Weekends</strong></p>
             <div style={{ height: '140px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px dashed var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>[ Cancellation Trend Chart (Line) ]</div>
          </div>
       </div>
       <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}>Breakdown by Stage</h3>
          <div style={{ height: '210px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px dashed var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>[ Stage Bar Chart & Reason Donut ]</div>
       </div>
     </div>
     
     <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
            <tr>{['Trip ID', 'Date', 'Route', 'Stage at Cancellation', 'Reason Detail', 'Dry Run Applied', 'Affected Party'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
               <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>TRP-10452</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>10 Mar 2026</td>
               <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>Mumbai → Pune</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--semantic-error-text)', fontWeight: '600' }}>In Transit</td>
               <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)', maxWidth: '200px' }}>Vehicle broke down on highway.</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--semantic-warning-text)', fontWeight: '600' }}>₹1,500</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>Transporter: Safe Express</td>
            </tr>
          </tbody>
        </table>
     </div>
  </div>
);

const TransporterDetail = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', padding: '24px 32px' }}>
     <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr)', gap: '24px' }}>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}>Rating Analytics</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)' }}>Overall Rating: <strong style={{ color: 'var(--semantic-error-text)', fontSize: '24px' }}>2.1</strong> / 5.0</p>
             <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)' }}>Rating Trend: <strong style={{ color: 'var(--semantic-error-text)' }}>Declining over last 6 months</strong></p>
             <div style={{ height: '140px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px dashed var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>[ Rating Distribution Chart ]</div>
          </div>
       </div>
       <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}>Critical Impact Themes</h3>
          <div style={{ height: '210px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px dashed var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--semantic-error-text)', fontWeight: '600', textAlign: 'center', padding: '20px' }}>
             "Late Delivery" <br/><br/> "Rude Driver Behavior" <br/><br/> "Vehicle Condition Poor"
          </div>
       </div>
     </div>
     
     <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
            <tr>{['Review Date', 'Rating Given', 'Written Feedback', 'Reviewed By (Company)', 'Driver Executing Trip'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>15 Mar 2026</td>
               <td style={{ padding: '16px', fontSize: '14px', color: 'var(--semantic-error-text)', fontWeight: '600' }}>⭐ 1.0</td>
               <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)', maxWidth: '300px' }}>Driver was extremely rude upon arrival and demanded extra loading fee despite agreement.</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--primary-blue)', cursor: 'pointer', fontWeight: '600' }}>Alpha Logistics</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>Ramesh Patel</td>
            </tr>
          </tbody>
        </table>
     </div>
  </div>
);

const DriverDetail = () => TransporterDetail(); // Same logic for mock purposes

const PODDetail = () => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', padding: '24px 32px' }}>
     <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr)', gap: '24px' }}>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}>POD Inefficiency Stats</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)' }}>Rejection Rate: <strong style={{ color: '#7E22CE', fontSize: '24px' }}>15%</strong> (6 Rejections)</p>
             <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)' }}>Average Resubmissions needed: <strong>3.2</strong></p>
             <div style={{ height: '140px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px dashed var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>[ POD Rejection Trend Line ]</div>
          </div>
       </div>
       <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}>Rejection Reasons Breakdown</h3>
          <div style={{ height: '210px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px dashed var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>[ Reasons Donut Chart ]</div>
       </div>
     </div>

     <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
            <tr>{['Trip ID', 'Rejection Date', 'Rejecting Company', 'Reason Category', 'Reason Detail (Company)', 'Payment Delay Caused'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr>
          </thead>
          <tbody>
            <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
               <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>TRP-10111</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>14 Mar 2026</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>Delhivery Hub</td>
               <td style={{ padding: '16px', fontSize: '12px' }}>{renderMiniBadge('Photo Quality', 'warning')}</td>
               <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)', maxWidth: '250px' }}>POD uploaded was blurry and stamp is illegible.</td>
               <td style={{ padding: '16px', fontSize: '13px', color: 'var(--semantic-error-text)', fontWeight: '600' }}>+4 Days</td>
            </tr>
          </tbody>
        </table>
     </div>
  </div>
);

const FraudDetail = () => (
   <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', padding: '24px 32px' }}>
     <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr)', gap: '24px' }}>
        <div style={{ backgroundColor: 'var(--semantic-error-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--semantic-error-border)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--semantic-error-text)', margin: '0 0 16px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}><ShieldBan size={16}/> Fraud Evidence Data</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
             <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>Flag Trigger Description</span><p style={{ margin: '4px 0 0', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Account creation attempted using a device ID previously banned for payment fraud.</p></div>
             <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>System Anomaly Raw Data</span><p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--semantic-error-text)', fontFamily: 'monospace' }}>Device_UUID: a8b9-11x2 (Matches Blocked List #2391)</p></div>
             <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>Linked Entities</span><p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--primary-blue)', cursor: 'pointer', fontWeight: '600' }}>Karan Transport (Blocked)</p></div>
          </div>
       </div>

       <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}>Investigation Timeline</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
             <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ width: '2px', backgroundColor: 'var(--border-medium)', height: '100%', position: 'absolute', left: '16px', top: '16px', zIndex: 0 }} />
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--semantic-error-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}><AlertTriangle size={14} color="var(--semantic-error-text)"/></div>
                <div style={{ flex: 1, backgroundColor: 'var(--bg-color)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                   <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>15 Mar 2026, 09:12 AM - Added By <strong style={{color:'var(--text-main)'}}>System Auto</strong></p>
                   <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-main)' }}>Flag raised by system. Automatically assigned to Admin Priya.</p>
                </div>
             </div>
             
             <div style={{ display: 'flex', gap: '16px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1 }}><Shield size={14} color="var(--text-main)"/></div>
                <div style={{ flex: 1, backgroundColor: 'var(--bg-color)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                   <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>16 Mar 2026, 11:45 AM - Added By <strong style={{color:'var(--text-main)'}}>Admin Priya</strong></p>
                   <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-main)' }}>Contacted entity for verification. Awaiting document resubmission of identity proofs.</p>
                </div>
             </div>
          </div>
       </div>
     </div>
   </div>
);

const RiskDetailView = ({ onBack }) => {
  const { search } = useLocation();
  const searchParams = new URLSearchParams(search);
  const type = searchParams.get('type') || 'cancellation';
  const id = searchParams.get('id') || 'Unknown ID';

  const mockEntityMapping = {
    cancellation: { name: 'Alpha Logistics', role: 'Company', subTitle: 'High Cancellation Risk Profile', badge: 'Critical' },
    transporter: { name: 'Safe Express', role: 'Transporter', subTitle: 'Low-Rated Transporter Profile', badge: 'High' },
    driver: { name: 'Ramesh Patel', role: 'Driver', subTitle: 'Low-Rated Driver Profile', badge: 'High' },
    pod: { name: 'Suresh Kumar', role: 'Independent Driver', subTitle: 'Repeated POD Rejections Profile', badge: 'Medium' },
    fraud: { name: 'Karan Transport', role: 'Transporter', subTitle: 'Active Fraud Investigation: Fake Documents', badge: 'Critical' }
  };

  const meta = mockEntityMapping[type];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100%', position: 'relative' }}>
      
      {/* Detail Page Header */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', padding: '24px 32px', display: 'flex', gap: '20px', flexShrink: 0, zIndex: 10, alignItems: 'center' }}>
          <button onClick={onBack} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowLeft size={16} color="var(--text-main)" />
          </button>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
              {meta.name}
              <span style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '4px', textTransform: 'uppercase' }}>{meta.role}</span>
              {renderBadge(meta.badge)}
            </h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0, display: 'flex', gap: '8px', alignItems: 'center' }}>
               Entity ID: <strong style={{ color: 'var(--primary-blue)' }}>{id}</strong> • <span style={{ color: 'var(--text-main)', fontWeight: '500' }}>{meta.subTitle}</span>
            </p>
          </div>
          <div style={{ padding: '12px 16px', backgroundColor: meta.badge === 'Critical' ? 'var(--semantic-error-bg)' : 'var(--semantic-warning-bg)', borderRadius: '8px', border: `1px solid ${meta.badge === 'Critical' ? 'var(--semantic-error-border)' : 'var(--semantic-warning-border)'}` }}>
             <p style={{ fontSize: '11px', color: meta.badge === 'Critical' ? 'var(--semantic-error-text)' : 'var(--semantic-warning-text)', textTransform: 'uppercase', margin: '0 0 4px', fontWeight: '600' }}>Account Status</p>
             <span style={{ fontSize: '18px', fontWeight: '700', color: meta.badge === 'Critical' ? 'var(--semantic-error-text)' : 'var(--semantic-warning-text)' }}>{meta.badge === 'Critical' ? 'Suspended' : 'Active'}</span>
          </div>
      </div>

      {/* Dynamic Main Layout */}
      <div style={{ flex: 1, overflow: 'auto' }}>
         {type === 'cancellation' && <CancellationDetail />}
         {type === 'transporter' && <TransporterDetail />}
         {type === 'driver' && <DriverDetail />}
         {type === 'pod' && <PODDetail />}
         {type === 'fraud' && <FraudDetail />}
      </div>

      {/* Extreme Contextual Action Footer (Sticky) */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)', zIndex: 10 }}>
         <div style={{ display: 'flex', gap: '12px' }}>
            {type === 'fraud' && (
               <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                 <Send size={16}/> Report to Payment Gateway
               </button>
            )}
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={16}/> Send Formal Warning (SMS/App)
            </button>
         </div>

         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              Mark as False Positive / Cleared
            </button>
            {type === 'cancellation' && (
               <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                 Override Threshold Setting
               </button>
            )}
            <button style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--semantic-error-bg)', border: 'none', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldAlert size={16}/> Suspend Account Immediately
            </button>
            {type === 'fraud' && (
               <button style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--semantic-error-text)', border: 'none', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                 <ShieldBan size={16}/> Permanent Platform Block
               </button>
            )}
         </div>
      </div>

    </div>
  );
};

export default RiskDetailView;
