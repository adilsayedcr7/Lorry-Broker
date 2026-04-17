import React from 'react';
import { ArrowLeft, Star, Edit3, MessageSquare, Flag, EyeOff, Activity, CornerUpLeft, Mail } from 'lucide-react';

const renderStars = (rating, large = false) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={large ? 24 : 16} fill={i < rating ? 'var(--semantic-warning-text)' : 'transparent'} color={i < rating ? 'var(--semantic-warning-text)' : 'var(--border-medium)'} />
      ))}
      <span style={{ fontSize: large ? '24px' : '14px', fontWeight: '800', marginLeft: '6px', color: 'var(--text-main)' }}>{rating}.0</span>
    </div>
  );
};

const RatingsDetailView = ({ onBack }) => {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100%', position: 'relative' }}>
      
      {/* Detail Page Header */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', padding: '24px 32px', display: 'flex', gap: '20px', flexShrink: 0, zIndex: 10, alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
          <button onClick={onBack} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowLeft size={16} color="var(--text-main)" />
          </button>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
              Review: REV-1002
              <span style={{ fontSize: '11px', padding: '4px 8px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', borderRadius: '6px', textTransform: 'uppercase', fontWeight: '700' }}>Flagged</span>
              <span style={{ fontSize: '11px', padding: '4px 8px', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)', borderRadius: '6px', textTransform: 'uppercase', fontWeight: '700', border: '1px solid var(--border-medium)' }}>Company → Driver</span>
            </h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0, display: 'flex', gap: '8px', alignItems: 'center' }}>
               Generated Post-Trip Completion • <strong>14 Mar 2026, 12:45 PM</strong>
            </p>
          </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto', padding: '32px' }}>
         <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) 340px', gap: '32px' }}>
            
            {/* Main Content Area */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
               
               {/* Massive Review Block with NLP */}
               <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', padding: '32px', border: '1px solid var(--semantic-error-border)', position: 'relative', overflow: 'hidden' }}>
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '100%', backgroundColor: 'var(--semantic-error-text)' }} />
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                     {renderStars(1.0, true)}
                     <div style={{ textAlign: 'right' }}>
                        <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '600', marginBottom: '4px' }}>NLP Sentiment AI</span>
                        <span style={{ padding: '4px 8px', borderRadius: '4px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', fontSize: '12px', fontWeight: '700' }}>Highly Negative (0.12)</span>
                     </div>
                  </div>

                  <p style={{ fontSize: '16px', lineHeight: '1.6', color: 'var(--text-main)', margin: '0 0 24px 0', fontFamily: 'serif' }}>
                     "Driver arrived extremely late without answering the phone for 4 hours. When he finally showed up, he was entirely unprofessional and demanded extra money for fuel before even starting the ignition. Pathetic service."
                  </p>

                  <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                     <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Language: <strong>English</strong></div>
                     <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Length: <strong>214 chars</strong></div>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Auto-Extracted Tags:</span>
                        <span style={{ padding: '2px 8px', backgroundColor: '#FEE2E2', color: '#991B1B', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Late Arrival</span>
                        <span style={{ padding: '2px 8px', backgroundColor: '#FEE2E2', color: '#991B1B', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Extortion</span>
                     </div>
                  </div>
               </div>

               {/* Entities Split Data */}
               <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                  <div style={{ backgroundColor: 'var(--bg-color)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)' }}>
                     <h3 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Written By (Reviewer)</h3>
                     <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--primary-blue)', margin: '0 0 4px', cursor: 'pointer' }}>Alpha Logistics</p>
                     <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: '0 0 16px' }}>+91 9876543210 <span style={{ color: 'var(--text-muted)'}}>• Company</span></p>
                     
                     <div style={{ borderTop: '1px dashed var(--border-medium)', paddingTop: '12px' }}>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 4px' }}>Historical Bias Check:</p>
                        <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: 0 }}>Average rating given to others: <strong>3.8 / 5.0</strong></p>
                     </div>
                  </div>
                  
                  <div style={{ backgroundColor: 'var(--bg-color)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)' }}>
                     <h3 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Received By (Reviewed Entity)</h3>
                     <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--primary-blue)', margin: '0 0 4px', cursor: 'pointer' }}>Ramesh Patel</p>
                     <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: '0 0 16px' }}>+91 9123456789 <span style={{ color: 'var(--text-muted)'}}>• Driver</span></p>
                     
                     <div style={{ borderTop: '1px dashed var(--border-medium)', paddingTop: '12px' }}>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 4px' }}>Current Performance:</p>
                        <p style={{ fontSize: '13px', color: 'var(--semantic-error-text)', margin: 0, fontWeight: '600' }}>Overall rating dropping (2.8/5.0)</p>
                     </div>
                  </div>
               </div>
            </div>

            {/* Sidebar Data */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
               
               {/* Trip Context Card */}
               <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={16}/> Underlying Trip Context</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Trip ID</span>
                        <strong style={{ color: 'var(--primary-blue)', cursor: 'pointer' }}>TRP-8104</strong>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Route</span>
                        <strong style={{ color: 'var(--text-main)' }}>Mumbai → Pune</strong>
                     </div>
                     <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-light)' }} />
                     <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>On-Time Delivery?</span>
                        <strong style={{ color: 'var(--semantic-error-text)' }}>No (Delay: 6hr)</strong>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Open Disputes?</span>
                        <strong style={{ color: 'var(--semantic-warning-text)' }}>Yes (1 active payment gap)</strong>
                     </div>
                  </div>
               </div>

               {/* Moderation History */}
               <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 16px' }}>Moderation Trajectory</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
                     <div style={{ width: '2px', backgroundColor: 'var(--border-medium)', position: 'absolute', top: '8px', bottom: '8px', left: '11px', zIndex: 0 }} />
                     
                     <div style={{ display: 'flex', gap: '12px', zIndex: 1, position: 'relative' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--semantic-warning-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Flag size={12} color="var(--semantic-warning-text)"/></div>
                        <div>
                           <p style={{ margin: '0 0 2px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Flagged for Review</p>
                           <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>15 Mar, 09:12 AM by Auto-System</p>
                           <p style={{ margin: '4px 0 0', fontSize: '12px', color: 'var(--semantic-warning-text)' }}>Reason: Extortion mentioned.</p>
                        </div>
                     </div>
                     <div style={{ display: 'flex', gap: '12px', zIndex: 1, position: 'relative' }}>
                        <div style={{ width: '24px', height: '24px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><MessageSquare size={12} color="var(--text-main)"/></div>
                        <div>
                           <p style={{ margin: '0 0 2px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Original Submission</p>
                           <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>14 Mar, 12:45 PM by Company</p>
                        </div>
                     </div>
                  </div>
               </div>
            </div>
         </div>
      </div>

      {/* Admin Action Footer (Sticky) */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)', zIndex: 10 }}>
         
         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={16}/> Contact Reviewer
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Edit3 size={16}/> Edit/Redact Offensive Words
            </button>
         </div>

         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <CornerUpLeft size={16}/> Dismiss Flag
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Add Internal Content Note
            </button>
            <button style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--semantic-error-bg)', border: '1px solid var(--semantic-error-border)', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <EyeOff size={16}/> Hide Review from Profile
            </button>
         </div>
      </div>

    </div>
  );
};

export default RatingsDetailView;
