import React, { useState, useEffect } from 'react';
import { 
  Shield, ShieldAlert, Lock, Search, 
  MoreVertical, Plus, BadgeCheck, ShieldCheck, Check, Info, Trash2,
  Users, Key, Activity, Calendar, Filter, Download, ArrowRight,
  UserCheck, UserX, AlertTriangle, ArrowUpDown, ChevronDown
} from 'lucide-react';

import AddAdminUserPanel from '../components/AddAdminUserPanel';
import AdminUserDetailPanel from '../components/AdminUserDetailPanel';
import RBACMatrixPanel from '../components/RBACMatrixPanel';
import { getAdminUsers } from '../services/adminUserService';

function mapAdminUser(u) {
  return {
    id: u.id,
    firstName: u.first_name || (u.full_name || '').split(' ')[0] || 'User',
    lastName: u.last_name || (u.full_name || '').split(' ')[1] || '',
    name: u.full_name || `${u.first_name || ''} ${u.last_name || ''}`.trim() || u.username || 'Admin',
    username: u.username || u.id,
    email: u.email || '—',
    role: u.role || 'Admin',
    status: u.status || 'Active',
    pwResetStatus: u.pw_reset_status || 'Normal',
    lastLogin: u.last_login_at ? new Date(u.last_login_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : 'Never',
    daysDormant: u.days_dormant || 0,
    createdDate: u.created_at ? new Date(u.created_at).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—',
    createdBy: u.created_by || 'System',
    mfaEnabled: u.mfa_enabled || false,
    permissionsCount: u.permissions_count || 0,
  };
}



const INITIAL_RBAC = [
  { id: 'r1', role: 'Help Desk', description: 'Can view and resolve user support tickets.', permissions: ['View Users', 'Manage Support Tickets', 'View Drivers'] },
  { id: 'r2', role: 'Manager', description: 'Can oversee operations and approve KYC documents.', permissions: ['Manage KYC', 'Manage Entities', 'View Analytics', 'All Help Desk perms'] },
  { id: 'r3', role: 'Finance', description: 'Can view revenue, process payouts, and handle invoices.', permissions: ['Process Payouts', 'View Revenue', 'Manage Invoices'] },
  { id: 'r4', role: 'Admin', description: 'Broad access to system configurations.', permissions: ['Manage Admin Variables', 'Delete Entities'] },
  { id: 'r5', role: 'Super Admin', description: 'Full system access including destructive actions.', permissions: ['Root Access', 'Manage Super Admins', 'Obliterate Data'] }
];

const AdminUsersRolesView = ({ userRole = 'Super Admin' }) => {
  const [viewMode, setViewMode] = useState('directory');
  
  // Listing State
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddUserOpen, setIsAddUserOpen] = useState(false);
  const [activeDetailUser, setActiveDetailUser] = useState(null);
  
  // RBAC State
  const [roles, setRoles] = useState(INITIAL_RBAC);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const data = await getAdminUsers();
        setUsers((data || []).map(mapAdminUser));
      } catch (err) {
        console.error('Admin users fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const roleColors = {
    'Super Admin': '#8b5cf6', // purple
    'Admin': '#3b82f6', // blue
    'Manager': '#10b981', // green
    'Finance': '#eab308', // yellow
    'Help Desk': '#ef4444' // red
  };

  const tabs = [
    { id: 'All', label: 'All Users' },
    { id: 'Super Admin', label: 'Super Admin' },
    { id: 'Admin', label: 'Admin' },
    { id: 'Manager', label: 'Manager' },
    { id: 'Finance', label: 'Finance' },
    { id: 'Help Desk', label: 'Help Desk' },
    { id: 'Inactive', label: 'Inactive / Locked' },
  ];

  // Derived KPIs
  const totalUsers = users.length;
  const activeCount = users.filter(u => u.status === 'Active').length;
  const inactiveCount = users.filter(u => u.status !== 'Active').length;
  const pendingResetCount = users.filter(u => u.pwResetStatus === 'Forced Pending').length;

  const roleCounts = users.reduce((acc, curr) => {
    acc[curr.role] = (acc[curr.role] || 0) + 1;
    return acc;
  }, {});

  const getFilteredData = () => {
    let data = users;
    if (activeTab === 'Inactive') {
      data = data.filter(u => u.status !== 'Active');
    } else if (activeTab !== 'All') {
      data = data.filter(u => u.role === activeTab);
    }
    if (searchQuery) {
       const q = searchQuery.toLowerCase();
       data = data.filter(u => 
        u.name.toLowerCase().includes(q) || 
        u.username.toLowerCase().includes(q) || 
        u.email.toLowerCase().includes(q)
       );
    }
    return data;
  };

  const filteredUsers = getFilteredData();

  const renderKPIMetric = (label, value, isAlert = false) => (
    <div style={{
      backgroundColor: isAlert ? 'var(--semantic-error-bg)' : 'var(--card-bg)',
      border: `1px solid ${isAlert ? 'rgba(239, 68, 68, 0.3)' : 'var(--border-medium)'}`,
      borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px',
      flex: 1, minWidth: '160px'
    }}>
      <span style={{ fontSize: '11px', fontWeight: '600', color: isAlert ? 'var(--semantic-error-text)' : 'var(--text-muted)', textTransform: 'uppercase' }}>{label}</span>
      <span style={{ fontSize: '24px', fontWeight: '700', color: isAlert ? 'var(--semantic-error-text)' : 'var(--text-main)' }}>{value}</span>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 'var(--island-gap)', minHeight: 0 }}>
      {isAddUserOpen && <AddAdminUserPanel 
        onClose={() => setIsAddUserOpen(false)} 
        availableRoles={roles.filter(r => {
          const lowerUserRole = userRole?.toLowerCase();
          if (lowerUserRole === 'super admin') return r.role !== 'Super Admin';
          if (lowerUserRole === 'admin') return ['Help Desk', 'Finance'].includes(r.role);
          return false;
        })} 
        onSubmit={(data) => {
          const roleName = roles.find(r => r.id === data.roleId)?.role || 'Custom';
          const newUser = { 
             id: 'U-' + (users.length + 100), 
             firstName: data.fullName.split(' ')[0],
             lastName: data.fullName.split(' ')[1] || '',
             name: data.fullName, 
             username: data.username,
             email: data.email, 
             role: roleName, 
             status: data.accountStatus, 
             pwResetStatus: 'Normal',
             lastLogin: 'Never',
             daysDormant: 0,
             createdDate: 'Right now',
             createdBy: 'Super Admin',
             mfaEnabled: data.mfaEnforce,
             permissionsCount: 5
          };
          setUsers([newUser, ...users]);
          setIsAddUserOpen(false);
        }} 
      />}
      
      {activeDetailUser && <AdminUserDetailPanel 
        user={activeDetailUser} 
        roles={roles} 
        currentUserRole={userRole}
        onClose={() => setActiveDetailUser(null)} 
      />}
      
      {/* Header Area */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', gap: '20px',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Users & Roles</h1>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Manage admin users, roles, and permission configurations</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px',
              backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer'
            }}>
              <Download size={16} /> Export Users List
            </button>
            <button 
              onClick={() => setIsAddUserOpen(true)}
              style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px',
              backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
            }}>
              <Plus size={16} /> Add User
            </button>
          </div>
        </div>

        {/* Global KPIs */}
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          {renderKPIMetric('Total Admin Users', totalUsers)}
          {renderKPIMetric('Active Users', activeCount)}
          {renderKPIMetric('Inactive / Deactivated', inactiveCount)}
          
          <div style={{
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
            borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px',
            flex: 2, minWidth: '240px'
          }}>
             <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Users By Role Breakdown</span>
             <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {Object.keys(roleCounts).map(role => (
                  <span key={role} style={{ fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '12px', backgroundColor: 'var(--bg-color)', border: `1px solid ${roleColors[role]}40`, color: roleColors[role] }}>
                     {role}: {roleCounts[role]}
                  </span>
                ))}
             </div>
          </div>

          <div style={{
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
            borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px',
            flex: 1, minWidth: '160px'
          }}>
             <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>New Added (Mo)</span>
             <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>4</span>
                <span style={{ fontSize: '11px', color: 'var(--semantic-success-text)', backgroundColor: 'var(--semantic-success-bg)', padding: '2px 6px', borderRadius: '4px', fontWeight: '600' }}>+12%</span>
             </div>
          </div>

          {renderKPIMetric('Forced Reset Pending', pendingResetCount, pendingResetCount > 0)}
        </div>

      </div>

      {/* Main View Area */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        
        {/* Top-Level Mode Navigation (Directory vs RBAC config) */}
        <div style={{ display: 'flex', padding: '0 24px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)' }}>
           <button 
             onClick={() => setViewMode('directory')}
             style={{ padding: '16px 24px', backgroundColor: 'transparent', border: 'none', borderBottom: viewMode === 'directory' ? '2px solid var(--primary-blue)' : '2px solid transparent', color: viewMode === 'directory' ? 'var(--primary-blue)' : 'var(--text-muted)', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <Users size={16} /> User Directory
           </button>
           <button 
             onClick={() => setViewMode('rbac')}
             style={{ padding: '16px 24px', backgroundColor: 'transparent', border: 'none', borderBottom: viewMode === 'rbac' ? '2px solid var(--primary-blue)' : '2px solid transparent', color: viewMode === 'rbac' ? 'var(--primary-blue)' : 'var(--text-muted)', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
             <Shield size={16} /> Role Permissions (RBAC)
           </button>
        </div>

        {viewMode === 'directory' && (
          <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
             {/* Sub-Tabs Navigation */}
            <div style={{
              display: 'flex', borderBottom: '1px solid var(--border-light)', padding: '0 16px', overflowX: 'auto', WebkitOverflowScrolling: 'touch'
            }}>
              {tabs.map(tab => {
                let badgeCount = 0;
                if (tab.id === 'All') badgeCount = users.length;
                else if (tab.id === 'Inactive') badgeCount = inactiveCount;
                else badgeCount = roleCounts[tab.id] || 0;

                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    style={{
                      display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 20px', border: 'none',
                      backgroundColor: 'transparent', cursor: 'pointer', fontSize: '13px', fontWeight: '600',
                      color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                      borderBottom: activeTab === tab.id ? '2px solid var(--primary-blue)' : '2px solid transparent',
                      transition: 'all 0.2s', marginBottom: '-1px', flexShrink: 0, whiteSpace: 'nowrap'
                    }}
                  >
                    {tab.label} <span style={{ fontSize: '10px', fontWeight: '600', backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'var(--bg-color)', color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)', padding: '2px 6px', borderRadius: '12px', marginLeft: '4px' }}>{badgeCount}</span>
                  </button>
                )
              })}
            </div>

            {/* Dense Filters Row */}
            <div style={{ display: 'flex', padding: '12px 24px', gap: '12px', alignItems: 'center', backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)', flexWrap: 'wrap' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border-medium)', borderRadius: '6px', padding: '6px 12px', width: '260px'
              }}>
                <Search size={14} color="var(--text-lighter)" />
                <input 
                  type="text"
                  placeholder="Search Name, Username, Email..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '12px', width: '100%' }}
                />
              </div>
              
              <select style={{ color: 'var(--text-main)', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--card-bg)' }}>
                <option>Filter: Role (All)</option><option>Super Admin</option><option>Admin</option><option>Manager</option><option>Finance</option><option>Help Desk</option>
              </select>

              <select style={{ color: 'var(--text-main)', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--card-bg)' }}>
                <option>Filter: Status (All)</option><option>Active</option><option>Inactive</option><option>Locked</option>
              </select>

              <select style={{ color: 'var(--text-main)', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--card-bg)' }}>
                <option>Password Reset (All)</option><option>Normal</option><option>Forced Pending</option>
              </select>

              <button style={{
                display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px',
                backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '12px'
              }}>
                <Calendar size={14} /> Created Date Range
              </button>

              <button style={{
                display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px',
                backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '12px'
              }}>
                <Calendar size={14} /> Last Login Date Range
              </button>
              
              <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', backgroundColor: 'transparent', border: '1px solid transparent', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer' }}>
                <Filter size={14} /> Reset
              </button>
            </div>

            {/* Admin Users Dynamic Table */}
            <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1800px' }}>
                <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
                  <tr>
                    <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>#</th>
                    <th colSpan="2" style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Identity & Profile</th>
                    <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Authentication</th>
                    <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Role Context</th>
                    <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status & Security</th>
                    <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Activity Context</th>
                    <th style={{ padding: '12px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Audit</th>
                    <th style={{ padding: '12px 24px', width: '50px' }}></th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map((user, idx) => {
                    const initials = user.firstName[0] + user.lastName[0];
                    const rColor = roleColors[user.role] || 'var(--primary-blue)';
                    return (
                    <tr key={user.id} onClick={() => setActiveDetailUser(user)} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', cursor: 'pointer' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                      {/* 1. Row Index */}
                      <td style={{ padding: '16px 24px', fontSize: '12px', color: 'var(--text-lighter)' }}>{idx + 1}</td>
                      
                      {/* 2. Avatar */}
                      <td style={{ padding: '16px 8px 16px 24px', width: '40px' }}>
                        <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: `${rColor}20`, color: rColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700' }}>
                          {initials}
                        </div>
                      </td>

                      {/* 3. Identity (Name, ID, Email) */}
                      <td style={{ padding: '16px 24px 16px 8px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                           <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{user.name}</span>
                           <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.id}</span>
                        </div>
                      </td>

                      {/* 4. Credentials (Username, Email) */}
                      <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                           <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '4px' }}><UserCheck size={12} color="var(--text-muted)"/> @{user.username}</span>
                           <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{user.email}</span>
                        </div>
                      </td>

                      {/* 5. Role Badge & Perms */}
                      <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                          <span style={{ fontSize: '11px', fontWeight: '700', padding: '4px 8px', borderRadius: '4px', backgroundColor: `${rColor}15`, color: rColor, border: `1px solid ${rColor}40` }}>
                             {user.role}
                          </span>
                          <span style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '500' }}>{user.permissionsCount} modules</span>
                        </div>
                      </td>

                      {/* 6. Status & MFA */}
                      <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                          <div style={{ display: 'flex', gap: '8px' }}>
                             {user.status === 'Active' ? <span style={{ fontSize: '11px', fontWeight: '600', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', padding: '2px 6px', borderRadius: '4px' }}>Active</span> : user.status === 'Inactive' ? <span style={{ fontSize: '11px', fontWeight: '600', backgroundColor: 'var(--border-light)', color: 'var(--text-muted)', padding: '2px 6px', borderRadius: '4px' }}>Inactive</span> : <span style={{ fontSize: '11px', fontWeight: '600', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', padding: '2px 6px', borderRadius: '4px' }}>Locked</span>}
                             {user.pwResetStatus === 'Forced Pending' && <span style={{ fontSize: '11px', fontWeight: '600', backgroundColor: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', padding: '2px 6px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertTriangle size={10} /> Reset Pending</span>}
                          </div>
                          <span style={{ fontSize: '11px', color: user.mfaEnabled ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                             <Shield size={10} /> 2FA {user.mfaEnabled ? 'Enforced' : 'Disabled'}
                          </span>
                        </div>
                      </td>

                      {/* 7. Activity Log (Last Login) */}
                      <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                           <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{user.lastLogin}</span>
                           {user.daysDormant > 30 ? <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)', fontWeight: '600' }}>Dormant &gt; 30d</span> : <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{user.daysDormant} days inactive</span>}
                        </div>
                      </td>

                      {/* 8. Audit (Created Date / By) */}
                      <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                           <span style={{ fontSize: '12px', color: 'var(--text-main)' }}>{user.createdDate}</span>
                           <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>by {user.createdBy}</span>
                        </div>
                      </td>

                      {/* Row Actions */}
                      <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                        <button style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)' }}>
                          <MoreVertical size={16} />
                        </button>
                      </td>
                    </tr>
                  )})}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {viewMode === 'rbac' && (
          <RBACMatrixPanel roles={roles} />
        )}

      </div>
    </div>
  );
};

export default AdminUsersRolesView;
