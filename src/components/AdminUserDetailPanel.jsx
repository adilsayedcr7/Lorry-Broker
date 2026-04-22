import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  X, UserCircle, Shield, Key, Activity, Mail, Clock, ShieldAlert,
  Save, AlertTriangle, UserX, Lock, Unlock, LogOut, CheckCircle2, History,
  Plus, ArrowRight, Trash2
} from 'lucide-react';

export default function AdminUserDetailPanel({ user, roles, currentUserRole, onClose }) {
  const [activeTab, setActiveTab] = useState('profile');
  const [profileData, setProfileData] = useState({ ...user, sessionTimeout: '60' });

  const curRole = currentUserRole?.toLowerCase();
  const targetRole = user?.role;

  const isSuperAdmin = curRole === 'super admin';
  const isAdmin = curRole === 'admin';
  const targetIsLower = isAdmin && ['Finance', 'Help Desk'].includes(targetRole);
  const canEdit = isSuperAdmin || targetIsLower;
  
  // Password Data
  const [pwdData, setPwdData] = useState({ newPwd: '', confirmPwd: '', forceNext: true, notify: true, reason: '' });
  const [showPwd, setShowPwd] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  if (!user) return null;

  const roleColors = { 'Super Admin': '#8b5cf6', 'Admin': '#3b82f6', 'Manager': '#10b981', 'Finance': '#eab308', 'Help Desk': '#ef4444' };
  const rColor = roleColors[user.role] || 'var(--primary-blue)';
  const initials = user.firstName[0] + user.lastName[0];

  const pwMeetsLength = pwdData.newPwd.length >= 8;
  const pwHasUpperRow = /[A-Z]/.test(pwdData.newPwd);
  const pwHasNumSpec = /[0-9!@#$%^&*]/.test(pwdData.newPwd);
  const pwMatch = pwdData.newPwd === pwdData.confirmPwd && pwdData.newPwd !== '';

  const renderProfileTab = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px' }}>
      <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Identity & Role Configuration</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Full Name</label>
            <input type="text" value={profileData.name} onChange={e=>setProfileData({...profileData, name: e.target.value})} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }}/>
         </div>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Email Address</label>
            <input type="email" value={profileData.email} onChange={e=>setProfileData({...profileData, email: e.target.value})} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }}/>
         </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>System Role Assign</label>
            <select value={profileData.role} onChange={e=>setProfileData({...profileData, role: e.target.value})} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }}>
              {roles.map(r => <option key={r.id}>{r.role}</option>)}
            </select>
         </div>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Session Timeout Override</label>
            <select value={profileData.sessionTimeout} onChange={e=>setProfileData({...profileData, sessionTimeout: e.target.value})} style={{ padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }}>
              <option value="15">15 Minutes</option>
              <option value="30">30 Minutes</option>
              <option value="60">60 Minutes</option>
              <option value="120">2 Hours</option>
            </select>
         </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '12px' }}>
         <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px', cursor: 'pointer' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
               <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Account Active</span>
               <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Toggle to deactivate account instantly</span>
            </div>
            <input type="checkbox" checked={profileData.status === 'Active'} onChange={e => setProfileData({...profileData, status: e.target.checked ? 'Active' : 'Inactive'})} style={{ accentColor: 'var(--primary-blue)' }} />
         </label>

         <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px', cursor: 'pointer' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
               <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Enforce 2FA</span>
               <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Platform default is enforced</span>
            </div>
            <input type="checkbox" checked={profileData.mfaEnabled} onChange={e => setProfileData({...profileData, mfaEnabled: e.target.checked})} style={{ accentColor: 'var(--primary-blue)' }} />
         </label>
      </div>

      {!canEdit && (
        <div style={{ margin: '0 24px', padding: '10px 14px', backgroundColor: 'var(--semantic-warning-bg)', border: '1px solid var(--semantic-warning-border)', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <ShieldAlert size={16} color="var(--semantic-warning-text)" />
          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--semantic-warning-text)' }}>Read-Only Pattern: You do not have permission to modify higher or equal tier accounts.</span>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
         <button onClick={onClose} style={{ padding: '10px 16px', borderRadius: '6px', border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-main)', cursor: 'pointer' }}>{canEdit ? 'Discard' : 'Close'}</button>
         {canEdit && <button style={{ padding: '10px 24px', borderRadius: '6px', border: 'none', background: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '600', cursor: 'pointer' }}><Save size={16}/> Save Changes</button>}
      </div>
    </div>
  );

  const renderPasswordTab = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-medium)' }}>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Current Password Status</span>
            <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>Last changed on <strong>Feb 10, 2025</strong> by <strong>Self</strong></span>
         </div>
         {user.pwResetStatus === 'Forced Pending' && (
            <span style={{ fontSize: '12px', fontWeight: '600', backgroundColor: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', padding: '4px 8px', borderRadius: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
               <AlertTriangle size={14}/> Force Reset Pending
            </span>
         )}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px', border: '1px solid var(--border-medium)', borderRadius: '8px', backgroundColor: 'var(--card-bg)' }}>
         <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Administrative Password Override</h4>
         <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
               <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>New Password</label>
               <input type="password" value={pwdData.newPwd} onChange={e=>setPwdData({...pwdData, newPwd: e.target.value})} style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }}/>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
               <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Confirm New Password</label>
               <input type="password" value={pwdData.confirmPwd} onChange={e=>setPwdData({...pwdData, confirmPwd: e.target.value})} style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }}/>
            </div>
         </div>
         <div style={{ display: 'flex', gap: '16px', fontSize: '11px', fontWeight: '600' }}>
            <span style={{ color: pwMeetsLength ? 'var(--semantic-success-text)' : 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> 8+ Chars</span>
            <span style={{ color: pwHasUpperRow ? 'var(--semantic-success-text)' : 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> Upper/Lower</span>
            <span style={{ color: pwHasNumSpec ? 'var(--semantic-success-text)' : 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> Num/Special</span>
            <span style={{ color: pwMatch && pwdData.newPwd ? 'var(--semantic-success-text)' : 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> Matching</span>
         </div>
         <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Reason for override (Audit Log)</label>
            <input type="text" value={pwdData.reason} onChange={e=>setPwdData({...pwdData, reason: e.target.value})} placeholder="e.g. User lost authenticator..." style={{ padding: '10px 14px', borderRadius: '6px', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }}/>
         </div>
         <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '12px', color: 'var(--text-main)' }}>
               <input type="checkbox" checked={pwdData.forceNext} onChange={e=>setPwdData({...pwdData, forceNext: e.target.checked})} style={{ accentColor: 'var(--primary-blue)' }}/>
               Force User to Reset on Login
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', fontSize: '12px', color: 'var(--text-main)' }}>
               <input type="checkbox" checked={pwdData.notify} onChange={e=>setPwdData({...pwdData, notify: e.target.checked})} style={{ accentColor: 'var(--primary-blue)' }}/>
               Notify via Email
            </label>
         </div>
         <div style={{ display: 'flex', mt: 2, gap: '12px' }}>
            <button disabled={!canEdit || !pwMatch || !pwMeetsLength} style={{ padding: '10px 16px', borderRadius: '6px', border: 'none', background: 'var(--primary-blue)', color: 'white', fontWeight: '600', opacity: (!canEdit || !pwMatch || !pwMeetsLength) ? 0.5 : 1, cursor: (!canEdit || !pwMatch || !pwMeetsLength) ? 'not-allowed' : 'pointer' }}>{canEdit ? 'Set New Password' : 'Action Restricted'}</button>
         </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
         <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><History size={16}/> Password Change History</h4>
         <div style={{ padding: '16px', border: '1px solid var(--border-medium)', borderRadius: '8px', backgroundColor: 'var(--card-bg)', fontSize: '12px', color: 'var(--text-muted)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingBottom: '8px', borderBottom: '1px solid var(--border-light)' }}>
               <span>Feb 10, 2025 • 14:22 PM</span>
               <span>Changed by <strong>Self</strong></span>
               <span>IP: 192.168.1.1</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '8px' }}>
               <span>Jan 10, 2025 • 09:00 AM</span>
               <span>Created by <strong>System</strong></span>
               <span>IP: 10.0.0.4</span>
            </div>
         </div>
      </div>

    </div>
  );

  const renderPermissionsTab = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px' }}>
      <div style={{ padding: '16px', backgroundColor: 'var(--primary-light)', border: '1px solid var(--primary-blue)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
         <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)', textTransform: 'uppercase' }}>Inherited Role</span>
         <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>{user.role}</span>
            <button style={{ background: 'none', border: 'none', color: 'var(--primary-blue)', fontWeight: '600', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>View Full Matrix <ArrowRight size={12}/></button>
         </div>
         <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-main)', opacity: 0.8 }}>Permissions are globally managed via the master RBAC matrix. Individual overrides can be applied below.</p>
      </div>

      <div>
         <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Local Custom Overrides</h4>
         <div style={{ padding: '48px', display: 'flex', flexDirection: 'column', alignItems: 'center', border: '1px dashed var(--border-medium)', borderRadius: '8px', gap: '12px' }}>
            <ShieldAlert size={32} color="var(--text-lighter)" />
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>No local overrides present.</span>
            <button style={{ padding: '8px 16px', border: '1px solid var(--border-medium)', borderRadius: '6px', background: 'var(--card-bg)', color: 'var(--text-main)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px' }}><Plus size={14}/> Add Custom Rule Override</button>
         </div>
      </div>
    </div>
  );

  const renderActivityTab = () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '24px' }}>
       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Recent Activity Log (Last 50)</h3>
         <button style={{ padding: '6px 12px', border: '1px solid var(--border-medium)', borderRadius: '6px', background: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600' }}>Export Log</button>
       </div>
       
       <div style={{ border: '1px solid var(--border-medium)', borderRadius: '8px', overflow: 'hidden' }}>
         <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
               <tr>
                  <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)' }}>DATE & TIME</th>
                  <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)' }}>STATUS</th>
                  <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)' }}>IP / DEVICE</th>
               </tr>
            </thead>
            <tbody>
               <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-main)' }}>Mar 24, 15:30:12</td>
                  <td style={{ padding: '12px 16px' }}><span style={{ backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', padding: '2px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Success</span></td>
                  <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>132.44.2.1 • Mac Chrome</td>
               </tr>
               <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-main)' }}>Mar 22, 09:12:00</td>
                  <td style={{ padding: '12px 16px' }}><span style={{ backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', padding: '2px 6px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>Failed (MFA)</span></td>
                  <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>192.168.1.14 • iOS Safari</td>
               </tr>
            </tbody>
         </table>
       </div>
    </div>
  );

  const portalContent = (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10000, display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)', animation: 'modalFadeIn 0.2s ease-out' }} onClick={onClose} />
      
      <div style={{ width: '850px', backgroundColor: 'var(--bg-color)', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 24px rgba(0,0,0,0.15)', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        
        {/* Profile Header Block */}
        <div style={{ padding: '24px 32px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', backgroundColor: 'var(--card-bg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
             <div style={{ width: '64px', height: '64px', borderRadius: '16px', backgroundColor: `${rColor}20`, color: rColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: '700' }}>
               {initials}
             </div>
             <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                   <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{user.name}</h2>
                   <span style={{ fontSize: '11px', fontWeight: '700', padding: '4px 8px', borderRadius: '4px', backgroundColor: `${rColor}15`, color: rColor, border: `1px solid ${rColor}40` }}>{user.role}</span>
                   {user.status === 'Locked' && <span style={{ fontSize: '11px', fontWeight: '700', padding: '4px 8px', borderRadius: '4px', backgroundColor: `var(--semantic-error-bg)`, color: 'var(--semantic-error-text)' }}>Account Locked</span>}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px', fontSize: '13px', color: 'var(--text-muted)' }}>
                   <span>@{user.username}</span>
                   <span style={{ color: 'var(--border-medium)' }}>|</span>
                   <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Mail size={14}/> {user.email}</span>
                </div>
             </div>
          </div>
          <button onClick={onClose} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} />
          </button>
        </div>

        {/* Global Record Metrics */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', backgroundColor: 'var(--border-light)', borderBottom: '1px solid var(--border-medium)', gap: '1px' }}>
           <div style={{ padding: '16px 24px', backgroundColor: 'var(--card-bg)' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Created Date</span>
              <div style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600', marginTop: '4px' }}>{user.createdDate}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-lighter)', marginTop: '2px' }}>by {user.createdBy}</div>
           </div>
           <div style={{ padding: '16px 24px', backgroundColor: 'var(--card-bg)' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Last Login</span>
              <div style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600', marginTop: '4px' }}>{user.lastLogin}</div>
              <div style={{ fontSize: '11px', color: 'var(--text-lighter)', marginTop: '2px' }}>IP: 192.168.1.1</div>
           </div>
           <div style={{ padding: '16px 24px', backgroundColor: 'var(--card-bg)' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Dormancy</span>
              <div style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600', marginTop: '4px' }}>{user.daysDormant} Days</div>
              <div style={{ fontSize: '11px', color: 'var(--text-lighter)', marginTop: '2px' }}>Since last activity</div>
           </div>
           <div style={{ padding: '16px 24px', backgroundColor: 'var(--card-bg)' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase' }}>Total Logins</span>
              <div style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600', marginTop: '4px' }}>142</div>
              <div style={{ fontSize: '11px', color: 'var(--text-lighter)', marginTop: '2px' }}>All-time count</div>
           </div>
        </div>

        {/* Tab Navigation */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-medium)', padding: '0 24px', backgroundColor: 'var(--bg-color)' }}>
           {[
             { id: 'profile', label: 'Profile & Settings', icon: <UserCircle size={16}/> },
             { id: 'password', label: 'Password Mgmt', icon: <Key size={16}/> },
             { id: 'perms', label: 'Module Access Overrides', icon: <Shield size={16}/> },
             { id: 'activity', label: 'Activity Logs', icon: <Activity size={16}/> }
           ].map(tab => (
             <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: '8px', border: 'none', borderBottom: activeTab === tab.id ? '2px solid var(--primary-blue)' : '2px solid transparent', backgroundColor: 'transparent', color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', marginBottom: '-1px' }}>
                {tab.icon} {tab.label}
             </button>
           ))}
        </div>

        {/* Tab Body */}
        <div style={{ flex: 1, overflowY: 'auto', backgroundColor: 'var(--bg-color)' }}>
           {activeTab === 'profile' && renderProfileTab()}
           {activeTab === 'password' && renderPasswordTab()}
           {activeTab === 'perms' && renderPermissionsTab()}
           {activeTab === 'activity' && renderActivityTab()}
        </div>

        {/* Admin Footer Actions */}
        <div style={{ padding: '24px', backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
           <div style={{ display: 'flex', gap: '12px' }}>
              <button disabled={!canEdit} style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: canEdit ? 'var(--semantic-error-bg)' : 'var(--bg-color)', color: canEdit ? 'var(--semantic-error-text)' : 'var(--text-lighter)', border: canEdit ? 'none' : '1px solid var(--border-medium)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', cursor: canEdit ? 'pointer' : 'not-allowed' }}><Trash2 size={16}/> Delete Profile</button>
              <button disabled={!canEdit} style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', color: canEdit ? 'var(--semantic-error-text)' : 'var(--text-lighter)', border: '1px solid var(--border-medium)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '8px', cursor: canEdit ? 'pointer' : 'not-allowed' }}>{user.status === 'Locked' ? <><Unlock size={16}/> Unlock Account</> : <><Lock size={16}/> Lock Account</>}</button>
           </div>
           <button disabled={!canEdit} style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: canEdit ? 'var(--text-main)' : 'var(--text-lighter)', fontSize: '14px', fontWeight: '600', cursor: canEdit ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: '8px' }}><LogOut size={16}/> Revoke All Sessions</button>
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
