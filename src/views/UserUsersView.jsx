import React, { useState } from 'react';
import AddStaffPanel from '../components/AddStaffPanel';
import { 
  Users, Search, MoreVertical, Plus
} from 'lucide-react';

const COMPANY_TEMPLATES = [
  { templateId: 'c1', role: 'Logistics Manager', description: 'Can post loads, view bids, and accept drivers.' },
  { templateId: 'c2', role: 'Accountant', description: 'Can view ledgers, process payouts, and manage invoices.' },
  { templateId: 'c3', role: 'Company Admin', description: 'Full access to company settings and users.' },
];

const TRANSPORTER_TEMPLATES = [
  { templateId: 't1', role: 'Dispatcher', description: 'Can view trips, assign drivers, and monitor locations.' },
  { templateId: 't2', role: 'Fleet Manager', description: 'Oversees vehicles, maintenance, and compliance.' },
  { templateId: 't3', role: 'Transporter Admin', description: 'Full access to transporter settings and operations.' },
];

const UserUsersView = ({ userRole }) => {
  const isCompany = userRole === 'company';
  const roles = isCompany ? COMPANY_TEMPLATES : TRANSPORTER_TEMPLATES;

  const [usersList, setUsersList] = useState([]);
  const [isAddStaffOpen, setIsAddStaffOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredUsers = usersList.filter(user => 
    user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.internalRole.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: 'calc(100vh - 120px)', gap: 'var(--island-gap)' }}>
      {/* Content Panel */}
      <div style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}>
        {/* Header Section */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>
              Users
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>
              Manage your staff members and their portal access.
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)',
              border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 16px', width: '240px'
            }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" 
                placeholder="Search users..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
        </div>

        {/* Table View */}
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
              {filteredUsers.map((user, idx) => (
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
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '60px 20px', textAlign: 'center' }}>
                    <Users size={40} color="var(--border-dark)" style={{ marginBottom: '12px' }} />
                    <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-lighter)', marginBottom: '4px' }}>No users found</p>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Invite users to your workspace to get started</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AddStaffPanel 
        isOpen={isAddStaffOpen} 
        onClose={() => setIsAddStaffOpen(false)} 
        availableRoles={roles.map(r => ({ ...r, id: r.templateId }))} 
        onSubmit={(data) => {
          const roleName = roles.find(r => r.templateId === data.roleId)?.role || 'Custom';
          const newUser = { 
            id: 'USR-20' + (usersList.length + 3), 
            name: data.firstName + ' ' + data.lastName, 
            email: data.email, 
            internalRole: roleName, 
            status: 'Pending Invite', 
            lastLogin: 'Never' 
          };
          setUsersList([newUser, ...usersList]);
          setIsAddStaffOpen(false);
        }} 
      />
    </div>
  );
};

export default UserUsersView;
