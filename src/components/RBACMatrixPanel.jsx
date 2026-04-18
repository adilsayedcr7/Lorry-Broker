import React, { useState } from 'react';
import { 
  Shield, Check, X, AlertTriangle, Save, RefreshCcw, Eye, ShieldAlert,
  ChevronDown, ChevronRight, Lock, History
} from 'lucide-react';

const MODULES = [
  { id: 'dashboard', name: 'Dashboard' },
  { id: 'entity', name: 'Entity Management', subModules: ['Transporters', 'Shippers', 'Drivers', 'Vehicles'] },
  { id: 'operations', name: 'Operations', subModules: ['Live Tracking', 'Load Monitoring'] },
  { id: 'finance', name: 'Finance & Payments', subModules: ['Wallets', 'Transactions', 'Refunds & Adjustments', 'Payouts'] },
  { id: 'kyc', name: 'Compliance & KYC', subModules: ['Identity Verification', 'Vehicle Docs', 'Bank Approvals'] },
  { id: 'risk', name: 'Risk Monitoring', subModules: ['Fraud Flags', 'Exceptions Log'] },
  { id: 'reviews', name: 'Reviews & Reputation', subModules: ['Ratings', 'Disputes', 'Appeals'] },
  { id: 'analytics', name: 'Analytics & Reports', subModules: ['Analytics Dashboard', 'System Performance', 'Generated Reports'] }
];

export default function RBACMatrixPanel({ roles }) {
  const editableRoles = roles.filter(r => r.role !== 'Super Admin');
  const [activeRole, setActiveRole] = useState(editableRoles.length > 0 ? editableRoles[0].role : '');
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [expandedModules, setExpandedModules] = useState(['kyc', 'finance']); // some expanded by default

  const toggleModule = (modId) => {
    setExpandedModules(prev => prev.includes(modId) ? prev.filter(m => m !== modId) : [...prev, modId]);
  };

  const handleMarkChanged = () => {
    if (!hasUnsavedChanges) setHasUnsavedChanges(true);
  };

  const currentRoleObj = roles.find(r => r.role === activeRole) || editableRoles[0];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, height: '100%' }}>
      
      {/* RBAC Header */}
      <div style={{ padding: '24px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
         <div>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Role Permissions (RBAC)</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Configure module access and action permissions per admin role</p>
         </div>
         <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            {hasUnsavedChanges && <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--semantic-warning-text)', display: 'flex', alignItems: 'center', gap: '6px' }}><AlertTriangle size={14}/> Unsaved Changes</span>}
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
               <RefreshCcw size={16} /> Reset Default
            </button>
            <button onClick={() => setHasUnsavedChanges(false)} style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', opacity: hasUnsavedChanges ? 1 : 0.6 }}>
               <Save size={16} /> Save Changes All Roles
            </button>
         </div>
      </div>

      <div style={{ display: 'flex', flex: 1, minHeight: 0 }}>
         {/* Role Select Sidebar */}
         <div style={{ width: '240px', backgroundColor: 'var(--card-bg)', borderRight: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>
               <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Select Target Role</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
               {editableRoles.map(r => (
                  <button key={r.id} onClick={() => setActiveRole(r.role)} style={{ padding: '16px', border: 'none', backgroundColor: activeRole === r.role ? 'var(--primary-light)' : 'transparent', color: activeRole === r.role ? 'var(--primary-blue)' : 'var(--text-main)', fontSize: '14px', fontWeight: activeRole === r.role ? '600' : '500', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', borderLeft: activeRole === r.role ? '3px solid var(--primary-blue)' : '3px solid transparent' }}>
                     {r.role}
                     <ChevronRight size={16} color={activeRole === r.role ? 'var(--primary-blue)' : 'var(--text-muted)'} />
                  </button>
               ))}
               <div style={{ padding: '16px', marginTop: 'auto', display: 'flex', alignItems: 'flex-start', gap: '12px', backgroundColor: 'var(--bg-color)' }}>
                  <ShieldAlert size={16} color="var(--text-muted)" style={{ marginTop: '2px' }}/>
                  <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)', lineHeight: 1.5 }}><strong>Super Admin</strong> is excluded from this matrix as it retains hardcoded Root Access to all platform modules.</p>
               </div>
            </div>
         </div>

         {/* Permission Matrix Content */}
         <div style={{ flex: 1, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', overflowY: 'auto' }}>
            
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)' }}>
               <div>
                  <h4 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><Shield size={18}/> Access Matrix: {currentRoleObj.role}</h4>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>{currentRoleObj.description}</p>
               </div>
               <button style={{ padding: '8px 16px', borderRadius: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Eye size={14}/> Simulation Preview</button>
            </div>

            <div style={{ padding: '24px' }}>
               <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', overflow: 'hidden' }}>
                  <thead style={{ backgroundColor: 'var(--border-light)', borderBottom: '1px solid var(--border-medium)' }}>
                     <tr>
                        <th style={{ padding: '16px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Module Hierarchy</th>
                        <th style={{ padding: '16px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', width: '200px' }}>Global Access Level</th>
                        <th style={{ padding: '16px', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Data Sensitivity</th>
                     </tr>
                  </thead>
                  <tbody>
                     {MODULES.map((mod, idx) => {
                        const isExpanded = expandedModules.includes(mod.id);
                        return (
                           <React.Fragment key={mod.id}>
                              <tr style={{ borderBottom: isExpanded ? 'none' : '1px solid var(--border-light)', backgroundColor: isExpanded ? 'rgba(0,0,0,0.02)' : 'transparent' }}>
                                 <td style={{ padding: '16px' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                       {mod.subModules ? (
                                          <button onClick={() => toggleModule(mod.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', padding: 0 }}>
                                             {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                                          </button>
                                       ) : <div style={{ width: '16px' }} />}
                                       <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{mod.name}</span>
                                    </div>
                                 </td>
                                 <td style={{ padding: '16px' }}>
                                    <select onChange={handleMarkChanged} style={{ width: '100%', padding: '8px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', outline: 'none' }}>
                                       <option>No Access</option>
                                       <option>Read Only</option>
                                       <option>Modify</option>
                                       <option>Full Access (Destructive)</option>
                                    </select>
                                 </td>
                                 <td style={{ padding: '16px' }}>
                                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                                       <input type="checkbox" onChange={handleMarkChanged} style={{ accentColor: 'var(--primary-blue)' }}/>
                                       <span style={{ fontSize: '12px', color: 'var(--text-main)' }}>Mask PII / Bank Data</span>
                                    </label>
                                 </td>
                              </tr>
                              {isExpanded && mod.subModules && (
                                 <tr style={{ borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)' }}>
                                    <td colSpan="3" style={{ padding: '16px 24px 24px 44px' }}>
                                       <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
                                          {mod.subModules.map((sub, sidx) => (
                                             <div key={sidx} style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>
                                                   <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{sub}</span>
                                                   <label className="toggle-switch">
                                                      <input type="checkbox" defaultChecked onChange={handleMarkChanged} style={{ accentColor: 'var(--primary-blue)' }}/>
                                                   </label>
                                                </div>
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                                   {['View', 'Approve/Reject', 'Export', 'Delete'].map(act => (
                                                      <label key={act} style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                                         <input type="checkbox" defaultChecked={act !== 'Delete'} onChange={handleMarkChanged} />
                                                         <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{act}</span>
                                                      </label>
                                                   ))}
                                                </div>
                                             </div>
                                          ))}
                                       </div>
                                    </td>
                                 </tr>
                              )}
                           </React.Fragment>
                        );
                     })}
                  </tbody>
               </table>

               <div style={{ marginTop: '24px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '20px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}><History size={16}/> RBAC Audit Trail</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-main)' }}>
                        <span><strong>Root Admin</strong> granted "Full Access" on Finance</span>
                        <span style={{ color: 'var(--text-muted)' }}>Yesterday, 14:00 PM</span>
                     </div>
                     <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-main)' }}>
                        <span><strong>System Auto</strong> restricted "Export" on Users & Roles</span>
                        <span style={{ color: 'var(--text-muted)' }}>Mar 10, 09:30 AM</span>
                     </div>
                  </div>
               </div>

            </div>
         </div>
      </div>
    </div>
  );
}
