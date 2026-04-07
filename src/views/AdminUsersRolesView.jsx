import React, { useState } from 'react';
import { 
  Users, Shield, Briefcase, Truck, ShieldAlert, BadgeCheck, Search, Filter, 
  MoreVertical, Plus, Edit2, Lock, Trash2, ShieldCheck, Mail, Phone, ChevronRight
} from 'lucide-react';

const MOCK_CATEGORIES = [
  { id: 'companies', label: 'Company Users', icon: <Briefcase size={16} /> },
  { id: 'transporters', label: 'Transporter Users', icon: <Truck size={16} /> },
  { id: 'drivers', label: 'Drivers', icon: <Users size={16} /> },
  { id: 'admins', label: 'Admin Staff', icon: <Shield size={16} /> },
  { id: 'superadmins', label: 'Super Admins', icon: <ShieldAlert size={16} /> },
  { id: 'rbac', label: 'Role Permissions (RBAC)', icon: <Lock size={16} /> },
];

const MOCK_USERS = {
  companies: [
    { id: 'U-1001', name: 'Rahul Sharma', entity: 'ABC Logistics PVT LTD', role: 'Account Manager', status: 'Active', lastLogin: '2h ago' },
    { id: 'U-1002', name: 'Priya Patel', entity: 'FastFreight Corp', role: 'Dispatch Lead', status: 'Active', lastLogin: '1d ago' },
  ],
  transporters: [
    { id: 'U-2041', name: 'Vikram Singh', entity: 'Singh Transport', role: 'Owner', status: 'Active', lastLogin: '4h ago' },
  ],
  drivers: [
    { id: 'D-8001', name: 'Mohammed Ali', entity: 'Independent', role: 'Driver', status: 'On-Trip', lastLogin: 'Live' },
    { id: 'D-8002', name: 'Surya K.', entity: 'Singh Transport', role: 'Driver', status: 'Suspended', lastLogin: '5d ago' },
  ],
  admins: [
    { id: 'A-001', name: 'Sarah Khan', email: 'sarah.k@lorrydriver.in', internalRole: 'Helpdesk', status: 'Active', lastLogin: 'Right now' },
    { id: 'A-002', name: 'Manoj Tiwari', email: 'manoj.t@lorrydriver.in', internalRole: 'Finance', status: 'Active', lastLogin: '1h ago' },
  ],
  superadmins: [
    { id: 'SA-01', name: 'Adil Sayed', email: 'adil@lorrydriver.in', internalRole: 'Super Admin', status: 'Active', lastLogin: 'Right now' },
  ]
};

const MOCK_RBAC = [
  { role: 'Helpdesk', description: 'Can view and resolve user support tickets.', permissions: ['View Users', 'Manage Support Tickets', 'View Drivers'] },
  { role: 'Manager', description: 'Can oversee operations and approve KYC documents.', permissions: ['Manage KYC', 'Manage Entities', 'View Analytics', 'All Helpdesk perms'] },
  { role: 'Finance', description: 'Can view revenue, process payouts, and handle invoices.', permissions: ['Process Payouts', 'View Revenue', 'Manage Invoices'] },
  { role: 'Admin', description: 'Can configure system settings and manage staff users.', permissions: ['Manage Policies', 'View Audit Logs', 'All Manager perms'] },
  { role: 'Super Admin', description: 'Full system access including destructive actions.', permissions: ['Root Access', 'Manage Super Admins', 'Delete Entities'] },
];

const AdminUsersRolesView = ({ userRole }) => {
  const [activeCategory, setActiveCategory] = useState('companies');
  const [searchQuery, setSearchQuery] = useState('');

  const renderUserTable = () => {
    const users = MOCK_USERS[activeCategory] || [];
    
    return (
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>User Details</th>
              {activeCategory.includes('admin') ? (
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Internal Role</th>
              ) : (
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Registered Entity</th>
              )}
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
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
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{user.entity || user.internalRole}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.role || (activeCategory.includes('admin') ? 'Staff' : '')}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: user.status === 'Active' || user.status === 'On-Trip' ? 'rgba(52, 211, 153, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: user.status === 'Active' || user.status === 'On-Trip' ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600' }}>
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

  const renderRBAC = () => (
    <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--primary-blue)', borderRadius: '8px', padding: '16px', display: 'flex', gap: '12px' }}>
        <ShieldCheck size={20} color="var(--primary-blue)" style={{ flexShrink: 0 }} />
        <div>
          <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Role-Based Access Control Active</h4>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>System configurations define what each staff member can see or edit. Only Super Admins can alter these assignments.</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        {MOCK_RBAC.map((role, idx) => (
          <div key={idx} style={{ 
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '20px',
            display: 'flex', flexDirection: 'column', gap: '16px'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {role.role} 
                  {role.role === 'Super Admin' && <BadgeCheck size={16} color="var(--primary-blue)" />}
                </h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>{role.description}</p>
              </div>
              <button style={{ backgroundColor: 'transparent', border: '1px solid var(--border-light)', padding: '6px 12px', borderRadius: '6px', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer' }}>
                Edit Role
              </button>
            </div>
            
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {role.permissions.map((perm, pidx) => (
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
                  + Add Permission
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
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Directory Categories</h2>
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
              {activeCategory === cat.id && <ChevronRight size={14} />}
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
              {activeCategory === 'rbac' ? 'Define system access levels and permissions.' : `Manage operational users and credentials.`}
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
              <button style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
                backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
                fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
              }}>
                <Plus size={16} /> Add User
              </button>
            </div>
          )}
        </div>

        {activeCategory === 'rbac' ? renderRBAC() : renderUserTable()}

      </div>
    </div>
  );
};

export default AdminUsersRolesView;
