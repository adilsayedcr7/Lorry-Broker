import React, { useState } from 'react';
import { User, Users, DollarSign, ShieldAlert, ChevronRight, Camera, Key, Plus, MoreVertical, Edit2, Trash2, Mail, Phone, Building, Truck, Bell, MapPin, FileText, CreditCard, Globe, Sliders, ToggleLeft, Clock, Map, Languages, Search, ChevronDown, Check, X, AlertTriangle } from 'lucide-react';

const SettingsView = ({ userRole }) => {
  const isUser = userRole === 'company' || userRole === 'transporter';

  const adminTabs = [
    { id: 'profile', label: 'My Profile', icon: <User size={18} /> },
    { id: 'team', label: 'Team & Access', icon: <Users size={18} /> },
    { id: 'rates', label: 'Platform Rates', icon: <DollarSign size={18} /> },
    { id: 'security', label: 'Security & Notifications', icon: <ShieldAlert size={18} /> },
    { id: 'platformConfig', label: 'Platform Configuration', icon: <Sliders size={18} /> },
    { id: 'featureToggles', label: 'Feature Toggles', icon: <ToggleLeft size={18} /> },
    { id: 'slaThresholds', label: 'SLA Thresholds', icon: <Clock size={18} /> },
    { id: 'regionCity', label: 'Region / City Management', icon: <Map size={18} /> },
    { id: 'languages', label: 'Language Management', icon: <Languages size={18} /> },
  ];

  const userTabs = [
    { id: 'profile', label: 'My Profile', icon: <User size={18} /> },
    { id: 'companyDetails', label: userRole === 'transporter' ? 'Fleet Details' : 'Company Details', icon: userRole === 'transporter' ? <Truck size={18} /> : <Building size={18} /> },
    { id: 'userNotifications', label: 'Notifications', icon: <Bell size={18} /> },
  ];

  const isTabAllowed = (tabId) => {
    if (userRole === 'superadmin') return true;
    if (tabId === 'profile') return true;
    if (tabId === 'team') return false; // Super only
    if (tabId === 'rates') return ['admin', 'manager', 'finance'].includes(userRole);
    if (tabId === 'security') return ['admin', 'manager'].includes(userRole);
    if (tabId === 'platformConfig') return false; // Super only
    if (tabId === 'featureToggles') return false; // Super only
    if (tabId === 'slaThresholds') return ['admin', 'manager', 'helpdesk'].includes(userRole);
    if (tabId === 'regionCity') return ['admin', 'manager'].includes(userRole);
    if (tabId === 'languages') return ['admin'].includes(userRole);
    return false;
  };

  const tabs = isUser ? userTabs : adminTabs.filter(t => isTabAllowed(t.id));
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || 'profile');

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
        {activeTab === 'platformConfig' && <PlatformConfigTab />}
        {activeTab === 'featureToggles' && <FeatureTogglesTab />}
        {activeTab === 'slaThresholds' && <SLAThresholdsTab />}
        {activeTab === 'regionCity' && <RegionCityTab />}
        {activeTab === 'languages' && <LanguageManagementTab />}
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
            <InputGroup label="Email Address" defaultValue="adil.sayed@ziptruck.com" icon={<Mail size={16} />} />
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
  { id: 1, name: 'Rahul Sharma', email: 'rahul.s@ziptruck.com', group: 'Support', role: 'Agent', status: 'Active' },
  { id: 2, name: 'Priya Patel', email: 'priya.p@ziptruck.com', group: 'Finance', role: 'Analyst', status: 'Active' },
  { id: 3, name: 'Vikram Singh', email: 'vikram.s@ziptruck.com', group: 'Operations', role: 'Manager', status: 'Away' },
  { id: 4, name: 'Anita Rao', email: 'anita.r@ziptruck.com', group: 'Compliance', role: 'Officer', status: 'Active' },
  { id: 5, name: 'Adil Sayed', email: 'adil.sayed@ziptruck.com', group: 'Admin', role: 'Super Admin', status: 'Active' },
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
        <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Configure standard driver commissions and base vehicle rates.</p>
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

// --- Platform Configuration Tab ---
const PlatformConfigTab = () => {
  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Platform Configuration</h2>
        <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Configure core platform settings, branding, and regional defaults.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        <div style={{ padding: '24px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Building size={18} color="var(--primary-blue)" /> Branding
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <InputGroup label="Platform Name" defaultValue="Ziptruck" icon={<Building size={16} />} />
            <InputGroup label="Support Email" defaultValue="support@ziptruck.com" icon={<Mail size={16} />} />
            <InputGroup label="Support Phone" defaultValue="+91 484 123 4567" icon={<Phone size={16} />} />
          </div>
        </div>

        <div style={{ padding: '24px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
          <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Globe size={18} color="#8b5cf6" /> Regional Defaults
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <SelectGroup label="Default Timezone" value="IST (UTC+5:30)" options={['IST (UTC+5:30)', 'GST (UTC+4)', 'UTC']} />
            <SelectGroup label="Default Currency" value="₹ INR" options={['₹ INR', '$ USD', 'AED', '€ EUR']} />
            <SelectGroup label="Date Format" value="DD/MM/YYYY" options={['DD/MM/YYYY', 'MM/DD/YYYY', 'YYYY-MM-DD']} />
          </div>
        </div>
      </div>

      <div style={{ padding: '24px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)' }}>
        <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Sliders size={18} color="var(--semantic-warning-text)" /> General Settings
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
          <InputGroup label="Max Upload Size (MB)" defaultValue="25" type="number" />
          <InputGroup label="Session Timeout (min)" defaultValue="30" type="number" />
          <InputGroup label="Pagination Default" defaultValue="25" type="number" />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
        <button style={{ padding: '10px 24px', backgroundColor: 'transparent', color: 'var(--text-main)', border: '1px solid var(--border-medium)', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer' }}>Reset Defaults</button>
        <button style={{ padding: '10px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer', boxShadow: '0 2px 8px rgba(37,99,235,0.25)' }}>Save Configuration</button>
      </div>
    </div>
  );
};

const SelectGroup = ({ label, value, options }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(value);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', position: 'relative' }}>
      <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>{label}</label>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          width: '100%', padding: '10px 14px', borderRadius: '8px',
          border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          fontSize: 'var(--body-md)', color: 'var(--text-main)', cursor: 'pointer'
        }}
      >
        {selected}
        <ChevronDown size={14} color="var(--text-lighter)" />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '100%', left: 0, right: 0, zIndex: 20, marginTop: '4px',
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
          borderRadius: '8px', boxShadow: 'var(--shadow-lg)', overflow: 'hidden'
        }}>
          {options.map(opt => (
            <div
              key={opt}
              onClick={() => { setSelected(opt); setIsOpen(false); }}
              style={{
                padding: '10px 14px', fontSize: 'var(--body-md)', cursor: 'pointer',
                color: opt === selected ? 'var(--primary-blue)' : 'var(--text-main)',
                fontWeight: opt === selected ? '600' : '400',
                backgroundColor: opt === selected ? 'var(--primary-light)' : 'transparent',
              }}
              onMouseOver={(e) => { if(opt !== selected) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
              onMouseOut={(e) => { if(opt !== selected) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {opt}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// --- Feature Toggles Tab ---
const FEATURE_GROUPS = [
  {
    group: 'Operations',
    features: [
      { id: 'live_tracking', name: 'Live GPS Tracking', desc: 'Real-time vehicle tracking on the map dashboard.', on: true, critical: false },
      { id: 'auto_dispatch', name: 'Auto Dispatch', desc: 'Automatically assign loads to the nearest available transporter.', on: false, critical: false },
      { id: 'route_optimization', name: 'Route Optimization', desc: 'AI-powered route suggestions for fuel efficiency.', on: true, critical: false },
      { id: 'geofencing', name: 'Geofencing Alerts', desc: 'Trigger alerts when vehicles enter/exit defined zones.', on: true, critical: false },
    ]
  },
  {
    group: 'Finance & Billing',
    features: [
      { id: 'auto_invoicing', name: 'Auto Invoicing', desc: 'Generate invoices automatically after trip completion.', on: true, critical: false },
      { id: 'advance_payments', name: 'Advance Payments', desc: 'Allow transporters to request advance payments.', on: true, critical: true },
      { id: 'multi_currency', name: 'Multi-Currency Support', desc: 'Enable transactions in multiple currencies.', on: false, critical: false },
    ]
  },
  {
    group: 'User Experience',
    features: [
      { id: 'dark_mode', name: 'Dark Mode', desc: 'Allow users to switch to dark theme.', on: true, critical: false },
      { id: 'notifications_whatsapp', name: 'WhatsApp Notifications', desc: 'Send notifications via WhatsApp Business API.', on: true, critical: false },
      { id: 'self_registration', name: 'Self Registration', desc: 'Allow new companies/transporters to register without admin approval.', on: false, critical: true },
    ]
  }
];

const FeatureTogglesTab = () => {
  const [features, setFeatures] = useState(FEATURE_GROUPS);

  const toggleFeature = (groupIdx, featureIdx) => {
    const updated = [...features];
    updated[groupIdx].features[featureIdx].on = !updated[groupIdx].features[featureIdx].on;
    setFeatures([...updated]);
  };

  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div>
        <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Feature Toggles</h2>
        <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Enable or disable platform features globally. Changes take effect immediately.</p>
      </div>

      {features.map((group, gIdx) => (
        <div key={group.group}>
          <h3 style={{ fontSize: 'var(--body-sm)', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>{group.group}</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', backgroundColor: 'var(--border-light)', border: '1px solid var(--border-light)', borderRadius: '12px', overflow: 'hidden' }}>
            {group.features.map((f, fIdx) => (
              <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 20px', backgroundColor: 'var(--card-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', flex: 1 }}>
                  <div style={{ marginTop: '2px' }}>
                    {f.on ? <Check size={16} color="var(--semantic-success-text)" /> : <X size={16} color="var(--text-lighter)" />}
                  </div>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <h4 style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{f.name}</h4>
                      {f.critical && (
                        <span style={{
                          padding: '1px 6px', borderRadius: '4px', fontSize: '10px', fontWeight: '700',
                          backgroundColor: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)',
                          border: '1px solid var(--semantic-warning-border)',
                        }}>CRITICAL</span>
                      )}
                    </div>
                    <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px' }}>{f.desc}</p>
                  </div>
                </div>
                <div
                  onClick={() => toggleFeature(gIdx, fIdx)}
                  style={{
                    width: '44px', height: '24px', borderRadius: '12px', position: 'relative', cursor: 'pointer',
                    backgroundColor: f.on ? 'var(--semantic-success-text)' : 'var(--border-medium)',
                    transition: 'background-color 0.2s', flexShrink: 0
                  }}
                >
                  <div style={{
                    width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'white',
                    position: 'absolute', top: '2px', left: f.on ? '22px' : '2px',
                    boxShadow: '0 1px 3px rgba(0,0,0,0.2)', transition: 'left 0.2s'
                  }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

// --- SLA Thresholds Tab ---
const SLA_DATA = [
  { id: 'kyc', category: 'KYC Verification', firstResponse: '2h', resolution: '24h', escalation: '4h', priority: 'High' },
  { id: 'fund', category: 'Fund Release', firstResponse: '1h', resolution: '12h', escalation: '2h', priority: 'Critical' },
  { id: 'support', category: 'General Support', firstResponse: '4h', resolution: '48h', escalation: '8h', priority: 'Medium' },
  { id: 'dispute', category: 'Trip Dispute', firstResponse: '1h', resolution: '24h', escalation: '3h', priority: 'High' },
  { id: 'refund', category: 'Refund Request', firstResponse: '2h', resolution: '72h', escalation: '6h', priority: 'Medium' },
  { id: 'onboarding', category: 'Onboarding', firstResponse: '4h', resolution: '48h', escalation: '12h', priority: 'Low' },
];

const SLAThresholdsTab = () => {
  const priorityColors = {
    Critical: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' },
    High: { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' },
    Medium: { bg: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)' },
    Low: { bg: 'var(--bg-color)', color: 'var(--text-muted)' },
  };

  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>SLA Thresholds</h2>
          <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Define response times, resolution targets, and escalation rules per ticket category.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
          backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px',
          fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)', border: 'none', cursor: 'pointer'
        }}>
          <Plus size={16} /> Add SLA Rule
        </button>
      </div>

      <div style={{ border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 1.2fr 1.2fr 1fr 0.5fr', padding: '14px 20px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)' }}>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Category</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>First Response</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Resolution</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Escalation</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Priority</span>
          <span />
        </div>
        <div>
          {SLA_DATA.map(sla => {
            const pc = priorityColors[sla.priority];
            return (
              <div key={sla.id} className="hoverable-row" style={{ display: 'grid', gridTemplateColumns: '2fr 1.2fr 1.2fr 1.2fr 1fr 0.5fr', padding: '16px 20px', borderBottom: '1px solid var(--border-light)', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <Clock size={16} color="var(--text-lighter)" />
                  <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{sla.category}</span>
                </div>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{sla.firstResponse}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{sla.resolution}</span>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--semantic-warning-text)' }}>{sla.escalation}</span>
                <span style={{
                  fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '6px',
                  backgroundColor: pc.bg, color: pc.color, display: 'inline-block', width: 'fit-content'
                }}>{sla.priority}</span>
                <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
                  <button style={{ padding: '4px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-lighter)', cursor: 'pointer' }}><Edit2 size={14} /></button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '20px', backgroundColor: 'var(--semantic-warning-bg)', border: '1px solid var(--semantic-warning-border)', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <AlertTriangle size={18} color="var(--semantic-warning-text)" />
        <div>
          <h4 style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--semantic-warning-text)' }}>Escalation Policy</h4>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-main)', marginTop: '2px' }}>Tickets exceeding the escalation threshold are automatically routed to the next-level supervisor and trigger email + SMS alerts.</p>
        </div>
      </div>
    </div>
  );
};

// --- Region / City Management Tab ---
const REGIONS = [
  { id: 1, name: 'Kerala', cities: ['Kochi', 'Trivandrum', 'Calicut', 'Thrissur', 'Kannur'], active: true },
  { id: 2, name: 'Tamil Nadu', cities: ['Chennai', 'Coimbatore', 'Madurai', 'Salem'], active: true },
  { id: 3, name: 'Karnataka', cities: ['Bangalore', 'Mangalore', 'Hubli', 'Mysore'], active: true },
  { id: 4, name: 'Goa', cities: ['Panaji', 'Margao'], active: false },
  { id: 5, name: 'Maharashtra', cities: ['Mumbai', 'Pune', 'Nashik', 'Nagpur', 'Aurangabad'], active: true },
];

const RegionCityTab = () => {
  const [search, setSearch] = useState('');
  const filtered = REGIONS.filter(r => r.name.toLowerCase().includes(search.toLowerCase()) || r.cities.some(c => c.toLowerCase().includes(search.toLowerCase())));

  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Region / City Management</h2>
          <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Manage operational regions and the cities covered within each.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
          backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px',
          fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)', border: 'none', cursor: 'pointer'
        }}>
          <Plus size={16} /> Add Region
        </button>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', borderRadius: '10px', padding: '10px 14px', border: '1px solid var(--border-medium)' }}>
        <Search size={16} color="var(--text-lighter)" />
        <input
          value={search} onChange={(e) => setSearch(e.target.value)}
          placeholder="Search regions or cities..."
          style={{ border: 'none', background: 'none', outline: 'none', fontSize: 'var(--body-md)', color: 'var(--text-main)', width: '100%' }}
        />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {filtered.map(region => (
          <div key={region.id} style={{
            border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden',
          }}>
            <div style={{
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              padding: '16px 20px', backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-light)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ padding: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '8px' }}>
                  <Map size={16} />
                </div>
                <div>
                  <h3 style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{region.name}</h3>
                  <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{region.cities.length} cities</span>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span style={{
                  padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600',
                  backgroundColor: region.active ? 'var(--semantic-success-bg)' : 'var(--bg-color)',
                  color: region.active ? 'var(--semantic-success-text)' : 'var(--text-muted)',
                }}>{region.active ? 'Active' : 'Inactive'}</span>
                <button style={{ padding: '4px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-lighter)', cursor: 'pointer' }}><Edit2 size={14} /></button>
              </div>
            </div>
            <div style={{ padding: '16px 20px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {region.cities.map(city => (
                <span key={city} style={{
                  padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '500',
                  backgroundColor: 'var(--bg-color)', color: 'var(--text-main)',
                  border: '1px solid var(--border-medium)', display: 'inline-flex', alignItems: 'center', gap: '6px'
                }}>
                  <MapPin size={12} color="var(--text-lighter)" />
                  {city}
                </span>
              ))}
              <button style={{
                padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: '600',
                backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)',
                border: '1px dashed var(--primary-blue)', cursor: 'pointer',
                display: 'inline-flex', alignItems: 'center', gap: '4px'
              }}>
                <Plus size={12} /> Add City
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- Language Management Tab ---
const LANGUAGES = [
  { id: 'en', name: 'English', native: 'English', locale: 'en-IN', flag: '🇬🇧', active: true, default: true, completion: 100 },
  { id: 'hi', name: 'Hindi', native: 'हिन्दी', locale: 'hi-IN', flag: '🇮🇳', active: true, default: false, completion: 92 },
  { id: 'ml', name: 'Malayalam', native: 'മലയാളം', locale: 'ml-IN', flag: '🇮🇳', active: true, default: false, completion: 85 },
  { id: 'ta', name: 'Tamil', native: 'தமிழ்', locale: 'ta-IN', flag: '🇮🇳', active: true, default: false, completion: 78 },
  { id: 'kn', name: 'Kannada', native: 'ಕನ್ನಡ', locale: 'kn-IN', flag: '🇮🇳', active: false, default: false, completion: 45 },
  { id: 'ar', name: 'Arabic', native: 'العربية', locale: 'ar-AE', flag: '🇦🇪', active: false, default: false, completion: 30 },
];

const LanguageManagementTab = () => {
  const [langs, setLangs] = useState(LANGUAGES);

  const toggleLang = (idx) => {
    if (langs[idx].default) return;
    const updated = [...langs];
    updated[idx].active = !updated[idx].active;
    setLangs(updated);
  };

  return (
    <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>Language Management</h2>
          <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>Configure supported languages, set the default locale, and track translation progress.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
          backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px',
          fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)', border: 'none', cursor: 'pointer'
        }}>
          <Plus size={16} /> Add Language
        </button>
      </div>

      <div style={{ border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '0.4fr 2fr 1.5fr 1fr 2fr 1fr 0.5fr', padding: '14px 20px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)' }}>
          <span />
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Language</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Locale</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Translation</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Toggle</span>
          <span />
        </div>
        {langs.map((lang, idx) => (
          <div key={lang.id} className="hoverable-row" style={{ display: 'grid', gridTemplateColumns: '0.4fr 2fr 1.5fr 1fr 2fr 1fr 0.5fr', padding: '16px 20px', borderBottom: '1px solid var(--border-light)', alignItems: 'center' }}>
            <span style={{ fontSize: '20px' }}>{lang.flag}</span>
            <div>
              <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{lang.name}</span>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginLeft: '8px' }}>{lang.native}</span>
            </div>
            <span style={{ fontSize: 'var(--body-sm)', fontWeight: '500', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{lang.locale}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              {lang.default ? (
                <span style={{ padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)' }}>DEFAULT</span>
              ) : lang.active ? (
                <span style={{ padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)' }}>Active</span>
              ) : (
                <span style={{ padding: '3px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '600', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)' }}>Inactive</span>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--bg-color)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                  width: `${lang.completion}%`, height: '100%', borderRadius: '3px',
                  backgroundColor: lang.completion === 100 ? 'var(--semantic-success-text)' : lang.completion >= 75 ? 'var(--primary-blue)' : 'var(--semantic-warning-text)',
                }} />
              </div>
              <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', minWidth: '35px' }}>{lang.completion}%</span>
            </div>
            <div
              onClick={() => toggleLang(idx)}
              style={{
                width: '40px', height: '22px', borderRadius: '12px', position: 'relative', cursor: lang.default ? 'not-allowed' : 'pointer',
                backgroundColor: lang.active ? 'var(--semantic-success-text)' : 'var(--border-medium)',
                opacity: lang.default ? 0.7 : 1,
                transition: 'background-color 0.2s',
              }}
            >
              <div style={{
                width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'white',
                position: 'absolute', top: '2px', left: lang.active ? '20px' : '2px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.15)', transition: 'left 0.2s'
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button style={{ padding: '4px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-lighter)', cursor: 'pointer' }}><Edit2 size={14} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SettingsView;
