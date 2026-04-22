import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, UserPlus, Eye, EyeOff, Shield, Mail, Activity, CheckCircle2, ShieldAlert } from 'lucide-react';

export default function AddAdminUserPanel({ onClose, availableRoles, onSubmit }) {
  const [formData, setFormData] = useState({
    fullName: '', username: '', email: '', roleId: '', password: '', confirmPassword: '',
    forcePasswordChange: true, accountStatus: 'Active', mfaEnforce: true,
    sendWelcomeEmail: true, notes: ''
  });
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handleEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'unset';
    };
  }, [onClose]);

  const pwMeetsLength = formData.password.length >= 8;
  const pwHasUpperRow = /[A-Z]/.test(formData.password);
  const pwHasNumSpec = /[0-9!@#$%^&*]/.test(formData.password);
  const pwMatch = formData.password === formData.confirmPassword && formData.password !== '';

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!pwMatch || !pwMeetsLength) return;
    onSubmit(formData);
  };

  const portalContent = (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 10000, display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)', animation: 'modalFadeIn 0.2s ease-out' }} onClick={onClose} />
      
      <div style={{ width: '540px', backgroundColor: 'var(--bg-color)', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 24px rgba(0,0,0,0.15)', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <UserPlus size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Create User Account</h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Provision a new administrative identity</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={18} />
          </button>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Full Legal Name <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
              <input type="text" value={formData.fullName} onChange={e => setFormData({...formData, fullName: e.target.value})} placeholder="e.g. Rahul Sharma" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none' }} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Username (Login ID) <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
              <input type="text" value={formData.username} onChange={e => setFormData({...formData, username: e.target.value})} placeholder="e.g. rahul_admin" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none' }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Corporate Email Address <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
            <input type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} placeholder="rahul@ziptruck.com" style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none' }} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Assigned Role <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
                <select value={formData.roleId} onChange={e => setFormData({...formData, roleId: e.target.value})} style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none' }}>
                   <option value="" disabled>Select access tier...</option>
                   {availableRoles.map(r => <option key={r.id} value={r.id}>{r.role}</option>)}
                </select>
             </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Initial Account Status <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
                <select value={formData.accountStatus} onChange={e => setFormData({...formData, accountStatus: e.target.value})} style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none' }}>
                   <option>Active</option><option>Inactive</option>
                </select>
             </div>
          </div>

          {/* Password Matrix */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', padding: '16px', border: '1px solid var(--border-medium)', borderRadius: '8px', backgroundColor: 'var(--card-bg)' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-main)' }}>
                <ShieldAlert size={16} color="var(--primary-blue)" /> <span style={{ fontSize: '14px', fontWeight: '600' }}>Authentication Provisioning</span>
             </div>
             
             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                   <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Temporary Password <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
                   <div style={{ position: 'relative' }}>
                      <input type={showPassword ? "text" : "password"} value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} style={{ width: '100%', boxSizing: 'border-box', padding: '10px 36px 10px 12px', borderRadius: '6px', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '13px', outline: 'none' }} />
                      <button onClick={() => setShowPassword(!showPassword)} style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}>
                         {showPassword ? <EyeOff size={14} /> : <Eye size={14} />}
                      </button>
                   </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                   <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Confirm Password <span style={{ color: 'var(--semantic-error-text)' }}>*</span></label>
                   <input type={showPassword ? "text" : "password"} value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} style={{ width: '100%', boxSizing: 'border-box', padding: '10px 12px', borderRadius: '6px', border: formData.confirmPassword && !pwMatch ? '1px solid var(--semantic-error-border)' : '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '13px', outline: 'none' }} />
                </div>
             </div>

             <div style={{ display: 'flex', gap: '16px', fontSize: '11px', fontWeight: '600' }}>
               <span style={{ color: pwMeetsLength ? 'var(--semantic-success-text)' : 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> 8+ Chars</span>
               <span style={{ color: pwHasUpperRow ? 'var(--semantic-success-text)' : 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> Upper/Lower</span>
               <span style={{ color: pwHasNumSpec ? 'var(--semantic-success-text)' : 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> Num/Special</span>
               <span style={{ color: pwMatch && formData.password ? 'var(--semantic-success-text)' : 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> Matching</span>
             </div>
             
             <label style={{ display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', marginTop: '4px' }}>
               <input type="checkbox" checked={formData.forcePasswordChange} disabled style={{ accentColor: 'var(--primary-blue)' }} />
               <span style={{ fontSize: '12px', color: 'var(--text-main)', opacity: 0.8 }}>Force Password Change on First Login (System Enforced)</span>
             </label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
             <label style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={formData.mfaEnforce} onChange={e => setFormData({...formData, mfaEnforce: e.target.checked})} style={{ marginTop: '2px', accentColor: 'var(--primary-blue)' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                   <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Enforce Two-Factor Authentication (2FA)</span>
                   <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Require an OTP via email/authenticator on every login</span>
                </div>
             </label>
             <label style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', padding: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px', cursor: 'pointer' }}>
                <input type="checkbox" checked={formData.sendWelcomeEmail} onChange={e => setFormData({...formData, sendWelcomeEmail: e.target.checked})} style={{ marginTop: '2px', accentColor: 'var(--primary-blue)' }} />
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                   <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Send Welcome Email</span>
                   <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Dispatches system link and temporary password securely</span>
                </div>
             </label>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Notes / Internal Audit Reason</label>
            <textarea value={formData.notes} onChange={e => setFormData({...formData, notes: e.target.value})} placeholder="e.g. Requested by HR for new operations hire..." style={{ padding: '12px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', outline: 'none', height: '80px', resize: 'vertical' }} />
          </div>

        </div>

        <div style={{ padding: '24px', borderTop: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', display: 'flex', gap: '12px' }}>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
          <button onClick={handleSubmit} disabled={!pwMatch || !pwMeetsLength} style={{ flex: 2, padding: '12px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '14px', fontWeight: '600', cursor: (!pwMatch || !pwMeetsLength) ? 'not-allowed' : 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', opacity: (!pwMatch || !pwMeetsLength) ? 0.6 : 1 }}>
             Submit Identity Creation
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
