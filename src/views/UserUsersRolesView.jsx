import React, { useState } from 'react';
import AddStaffPanel from '../components/AddStaffPanel';
import { 
  Users, Shield, Lock, Search, 
  MoreVertical, Plus, Check, Trash2, ArrowRight
} from 'lucide-react';

const MOCK_CATEGORIES = [
  { id: 'directory', label: 'Staff Directory', icon: <Users size={16} /> },
  { id: 'rbac', label: 'Role Permissions (RBAC)', icon: <Lock size={16} /> },
];

// Staff data — populated from backend. Empty for fresh accounts.
const INITIAL_USERS = [];


const COMPANY_TEMPLATES = [
  { templateId: 'c1', role: 'Logistics Manager', description: 'Can post loads, view bids, and accept drivers.', permissions: ['Post Loads', 'Manage Bids', 'View Analytics', 'Manage Exceptions'] },
  { templateId: 'c2', role: 'Accountant', description: 'Can view ledgers, process payouts, and manage invoices.', permissions: ['View Wallets', 'Process Payouts', 'Manage Invoices', 'View Analytics'] },
  { templateId: 'c3', role: 'Company Admin', description: 'Full access to company settings and users.', permissions: ['Manage Users', 'Manage Billing', 'Full Admin Access'] },
];

const TRANSPORTER_TEMPLATES = [
  { templateId: 't1', role: 'Dispatcher', description: 'Can view trips, assign drivers, and monitor locations.', permissions: ['Manage Trips', 'Assign Drivers', 'View Telematics', 'View Support Tickets'] },
  { templateId: 't2', role: 'Fleet Manager', description: 'Oversees vehicles, maintenance, and compliance.', permissions: ['Manage Vehicles', 'View Telematics', 'Manage Compliance', 'Manage Drivers'] },
  { templateId: 't3', role: 'Transporter Admin', description: 'Full access to transporter settings and operations.', permissions: ['Manage Users', 'Manage Billing', 'Full Admin Access'] },
];

const AVAILABLE_PERMISSIONS = [
  'Manage Trips', 'Assign Drivers', 'View Telematics', 'View Support Tickets',
  'View Wallets', 'Process Payouts', 'Manage Invoices', 'View Analytics',
  'Manage Exceptions', 'View Load Boards', 'Manage KYC', 'Manage Drivers',
  'Post Loads', 'Manage Bids', 'Manage Vehicles', 'Manage Compliance',
  'Manage Users', 'Manage Billing', 'Full Admin Access'
];

const UserUsersRolesView = ({ userRole }) => {
  const isCompany = userRole === 'company';
  const defaultTemplates = isCompany ? COMPANY_TEMPLATES : TRANSPORTER_TEMPLATES;

  const [activeCategory, setActiveCategory] = useState('directory');
  const [roles, setRoles] = useState(defaultTemplates.map(t => ({...t, id: t.templateId}))); // Initially populate with templates for demo
  
  const [isCreatingRole, setIsCreatingRole] = useState(false);
  const [newRole, setNewRole] = useState({ role: '', description: '', permissions: [] });

  const [usersList, setUsersList] = useState(INITIAL_USERS);
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);

  const renderUserTable = () => {
    return (
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Team Member Details</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Assigned Portal Role</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Account Status</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Last Activity</th>
              <th style={{ padding: '16px 24px', width: '40px' }}></th>
            </tr>
          </thead>
          <tbody>
            {usersList.map((user, idx) => (
              <tr key={idx} style={{ 
                borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{user.name}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.id} {user.email && `• ${user.email}`}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--semantic-info-text)', display: 'inline-block', backgroundColor: 'var(--semantic-info-bg)', padding: '4px 10px', borderRadius: '6px' }}>
                    {user.internalRole}
                  </span>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: user.status === 'Active' ? 'rgba(52, 211, 153, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: user.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600' }}>
                    {user.status}
                  </div>
                </td>
                <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)' }}>{user.lastLogin}</td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <button style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)' }}>
                    <MoreVertical size={16} />
                  </button>
                </td>
              </tr>
            ))}
            {usersList.length === 0 && (
              <tr>
                <td colSpan={5} style={{ padding: '60px 20px', textAlign: 'center' }}>
                  <Users size={40} color="var(--border-dark)" style={{ marginBottom: '12px' }} />
                  <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-lighter)', marginBottom: '4px' }}>No team members yet</p>
                  <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Invite users to your workspace to get started</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    );
  };

  const handleCreateRole = () => {
    if (!newRole.role) return;
    setRoles([{ ...newRole, id: 'r' + Date.now() }, ...roles]);
    setNewRole({ role: '', description: '', permissions: [] });
    setIsCreatingRole(false);
  };

  const loadTemplate = (template) => {
    setNewRole({ role: template.role, description: template.description, permissions: [...template.permissions] });
  };

  const renderRBAC = () => (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Informational Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ backgroundColor: 'var(--semantic-info-bg)', border: '1px solid var(--semantic-info-text)', borderRadius: '8px', padding: '16px', display: 'flex', gap: '12px', flex: 1, marginRight: '16px' }}>
          <Shield size={20} color="var(--semantic-info-text)" style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Manage Workspace Roles</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Configure specific roles for your employees to restrict or grant access within your portal.</p>
          </div>
        </div>
        
        {!isCreatingRole && (
          <button 
            onClick={() => setIsCreatingRole(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer' }}
          >
            <Plus size={16} /> Create Role
          </button>
        )}
      </div>

      {isCreatingRole && (
        <div style={{ backgroundColor: 'var(--bg-color)', border: '1px dashed var(--primary-blue)', borderRadius: '12px', p: '24px', animation: 'fadeIn 0.2s', padding: '24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
             <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Create Workspace Role</h3>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Start from Template:</span>
                {PREDEFINED_TEMPLATES.map(t => (
                   <button key={t.templateId} onClick={() => loadTemplate(t)} style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', cursor: 'pointer', color: 'var(--text-main)' }}>{t.role}</button>
                ))}
             </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 300px) 1fr', gap: '24px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input type="text" placeholder="Custom Role Name" value={newRole.role} onChange={e => setNewRole({...newRole, role: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }} />
              <textarea placeholder="Description" value={newRole.description} onChange={e => setNewRole({...newRole, description: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', minHeight: '80px', resize: 'vertical' }} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Select Capabilities ({newRole.permissions.length} attached)</span>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {AVAILABLE_PERMISSIONS.map(p => {
                  const isSelected = newRole.permissions.includes(p);
                  return (
                    <button key={p} 
                      onClick={() => {
                        const nextPerms = isSelected ? newRole.permissions.filter(x => x !== p) : [...newRole.permissions, p];
                        setNewRole({...newRole, permissions: nextPerms});
                      }}
                      style={{ 
                        padding: '6px 12px', borderRadius: '20px', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontWeight: '500',
                        border: isSelected ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                        backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--card-bg)',
                        color: isSelected ? 'var(--primary-blue)' : 'var(--text-muted)'
                      }}>
                      {isSelected && <Check size={12} />} {p}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
             <button onClick={() => setIsCreatingRole(false)} style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
             <button onClick={handleCreateRole} style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontWeight: '600', cursor: 'pointer' }}>Save Role Configuration</button>
          </div>
        </div>
      )}

      {/* Role Listing */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        {roles.map((r) => (
          <div key={r.id} style={{ 
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '20px',
            display: 'flex', flexDirection: 'column', gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {r.role} 
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>{r.description}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', padding: '6px 12px', borderRadius: '6px', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                  Edit Settings
                </button>
              </div>
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {r.permissions.map((perm, pidx) => (
                <span key={pidx} style={{ 
                  backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', 
                  fontSize: '11px', padding: '4px 10px', borderRadius: '16px', fontWeight: '500' 
                }}>
                  {perm}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: 'calc(100vh - 120px)', gap: 'var(--island-gap)', flexWrap: 'wrap' }}>
      
      {/* Left Panel: Navigation */}
      <div style={{
        width: '260px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flexShrink: 0, flexGrow: 1
      }}>
        <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Team Configuration</h2>
        </div>
        <div style={{ padding: '12px', display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {MOCK_CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: '8px', border: 'none',
                backgroundColor: activeCategory === cat.id ? 'var(--primary-light)' : 'transparent',
                color: activeCategory === cat.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeCategory === cat.id ? '600' : '500'
              }}
              onMouseOver={(e) => { if(activeCategory !== cat.id) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)' } }}
              onMouseOut={(e) => { if(activeCategory !== cat.id) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)' } }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                {cat.icon}
                <span style={{ fontSize: '13px' }}>{cat.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Right Panel: Content */}
      <div style={{
        flex: '1 1 500px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>
              {MOCK_CATEGORIES.find(c => c.id === activeCategory)?.label}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
              {activeCategory === 'rbac' ? 'Define sub-user access levels for your portal.' : 'Manage your staff members and their portal access.'}
            </p>
          </div>
          {activeCategory !== 'rbac' && (
            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)',
                border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 16px', width: '240px'
              }}>
                <Search size={14} color="var(--text-lighter)" />
                <input 
                  type="text" placeholder="Search..."
                  style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }}
                />
              </div>
              <button 
                onClick={() => setIsAddStaffOpen(true)}
                style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
                backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
              }}>
                <Plus size={16} /> Invite User
              </button>
            </div>
          )}
        </div>

        {activeCategory === 'rbac' ? renderRBAC() : renderUserTable()}

      </div>

      <AddStaffPanel 
        isOpen={isAddStaffOpen} 
        onClose={() => setIsAddStaffOpen(false)} 
        availableRoles={roles} 
        onSubmit={(data) => {
          const roleName = roles.find(r => r.id === data.roleId)?.role || 'Custom';
          const newUser = { id: 'USR-20' + (usersList.length + 3), name: data.firstName + ' ' + data.lastName, email: data.email, internalRole: roleName, status: 'Pending Invite', lastLogin: 'Never' };
          setUsersList([newUser, ...usersList]);
          setIsAddStaffOpen(false);
        }} 
      />
    </div>
  );
};

export default UserUsersRolesView;
