import React, { useState } from 'react';
import AddStaffPanel from '../components/AddStaffPanel';
import { 
  Shield, ShieldAlert, Lock, Search, 
  MoreVertical, Plus, BadgeCheck, ShieldCheck, Check, Info, Trash2
} from 'lucide-react';

const MOCK_CATEGORIES = [
  { id: 'admins', label: 'Admin Staff', icon: <Shield size={16} /> },
  { id: 'superadmins', label: 'Super Admins', icon: <ShieldAlert size={16} /> },
  { id: 'rbac', label: 'Role Permissions (RBAC)', icon: <Lock size={16} /> },
];

const MOCK_USERS = {
  admins: [
    { id: 'A-001', name: 'Sarah Khan', email: 'sarah.k@ziptruck.com', internalRole: 'Helpdesk', status: 'Active', lastLogin: 'Right now' },
    { id: 'A-002', name: 'Manoj Tiwari', email: 'manoj.t@ziptruck.com', internalRole: 'Finance', status: 'Active', lastLogin: '1h ago' },
  ],
  superadmins: [
    { id: 'SA-01', name: 'Adil Sayed', email: 'adil@ziptruck.com', internalRole: 'Super Admin', status: 'Active', lastLogin: 'Right now' },
  ]
};

const INITIAL_RBAC = [
  { id: 'r1', role: 'Helpdesk', description: 'Can view and resolve user support tickets.', permissions: ['View Users', 'Manage Support Tickets', 'View Drivers'] },
  { id: 'r2', role: 'Manager', description: 'Can oversee operations and approve KYC documents.', permissions: ['Manage KYC', 'Manage Entities', 'View Analytics', 'All Helpdesk perms'] },
  { id: 'r3', role: 'Finance', description: 'Can view revenue, process payouts, and handle invoices.', permissions: ['Process Payouts', 'View Revenue', 'Manage Invoices'] },
  { id: 'r4', role: 'Super Admin', description: 'Full system access including destructive actions.', permissions: ['Root Access', 'Manage Super Admins', 'Delete Entities'] },
];

const AVAILABLE_PERMISSIONS = [
  'View Users', 'Manage Users', 'View Drivers', 'Manage KYC', 'Manage Entities', 
  'View Analytics', 'Process Payouts', 'View Revenue', 'Manage Invoices', 'Manage Support Tickets',
  'Manage Settings', 'View Audit Logs'
];

const AdminUsersRolesView = ({ userRole }) => {
  const [activeCategory, setActiveCategory] = useState('admins');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Custom RBAC State
  const [roles, setRoles] = useState(INITIAL_RBAC);
  const [isCreatingRole, setIsCreatingRole] = useState(false);
  const [newRole, setNewRole] = useState({ role: '', description: '', permissions: [] });

  // Add Staff State
  const [usersList, setUsersList] = useState(MOCK_USERS);
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);

  const renderUserTable = () => {
    const users = usersList[activeCategory] || [];
    
    return (
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Staff Detail</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Assigned Role (RBAC)</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>System Status</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Last Login</th>
              <th style={{ padding: '16px 24px', width: '40px' }}></th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, idx) => (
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
                  <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', display: 'inline-block', backgroundColor: 'var(--primary-light)', padding: '4px 10px', borderRadius: '6px' }}>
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
          </tbody>
        </table>
        {users.length === 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <p style={{ fontSize: '14px', fontWeight: '500' }}>No users found.</p>
          </div>
        )}
      </div>
    );
  };

  const handleCreateRole = () => {
    if (!newRole.role) return;
    setRoles([{ ...newRole, id: 'r' + Date.now() }, ...roles]);
    setNewRole({ role: '', description: '', permissions: [] });
    setIsCreatingRole(false);
  };

  const renderRBAC = () => (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      
      {/* Informational Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ backgroundColor: 'var(--primary-light)', border: '1px solid var(--primary-blue)', borderRadius: '8px', padding: '16px', display: 'flex', gap: '12px', flex: 1, marginRight: '16px' }}>
          <ShieldCheck size={20} color="var(--primary-blue)" style={{ flexShrink: 0 }} />
          <div>
            <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Role-Based Access Control</h4>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>System configurations define what internal team members can access. Grant minimal necessary access.</p>
          </div>
        </div>
        
        {!isCreatingRole && (
          <button 
            onClick={() => setIsCreatingRole(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer' }}
          >
            <Plus size={16} /> Create Custom Role
          </button>
        )}
      </div>

      {isCreatingRole && (
        <div style={{ backgroundColor: 'var(--bg-color)', border: '1px dashed var(--primary-blue)', borderRadius: '12px', p: '24px', animation: 'fadeIn 0.2s', padding: '24px' }}>
          <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 16px 0' }}>Draft New Custom Role</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(200px, 300px) 1fr', gap: '24px', marginBottom: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <input type="text" placeholder="Role Name (e.g. KYC Specialist)" value={newRole.role} onChange={e => setNewRole({...newRole, role: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }} />
              <textarea placeholder="Description of responsibilties..." value={newRole.description} onChange={e => setNewRole({...newRole, description: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', minHeight: '80px', resize: 'vertical' }} />
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Select Permissions ({newRole.permissions.length} attached)</span>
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
             <button onClick={handleCreateRole} style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontWeight: '600', cursor: 'pointer' }}>Publish Role Structure</button>
          </div>
        </div>
      )}

      {/* Role Listing */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        {roles.map((r, idx) => (
          <div key={r.id} style={{ 
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '20px',
            display: 'flex', flexDirection: 'column', gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {r.role} 
                  {r.role === 'Super Admin' && <BadgeCheck size={16} color="var(--primary-blue)" />}
                  {r.id.startsWith('r') && r.role !== 'Super Admin' && r.role !== 'Finance' && r.role !== 'Manager' && r.role !== 'Helpdesk' && <span style={{ fontSize: '10px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Custom</span>}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>{r.description}</p>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {r.role !== 'Super Admin' && (
                  <button style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', padding: '6px 12px', borderRadius: '6px', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>
                    Edit Settings
                  </button>
                )}
                {r.role === 'Super Admin' && (
                   <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '11px', fontWeight: '500', backgroundColor: 'var(--bg-color)', padding: '4px 8px', borderRadius: '4px' }}>
                      <Lock size={12} /> System Protected
                   </div>
                )}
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
              <span style={{ 
                  backgroundColor: 'transparent', border: '1px dashed var(--border-medium)', color: 'var(--primary-blue)', 
                  fontSize: '11px', padding: '4px 10px', borderRadius: '16px', fontWeight: '500', cursor: 'pointer' 
                }}>
                  + Add Permission Node
              </span>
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
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Internal Directory</h2>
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
              {activeCategory === 'rbac' ? 'Define system access levels and permissions.' : 'Manage internal system operators and credentials.'}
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
                <Plus size={16} /> Add Staff Member
              </button>
            </div>
          )}
        </div>

        {activeCategory === 'rbac' ? renderRBAC() : renderUserTable()}

      </div>

      <AddStaffPanel 
        isOpen={isAddStaffOpen} 
        onClose={() => setIsAddStaffOpen(false)} 
        availableRoles={roles.filter(r => r.role !== 'Super Admin')} 
        onSubmit={(data) => {
          const roleName = roles.find(r => r.id === data.roleId)?.role || 'Custom';
          const newUser = { id: 'A-00' + (usersList.admins.length + 3), name: data.firstName + ' ' + data.lastName, email: data.email, internalRole: roleName, status: 'Pending Invite', lastLogin: 'Never' };
          setUsersList(prev => ({...prev, admins: [newUser, ...prev.admins]}));
          setIsAddStaffOpen(false);
        }} 
      />
    </div>
  );
};

export default AdminUsersRolesView;
