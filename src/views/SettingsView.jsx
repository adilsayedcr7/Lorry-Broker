import React, { useState } from 'react';
import { User, Users, DollarSign, ShieldAlert, ChevronRight, Camera, Key, Plus, MoreVertical, Edit2, Trash2, Mail, Phone, Building, Truck, Bell, MapPin, FileText, CreditCard, Globe } from 'lucide-react';

const SettingsView = ({ userRole }) => {
  const isUser = userRole === 'company' || userRole === 'transporter';

  const adminTabs = [
    { id: 'profile', label: 'My Profile', icon: <User size={18} /> },
    { id: 'team', label: 'Team & Access', icon: <Users size={18} /> },
    { id: 'rates', label: 'Platform Rates', icon: <DollarSign size={18} /> },
    { id: 'security', label: 'Security & Notifications', icon: <ShieldAlert size={18} /> },
  ];

  const userTabs = [
    { id: 'profile', label: 'My Profile', icon: <User size={18} /> },
    { id: 'companyDetails', label: userRole === 'transporter' ? 'Fleet Details' : 'Company Details', icon: userRole === 'transporter' ? <Truck size={18} /> : <Building size={18} /> },
    { id: 'userNotifications', label: 'Notifications', icon: <Bell size={18} /> },
  ];

  const tabs = isUser ? userTabs : adminTabs;
  const [activeTab, setActiveTab] = useState('profile');

  return (
    <div style={{ display: 'flex', gap: 'var(--island-gap)', height: '100%', minHeight: 0 }}>
      {/* Left Navigation */}
      <div style={{
        width: '280px',
        flexShrink: 0,
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--card-radius)',
        padding: '24px 16px',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        overflowY: 'auto'
      }}>
        <div style={{ padding: '0 8px' }}>
          <h2 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>
            Settings
          </h2>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>
            {isUser ? 'Manage your account and preferences' : 'Manage platform configurations'}
          </p>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          {tabs.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 16px',
                  borderRadius: '10px',
                  backgroundColor: isActive ? 'var(--primary-blue)' : 'transparent',
                  color: isActive ? 'white' : 'var(--text-main)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'var(--bg-color)';
                  }
                }}
                onMouseOut={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                  }
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ color: isActive ? 'white' : 'var(--text-lighter)' }}>
                    {tab.icon}
                  </div>
                  <span style={{ fontSize: 'var(--body-md)', fontWeight: isActive ? '600' : '500' }}>
                    {tab.label}
                  </span>
                </div>
                {isActive && <ChevronRight size={16} color="white" />}
              </button>
            )
          })}
        </nav>
      </div>

      {/* Right Content */}
      <div style={{
        flex: 1,
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex',
        flexDirection: 'column',
        overflowY: 'auto'
      }}>
        {activeTab === 'profile' && <ProfileTab userRole={userRole} />}
        {activeTab === 'team' && <TeamTab />}
        {activeTab === 'rates' && <RatesTab />}
        {activeTab === 'security' && <SecurityTab />}
        {activeTab === 'companyDetails' && <CompanyDetailsTab userRole={userRole} />}
        {activeTab === 'userNotifications' && <UserNotificationsTab />}
      </div>
    </div>
  );
};

// --- Profile Tab ---
const ProfileTab = ({ userRole }) => {
  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>My Profile</h2>
        <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Update your personal information and security settings.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '48px' }}>
        {/* Avatar Section */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            width: '140px', height: '140px', borderRadius: '50%', backgroundColor: 'var(--bg-color)',
            border: '4px solid var(--border-medium)', boxShadow: 'var(--shadow-md)', position: 'relative',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary-blue)',
            fontSize: '48px', fontWeight: '700', letterSpacing: '-2px'
          }}>
            AS
            <button style={{
              position: 'absolute', bottom: '4px', right: '4px', width: '36px', height: '36px',
              backgroundColor: 'var(--card-bg)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', color: 'var(--text-main)',
              cursor: 'pointer', transition: 'all 0.2s'
            }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--primary-blue)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-main)'}>
              <Camera size={16} />
            </button>
          </div>
           <div style={{ textAlign: 'center' }}>
            <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)' }}>{userRole === 'company' ? 'Rajan Kumar' : userRole === 'transporter' ? 'Vijay Transport' : 'Adil Sayed'}</h3>
            <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', padding: '4px 10px', borderRadius: '12px', fontWeight: '500', display: 'inline-block', marginTop: '8px' }}>{userRole === 'company' ? 'Company' : userRole === 'transporter' ? 'Transporter' : 'Super Admin'}</span>
          </div>
        </div>

        {/* Form Section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <InputGroup label="First Name" defaultValue="Adil" icon={<User size={16} />} />
            <InputGroup label="Last Name" defaultValue="Sayed" icon={<User size={16} />} />
            <InputGroup label="Email Address" defaultValue="adil.sayed@lorry.com" icon={<Mail size={16} />} />
            <InputGroup label="Phone Number" defaultValue="+971 50 123 4567" icon={<Phone size={16} />} />
          </div>

          <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '8px 0' }} />

          <div>
            <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Key size={18} color="var(--primary-blue)" /> Security
            </h3>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <InputGroup label="Current Password" type="password" defaultValue="********" />
              <InputGroup label="New Password" type="password" placeholder="Leave blank to keep current" />
            </div>
            <div style={{ marginTop: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
              <div>
                <h4 style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>Two-Factor Authentication</h4>
                <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px' }}>Add an extra layer of security to your account.</p>
              </div>
              <button style={{ padding: '8px 16px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', transition: 'all 0.2s' }}>
                Enable 2FA
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <button style={{ padding: '10px 24px', backgroundColor: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-medium)', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer', transition: 'all 0.2s' }}>
              Cancel
            </button>
            <button style={{ padding: '10px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer', boxShadow: '0 2px 8px rgba(37,99,235,0.25)', transition: 'all 0.2s' }}>
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const InputGroup = ({ label, placeholder, defaultValue, type = "text", icon }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
    <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>{label}</label>
    <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
      {icon && <div style={{ position: 'absolute', left: '12px', color: 'var(--text-lighter)' }}>{icon}</div>}
      <input 
        type={type} placeholder={placeholder} defaultValue={defaultValue}
        style={{
          width: '100%', padding: `10px 14px ${icon ? '10px 36px' : ''}`,
          borderRadius: '8px', border: '1px solid var(--border-medium)',
          fontSize: 'var(--body-md)', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s',
          backgroundColor: 'var(--bg-color)'
        }}
        onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.boxShadow = '0 0 0 3px var(--primary-light)'; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.boxShadow = 'none'; }}
      />
    </div>
  </div>
);

// --- Team Tab ---
const MOCK_TEAM = [
  { id: 1, name: 'Rahul Sharma', email: 'rahul.s@lorry.com', group: 'Support', role: 'Agent', status: 'Active' },
  { id: 2, name: 'Priya Patel', email: 'priya.p@lorry.com', group: 'Finance', role: 'Analyst', status: 'Active' },
  { id: 3, name: 'Vikram Singh', email: 'vikram.s@lorry.com', group: 'Operations', role: 'Manager', status: 'Away' },
  { id: 4, name: 'Anita Rao', email: 'anita.r@lorry.com', group: 'Compliance', role: 'Officer', status: 'Active' },
  { id: 5, name: 'Adil Sayed', email: 'adil.sayed@lorry.com', group: 'Admin', role: 'Super Admin', status: 'Active' },
];

const TeamTab = () => {
  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px', height: '100%', minHeight: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Team & Access</h2>
          <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Manage your internal staff, roles, and assigned groups.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
          backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px',
          fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)', border: 'none', cursor: 'pointer', transition: 'all 0.2s'
        }}>
          Add Member <Plus size={16} />
        </button>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid var(--border-medium)', borderRadius: '12px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1.5fr 1fr 1fr 0.5fr', padding: '14px 20px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)' }}>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Name</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Email</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Group</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Role</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</span>
          <span />
        </div>
        <div style={{ overflowY: 'auto' }}>
          {MOCK_TEAM.map((member, idx) => (
            <div key={member.id} style={{ display: 'grid', gridTemplateColumns: '2fr 2fr 1.5fr 1fr 1fr 0.5fr', padding: '16px 20px', borderBottom: '1px solid var(--border-light)', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: '600', fontSize: '13px' }}>
                  {member.name.substring(0,2).toUpperCase()}
                </div>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{member.name}</span>
              </div>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{member.email}</span>
              <div>
                <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--primary-blue)', backgroundColor: 'var(--primary-light)', padding: '4px 10px', borderRadius: '6px' }}>
                  {member.group}
                </span>
              </div>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-main)', fontWeight: '500' }}>{member.role}</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: member.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }} />
                <span style={{ fontSize: 'var(--body-sm)', fontWeight: '500', color: member.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }}>{member.status}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                <button style={{ padding: '4px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-lighter)', cursor: 'pointer' }}><Edit2 size={14} /></button>
                <button style={{ padding: '4px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-lighter)', cursor: 'pointer' }}><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Rates Tab ---
const RatesTab = () => {
  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Platform Rates & Pricing</h2>
        <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Configure standard brokerage commissions and base vehicle rates.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div style={{ padding: '24px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Global Commission</h3>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginBottom: '20px' }}>Apply a standard flat fee percentage collected by the platform on every successful trip completion.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative', width: '140px' }}>
              <input type="number" defaultValue={5.0} style={{ width: '100%', padding: '10px 14px 10px 32px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '18px', fontWeight: '600', color: 'var(--primary-blue)', outline: 'none', backgroundColor: 'var(--bg-color)' }} />
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontWeight: '600', color: 'var(--text-lighter)' }}>%</span>
            </div>
            <button style={{ padding: '10px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: 'var(--body-sm)', cursor: 'pointer' }}>Update Rate</button>
          </div>
        </div>

        <div style={{ padding: '24px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Platform Processing Fee</h3>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginBottom: '20px' }}>A fixed service fee charged to companies for advanced payment processing and KYC compliance.</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ position: 'relative', width: '140px' }}>
              <input type="number" defaultValue={250} style={{ width: '100%', padding: '10px 14px 10px 42px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', outline: 'none', backgroundColor: 'var(--bg-color)' }} />
              <span style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', fontWeight: '600', color: 'var(--text-lighter)' }}>AED</span>
            </div>
            <button style={{ padding: '10px 20px', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', borderRadius: '8px', fontWeight: '600', fontSize: 'var(--body-sm)', cursor: 'pointer' }}>Update Fee</button>
          </div>
        </div>
      </div>

      <div style={{ border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ padding: '16px 20px', backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)' }}>Standard Vehicle Base Rates</h3>
          <button style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--primary-blue)', backgroundColor: 'transparent', border: 'none', cursor: 'pointer' }}>
            <Plus size={14} /> Add Category
          </button>
        </div>
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {[ 
            { type: 'Heavy Duty Trailer (40ft)', weight: '30 Ton', rate: '1,200', unit: 'per trip' },
            { type: 'Standard Flatbed (20ft)', weight: '15 Ton', rate: '850', unit: 'per trip' },
            { type: 'Refrigerated Truck', weight: '10 Ton', rate: '1,500', unit: 'per trip' },
            { type: 'Light Commercial Vehicle', weight: '3.5 Ton', rate: '400', unit: 'per trip' }
          ].map((v, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ padding: '10px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '8px' }}>
                  <Building size={20} />
                </div>
                <div>
                  <h4 style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{v.type}</h4>
                  <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>Max Capacity: {v.weight}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' }}>{v.rate} AED</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block' }}>{v.unit}</span>
                </div>
                <button style={{ padding: '6px', backgroundColor: 'var(--bg-color)', color: 'var(--text-lighter)', border: 'none', borderRadius: '6px', cursor: 'pointer' }}><Edit2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Security Tab ---
const SecurityTab = () => {
  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Security & Notifications</h2>
        <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Manage system-wide alerts, maintenance toggles, and data security.</p>
      </div>

      <div style={{ border: '1px solid var(--accent-red-bg)', backgroundColor: 'var(--semantic-error-bg)', borderRadius: '12px', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--accent-red-text)', marginBottom: '4px' }}>Maintenance Mode</h3>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-main)' }}>Locks out all non-admin users. Use only during critical updates.</p>
        </div>
        <div style={{ width: '44px', height: '24px', backgroundColor: 'var(--border-medium)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
          <div style={{ width: '20px', height: '20px', backgroundColor: 'var(--card-bg)', borderRadius: '50%', position: 'absolute', top: '2px', left: '2px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }} />
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Email & SMS Alert Priorities</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'var(--border-light)', border: '1px solid var(--border-light)', borderRadius: '12px', overflow: 'hidden' }}>
          
          <NotificationToggle title="New Transporter Registration" desc="Alert when a new logistics partner signs up." on={true} />
          <NotificationToggle title="Pending Document Verifications" desc="Daily summary of companies waiting for KYC approval." on={false} />
          <NotificationToggle title="High Priority Disputes" desc="Immediate alert when a trip dispute is raised." on={true} />
          <NotificationToggle title="Fund Release Requests" desc="Alert for pending advance payments requiring approval." on={true} />
          <NotificationToggle title="System Errors & Failed Payments" desc="Critical technical failures." on={true} />

        </div>
      </div>
      
      <div style={{ marginTop: 'auto', paddingTop: '16px', display: 'flex', justifyContent: 'flex-end' }}>
        <button style={{ padding: '10px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer', boxShadow: '0 2px 8px rgba(37,99,235,0.25)' }}>
          Save Configuration
        </button>
      </div>
    </div>
  );
};

const NotificationToggle = ({ title, desc, on }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', backgroundColor: 'var(--card-bg)' }}>
    <div>
      <h4 style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{title}</h4>
      <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px' }}>{desc}</p>
    </div>
    <div style={{ width: '40px', height: '22px', backgroundColor: on ? 'var(--primary-blue)' : 'var(--border-medium)', borderRadius: '12px', position: 'relative', cursor: 'pointer', transition: 'background-color 0.2s' }}>
      <div style={{ width: '18px', height: '18px', backgroundColor: 'var(--card-bg)', borderRadius: '50%', position: 'absolute', top: '2px', left: on ? '20px' : '2px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)', transition: 'left 0.2s' }} />
    </div>
  </div>
);

// --- Company Details / Fleet Tab (User Only) ---
const CompanyDetailsTab = ({ userRole }) => {
  const isTransporter = userRole === 'transporter';
  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>
          {isTransporter ? 'Fleet Details' : 'Company Details'}
        </h2>
        <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>
          {isTransporter ? 'Manage your fleet registration and vehicle information.' : 'Update your company registration and business information.'}
        </p>
      </div>

      <div style={{ padding: '24px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
        <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          {isTransporter ? <Truck size={18} color="var(--primary-blue)" /> : <Building size={18} color="var(--primary-blue)" />}
          {isTransporter ? 'Transport Business Info' : 'Business Information'}
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <InputGroup label={isTransporter ? 'Fleet Name' : 'Company Name'} defaultValue={isTransporter ? 'Vijay Transport Services' : 'Kumar Logistics Pvt. Ltd.'} icon={<Building size={16} />} />
          <InputGroup label="GSTIN" defaultValue="29ABCDE1234F1ZG" icon={<FileText size={16} />} />
          <InputGroup label={isTransporter ? 'Fleet Registration No.' : 'CIN Number'} defaultValue={isTransporter ? 'KL-14-TF-2024-001' : 'U74999KL2020PTC064321'} icon={<FileText size={16} />} />
          <InputGroup label="PAN Number" defaultValue="ABCDE1234F" icon={<CreditCard size={16} />} />
        </div>
      </div>

      <div style={{ padding: '24px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
        <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <MapPin size={18} color="#8b5cf6" />
          Registered Address
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
          <InputGroup label="Address Line 1" defaultValue="42, Industrial Area, Phase 2" icon={<MapPin size={16} />} />
          <InputGroup label="City" defaultValue="Kochi" icon={<Globe size={16} />} />
          <InputGroup label="State" defaultValue="Kerala" icon={<Globe size={16} />} />
          <InputGroup label="Pincode" defaultValue="682024" />
        </div>
      </div>

      {isTransporter && (
        <div style={{ border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden' }}>
          <div style={{ padding: '16px 20px', backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)' }}>Registered Vehicles</h3>
            <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-lighter)' }}>3 vehicles</span>
          </div>
          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { plate: 'KL 14 AB 1234', type: 'Heavy Duty Trailer (40ft)', capacity: '30 Ton', status: 'Active' },
              { plate: 'KL 07 CD 5678', type: 'Standard Flatbed (20ft)', capacity: '15 Ton', status: 'Active' },
              { plate: 'KL 09 EF 9012', type: 'Light Commercial Vehicle', capacity: '3.5 Ton', status: 'Under Maintenance' },
            ].map((v, i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 16px', border: '1px solid var(--border-light)', borderRadius: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                  <div style={{ padding: '10px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', borderRadius: '10px' }}>
                    <Truck size={20} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{v.plate}</h4>
                    <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{v.type} · {v.capacity}</p>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: v.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }} />
                  <span style={{ fontSize: 'var(--body-sm)', fontWeight: '500', color: v.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }}>{v.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
        <button style={{ padding: '10px 24px', backgroundColor: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-medium)', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer' }}>Cancel</button>
        <button style={{ padding: '10px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer', boxShadow: '0 2px 8px rgba(37,99,235,0.25)' }}>Save Changes</button>
      </div>
    </div>
  );
};

// --- User Notifications Tab ---
const UserNotificationsTab = () => {
  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Notifications</h2>
        <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Control how and when you receive alerts about your requests and trips.</p>
      </div>

      <div>
        <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Ticket Updates</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'var(--border-light)', border: '1px solid var(--border-light)', borderRadius: '12px', overflow: 'hidden' }}>
          <NotificationToggle title="Ticket Status Changes" desc="Get notified when your ticket status is updated." on={true} />
          <NotificationToggle title="Admin Replies" desc="Alert when an admin responds to your ticket." on={true} />
          <NotificationToggle title="Document Requests" desc="Notification when additional documents are requested." on={true} />
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Trip & Payment Alerts</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'var(--border-light)', border: '1px solid var(--border-light)', borderRadius: '12px', overflow: 'hidden' }}>
          <NotificationToggle title="Trip Assignments" desc="Alert when you are assigned a new trip." on={true} />
          <NotificationToggle title="Payment Received" desc="Notification when a payment is processed." on={true} />
          <NotificationToggle title="Invoice Generated" desc="Alert when a new invoice is available for download." on={false} />
        </div>
      </div>

      <div>
        <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Communication Preferences</h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'var(--border-light)', border: '1px solid var(--border-light)', borderRadius: '12px', overflow: 'hidden' }}>
          <NotificationToggle title="Email Notifications" desc="Receive updates via email." on={true} />
          <NotificationToggle title="SMS Notifications" desc="Receive updates via SMS." on={false} />
          <NotificationToggle title="WhatsApp Notifications" desc="Receive updates via WhatsApp." on={true} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button style={{ padding: '10px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer', boxShadow: '0 2px 8px rgba(37,99,235,0.25)' }}>Save Preferences</button>
      </div>
    </div>
  );
};

export default SettingsView;
