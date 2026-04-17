import React, { useState } from 'react';
import { ArrowLeft, ShieldAlert, Flag, EyeOff, ShieldBan, MessageSquare, Save, Users, AlertTriangle, ArrowRight, CornerUpLeft } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const FlagDetail = () => {
   const [decision, setDecision] = useState('');
   return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', padding: '24px 32px' }}>
         
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '32px' }}>
            
            {/* Target Content Overview */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
               <div style={{ backgroundColor: 'var(--semantic-error-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--semantic-error-border)' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'var(--semantic-error-text)', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase' }}><Flag size={16}/> Flag Report Context</h3>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                     <div>
                        <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Flag Reason Category</span>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--semantic-error-text)' }}>Offensive Content</span>
                     </div>
                     <div>
                        <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Flagged By</span>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Auto-Detection AI</span>
                     </div>
                     <div style={{ gridColumn: '1 / -1' }}>
                        <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Flag Log Metadata</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Flagged on 15 Mar 2026. Pending for 2 days.</span>
                     </div>
                  </div>
               </div>

               <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', padding: '32px', border: '1px solid var(--border-medium)', position: 'relative', overflow: 'hidden' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 16px', display: 'flex', alignItems: 'center', gap: '8px' }}><MessageSquare size={16}/> Original Content Being Moderated</h3>
                  <span style={{ display:'block', color: 'var(--semantic-warning-text)', fontWeight: '700', marginBottom: '12px'}}>⭐ 1.0</span>
                  <p style={{ fontSize: '16px', lineHeight: '1.6', color: 'var(--text-main)', margin: '0 0 24px 0', fontFamily: 'serif' }}>
                     "Driver arrived extremely late without answering the phone for 4 hours. When he finally showed up, he was entirely unprofessional and demanded extra money for fuel before even starting the ignition. Pathetic service."
                  </p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Written 14 Mar 2026 for Trip TRP-8104</p>
               </div>
            </div>

            {/* Entity Mapping */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
               <div style={{ backgroundColor: 'var(--bg-color)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)' }}>
                  <h3 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}>Written By (Reviewer)</h3>
                  <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--primary-blue)', margin: '0 0 4px', cursor: 'pointer' }}>Alpha Logistics</p>
                  <div style={{ marginTop: '12px', padding: '12px', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--semantic-error-border)' }}>
                     <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)' }}>Warning: Frequent Flagger</span>
                     <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>This user has submitted 4 flags this week.</span>
                  </div>
               </div>

               {/* Admin Action Decision Block */}
               <div style={{ backgroundColor: 'var(--primary-light)', borderRadius: '12px', padding: '24px', border: '1px solid var(--primary-blue)' }}>
                  <h3 style={{ fontSize: '14px', fontWeight: '800', color: 'var(--primary-blue)', margin: '0 0 16px', textTransform: 'uppercase' }}>Super Admin Decision</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: decision==='hide' ? '2px solid var(--semantic-error-text)' : '1px solid var(--border-medium)', cursor: 'pointer' }}>
                        <input type="radio" name="decision" checked={decision==='hide'} onChange={() => setDecision('hide')} />
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>Hide Review Structure</span>
                     </label>
                     <label style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: decision==='dismiss' ? '2px solid var(--primary-blue)' : '1px solid var(--border-medium)', cursor: 'pointer' }}>
                        <input type="radio" name="decision" checked={decision==='dismiss'} onChange={() => setDecision('dismiss')} />
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>Dismiss Flag (Keep Active)</span>
                     </label>
                  </div>
                  
                  {decision && (
                     <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '12px', animation: 'fadeIn 0.2s' }}>
                        <textarea placeholder={`Mandatory reason for ${decision}...`} style={{ width: '100%', minHeight: '80px', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', outline: 'none' }} />
                        <button style={{ padding: '12px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }}>Finalize Moderation</button>
                     </div>
                  )}
               </div>
            </div>

         </div>
      </div>
   );
};


const BlacklistDetail = () => {
   return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', padding: '24px 32px' }}>
         
         <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr)', gap: '24px' }}>
            
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
               <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}><ShieldBan size={16} style={{display:'inline', verticalAlign:'bottom', marginRight:'6px'}}/> Blacklist Target Profiler</h3>
               <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '24px' }}>
                  <div style={{ flex: 1, backgroundColor: 'var(--bg-color)', padding: '16px', borderRadius: '8px', border: '2px dashed var(--semantic-error-border)', textAlign: 'center' }}>
                     <span style={{ display: 'block', fontSize: '11px', color: 'var(--semantic-error-text)', textTransform: 'uppercase', fontWeight: '700', marginBottom: '4px' }}>Blacklisted Victim</span>
                     <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>Karan Transport</span>
                     <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>Transporter</span>
                  </div>
                  <ArrowLeft size={24} color="var(--border-medium)" />
                  <div style={{ flex: 1, backgroundColor: 'var(--primary-light)', padding: '16px', borderRadius: '8px', border: '1px solid var(--primary-blue)', textAlign: 'center' }}>
                     <span style={{ display: 'block', fontSize: '11px', color: 'var(--primary-blue)', textTransform: 'uppercase', fontWeight: '700', marginBottom: '4px' }}>Initiating User</span>
                     <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--primary-blue)' }}>Alpha Logistics</span>
                     <span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)' }}>Company</span>
                  </div>
               </div>

               <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Scope</span>
                     <strong style={{ color: 'var(--text-main)', padding: '2px 8px', backgroundColor: 'var(--semantic-warning-bg)', borderRadius: '6px' }}>Entity-Level Block</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Reason Type</span>
                     <strong style={{ color: 'var(--semantic-error-text)' }}>Fraud / Severe Misconduct</strong>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                     <span style={{ color: 'var(--text-muted)' }}>Duration Active</span>
                     <strong style={{ color: 'var(--text-main)' }}>47 Days (Since 01 Mar 2026)</strong>
                  </div>
               </div>
            </div>

            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
               <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 16px', textTransform: 'uppercase' }}><Users size={16} style={{display:'inline', verticalAlign:'bottom', marginRight:'6px'}}/> Before Blacklist Relationship</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                     <div>
                        <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--primary-blue)', display: 'block' }}>24</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight:'600' }}>Total Trips Shared</span>
                     </div>
                     <div style={{ textAlign: 'right' }}>
                        <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px' }}>Avg Exchange Rating</span>
                        <span style={{ padding: '4px 8px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', borderRadius: '4px', fontSize: '12px', fontWeight: '700' }}>⭐ 2.1 Bias</span>
                     </div>
                  </div>
                  
                  <div style={{ padding: '16px', backgroundColor: 'var(--semantic-warning-bg)', borderRadius: '8px', border: '1px solid var(--semantic-warning-border)' }}>
                     <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--semantic-warning-text)', margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: '6px' }}><AlertTriangle size={14}/> Impact of Block</h4>
                     <p style={{ fontSize: '13px', color: 'var(--semantic-warning-text)', margin: '0 0 8px' }}>Immediately upon blacklisting, <strong>12 Future Load Boards</strong> posted by Alpha Logistics were permanently hidden from Karan Transport.</p>
                     <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>There were 0 active trips running between them at the exact time of the block.</p>
                  </div>
               </div>
            </div>

         </div>

         {/* Blacklist History Table */}
         <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
               <tr>
                  {['Ban History Entry', 'Details', 'Action Admin'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}
               </tr>
               </thead>
               <tbody>
                  <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)', fontWeight:'600' }}>Initial Setup Block</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>Alpha Logistics triggered the entity level block natively within the App.</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--primary-blue)' }}>System</td>
                  </tr>
               </tbody>
            </table>
         </div>
      </div>
   );
};

const ModerationDetailView = ({ onBack }) => {
  const { search } = useLocation();
  const searchParams = new URLSearchParams(search);
  const type = searchParams.get('type') || 'flag';
  const id = searchParams.get('id') || 'Unknown ID';

  const isFlag = type === 'flag';

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100%', position: 'relative' }}>
      
      {/* Header */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', padding: '24px 32px', display: 'flex', gap: '20px', flexShrink: 0, zIndex: 10, alignItems: 'center' }}>
          <button onClick={onBack} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowLeft size={16} color="var(--text-main)" />
          </button>
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
              {isFlag ? 'Resolve Content Flag' : 'Blacklist Protocol Engine'}
              <span style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)', borderRadius: '4px', textTransform: 'uppercase', border: '1px solid var(--border-medium)' }}>{id}</span>
            </h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0, display: 'flex', gap: '8px', alignItems: 'center' }}>
               {isFlag ? 'Moderating a user-reported review for policy violations.' : 'Forensic analysis of a localized user ban infrastructure.'}
            </p>
          </div>
      </div>

      <div style={{ flex: 1, overflow: 'auto' }}>
         {isFlag ? <FlagDetail /> : <BlacklistDetail />}
      </div>

      {/* Extreme Contextual Action Footer (Sticky) */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)', zIndex: 10 }}>
         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Add Internal Admin Note
            </button>
         </div>

         <div style={{ display: 'flex', gap: '12px' }}>
            {isFlag ? (
               <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--semantic-error-bg)', border: '1px solid var(--semantic-error-border)', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                 <ShieldAlert size={16}/> Escalate Arbitrage
               </button>
            ) : (
               <>
                  <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                    Lift / Remove Block (With Reason)
                  </button>
                  <button style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--semantic-error-text)', border: 'none', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <ShieldBan size={16}/> Upgrade to Platform-Wide Block
                  </button>
               </>
            )}
         </div>
      </div>

    </div>
  );
};

export default ModerationDetailView;
