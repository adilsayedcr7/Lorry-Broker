import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Bell, ChevronDown, User, Settings, LogOut, Moon, Sun } from 'lucide-react';

const RAW_NOTIFICATIONS = [
  { id: 1, type: 'kyc', text: "New Transporter 'FastFreight' uploaded their KYC documents.", time: "2m ago", read: false },
  { id: 2, type: 'dispute', text: "Dispute raised: Ticket #12483982.", time: "1h ago", read: false },
  { id: 3, type: 'payment', text: "Settlement Failure: Payout to Driver #D-8422 failed.", time: "3h ago", read: true },
  { id: 4, type: 'sos', text: "SOS Alert: Vehicle MP09CD1234 off-route.", time: "4h ago", read: false },
  { id: 5, type: 'unattended', text: "Trip #T-882 pending assignment for 6 hours.", time: "5h ago", read: false },
];

const TopNavbar = ({ onLogout, userRole = 'admin', isDarkMode, toggleTheme }) => {
  const navigate = useNavigate();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const nRef = useRef(null);
  const pRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (nRef.current && !nRef.current.contains(e.target)) setIsNotifOpen(false);
      if (pRef.current && !pRef.current.contains(e.target)) setIsProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isSuper = userRole === 'superadmin';
  const isAdmin = userRole === 'admin';
  const isManager = userRole === 'manager';
  const isFinance = userRole === 'finance';
  const isHelpdesk = userRole === 'helpdesk';
  const isAdminRole = ['superadmin', 'admin', 'manager', 'finance', 'helpdesk'].includes(userRole);

  const roleLabels = { 
    superadmin: 'Super Admin', 
    admin: 'Platform Admin', 
    manager: 'Operations Manager', 
    finance: 'Finance Officer', 
    helpdesk: 'Help Desk',
    company: 'Company Admin',
    transporter: 'Transporter Admin'
  };
  
  const MOCK_NOTIFICATIONS = RAW_NOTIFICATIONS.filter(n => {
    if (n.type === 'kyc') return !isFinance;
    if (n.type === 'payment') return !isHelpdesk;
    if (n.type === 'sos' || n.type === 'unattended') return isSuper || isAdmin || isHelpdesk; 
    return true;
  });

  const canViewActiveTripsStat = !isFinance;
  const canViewFailedTxStat = isSuper || isFinance;

  return (
    <header style={{
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: 'var(--card-bg)',
      borderRadius: '24px',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      flexShrink: 0 // Prevent squishing
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px',
        fontWeight: '700',
        fontSize: 'var(--heading-md)',
        color: 'var(--text-main)',
        letterSpacing: '0.5px'
      }}>
        <div style={{
          width: '32px',
          height: '32px',
          background: 'linear-gradient(135deg, #3E63DD, #5E81F4)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '16px',
          boxShadow: '0 2px 8px rgba(62, 99, 221, 0.3)'
        }}>
          Z
        </div>
        Ziptruck
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        {/* Search Bar */}
        <div style={{
          position: 'relative',
          width: '360px'
        }}>
          <Search size={18} style={{ 
            position: 'absolute', 
            left: '16px', 
            top: '50%', 
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }} />
          <input 
            type="text"
            readOnly={isFinance}
            placeholder={isFinance ? "Global Search (View Only)" : "Search tickets, users, or IDs…"}
            style={{
              width: '100%',
              padding: '12px 16px 12px 48px',
              borderRadius: '24px',
              border: '1px solid var(--border-medium)',
              backgroundColor: isFinance ? 'var(--card-bg)' : 'var(--bg-color)',
              fontSize: 'var(--body-md)',
              outline: 'none',
              transition: 'all 0.2s',
              color: isFinance ? 'var(--text-muted)' : 'var(--text-main)',
              cursor: isFinance ? 'not-allowed' : 'text'
            }}
            onFocus={(e) => {
              if (!isFinance) {
                e.target.style.border = '1px solid var(--primary-blue)';
                e.target.style.backgroundColor = 'var(--card-bg)';
                e.target.style.boxShadow = '0 0 0 3px var(--primary-light)';
              }
            }}
            onBlur={(e) => {
              if (!isFinance) {
                e.target.style.border = '1px solid var(--border-medium)';
                e.target.style.backgroundColor = 'var(--bg-color)';
                e.target.style.boxShadow = 'none';
              }
            }}
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            backgroundColor: 'var(--icon-bg)',
            border: '1px solid var(--border-medium)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
            transition: 'border-color 0.2s',
            color: 'var(--text-main)'
          }}
          onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--text-lighter)'}
          onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-medium)'}
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        {/* Notifications */}
        <div ref={nRef} style={{ position: 'relative' }}>
          <button style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            backgroundColor: isNotifOpen ? 'var(--card-bg)' : 'var(--bg-color)',
            border: isNotifOpen ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            cursor: 'pointer',
            transition: 'all 0.2s',
            boxShadow: isNotifOpen ? '0 0 0 3px var(--primary-light)' : 'none'
          }}
          onClick={() => setIsNotifOpen(!isNotifOpen)}
          onMouseOver={(e) => { if (!isNotifOpen) e.currentTarget.style.borderColor = 'var(--text-lighter)'; }}
          onMouseOut={(e) => { if (!isNotifOpen) e.currentTarget.style.borderColor = 'var(--border-medium)'; }}
          >
            <Bell size={20} color={isNotifOpen ? 'var(--primary-blue)' : 'var(--text-main)'} />
            {/* Badge */}
            <div style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              width: '8px',
              height: '8px',
              backgroundColor: 'var(--accent-red-text)',
              borderRadius: '50%',
              border: '2px solid var(--border-medium)'
            }} />
          </button>

          {isNotifOpen && (
            <div style={{
              position: 'absolute',
              top: '56px',
              right: '0',
              width: '380px',
              backgroundColor: 'var(--card-bg)',
              borderRadius: '20px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              border: '1px solid var(--border-medium)',
              zIndex: 50,
              display: 'flex',
              flexDirection: 'column',
              overflow: 'hidden'
            }}>
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 20px 12px 20px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>Notifications</span>
                  {MOCK_NOTIFICATIONS.length > 0 && (
                    <span style={{ backgroundColor: 'var(--semantic-error-text)', color: 'white', borderRadius: '10px', padding: '2px 6px', fontSize: '10px', fontWeight: '600' }}>
                      {MOCK_NOTIFICATIONS.filter(n => !n.read).length}
                    </span>
                  )}
                </div>
                <button style={{ color: 'var(--text-main)', textDecoration: 'underline', fontSize: '12px', background: 'none', border: 'none', cursor: 'pointer', outline: 'none' }}>
                  Mark all as Read
                </button>
              </div>

              {/* List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', padding: '8px 16px' }}>
                {MOCK_NOTIFICATIONS.map((notif) => (
                  <div key={notif.id} style={{ 
                    backgroundColor: notif.read ? 'transparent' : 'rgba(62, 99, 221, 0.15)',
                    borderRadius: '12px', padding: '12px 16px', display: 'flex', alignItems: 'flex-start', gap: '12px',
                    border: '1px solid transparent', cursor: 'pointer', transition: 'all 0.2s', position: 'relative'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.borderColor = 'var(--border-light)' }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = notif.read ? 'transparent' : 'rgba(62, 99, 221, 0.15)'; e.currentTarget.style.borderColor = 'transparent' }}
                  onClick={() => setIsNotifOpen(false)}
                  >
                    {!notif.read && (
                      <div style={{ position: 'absolute', top: '27px', left: '6px', width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)' }} />
                    )}
                    <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', flexShrink: 0, boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Bell size={14} color={notif.read ? "var(--text-lighter)" : "var(--primary-blue)"} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px', color: notif.read ? 'var(--text-muted)' : 'var(--text-main)', lineHeight: '1.4', fontWeight: notif.read ? '400' : '500' }}>
                        {notif.text}
                      </span>
                      <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{notif.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div style={{ padding: '16px 20px 24px 20px', textAlign: 'center' }}>
                <button 
                  onClick={() => { setIsNotifOpen(false); navigate(`${isAdminRole ? '/admin' : '/user'}/notifications`); }}
                  style={{ fontSize: '13px', fontWeight: '500', color: 'var(--primary-blue)', background: 'none', border: 'none', cursor: 'pointer', outline: 'none' }}
                >
                  View all notifications
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div ref={pRef} style={{ position: 'relative' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            backgroundColor: 'var(--card-bg)',
            padding: '6px 16px 6px 6px',
            borderRadius: '32px',
            border: isProfileOpen ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
            cursor: 'pointer',
            transition: 'border-color 0.2s',
            boxShadow: isProfileOpen ? '0 0 0 3px var(--primary-light)' : 'var(--shadow-sm)'
          }}
          onClick={() => setIsProfileOpen(!isProfileOpen)}
          onMouseOver={(e) => { if (!isProfileOpen) e.currentTarget.style.borderColor = 'var(--text-lighter)'; }}
          onMouseOut={(e) => { if (!isProfileOpen) e.currentTarget.style.borderColor = 'var(--border-medium)'; }}
          >
            <div style={{
              width: '36px',
              height: '36px',
              borderRadius: '50%',
              backgroundColor: 'var(--icon-bg)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '600',
              color: 'var(--text-main)',
              fontSize: 'var(--body-md)'
            }}>
              Z
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)', lineHeight: '1.2' }}>
                {isAdminRole ? 'ZipAdmin' : (userRole === 'company' ? 'Company User' : 'Transporter User')}
              </span>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{roleLabels[userRole] || 'Admin'}</span>
            </div>
            <ChevronDown size={16} color="var(--text-muted)" style={{ marginLeft: '8px', transition: 'transform 0.2s', transform: isProfileOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
          </div>

          {isProfileOpen && (
            <div style={{
              position: 'absolute',
              top: '56px',
              right: '0',
              width: '240px',
              backgroundColor: 'var(--card-bg)',
              borderRadius: '16px',
              boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
              border: '1px solid var(--border-medium)',
              zIndex: 50,
              display: 'flex',
              flexDirection: 'column',
              padding: '8px'
            }}>
              <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-light)', marginBottom: '8px', display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>{roleLabels[userRole] || 'Admin'}</span>
                <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{userRole}@ziptruck.com</span>
              </div>
              
              <ProfileMenuItem icon={<User size={16} />} label="My Profile" onClick={() => { setIsProfileOpen(false); navigate(`${isAdminRole ? '/admin' : '/user'}/settings`); }} />
              <ProfileMenuItem icon={<Settings size={16} />} label="Account Settings" onClick={() => { setIsProfileOpen(false); navigate(`${isAdminRole ? '/admin' : '/user'}/settings`); }} />
              
              <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '8px 0' }} />
              
              <ProfileMenuItem icon={<LogOut size={16} />} label="Log out" color="var(--accent-red-text)" hoverBg='var(--semantic-error-bg)' onClick={() => { setIsProfileOpen(false); onLogout(); }} />
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

const ProfileMenuItem = ({ icon, label, onClick, color = 'var(--text-main)', hoverBg = 'var(--bg-color)' }) => (
  <button
    onClick={onClick}
    style={{
      display: 'flex', alignItems: 'center', gap: '12px',
      width: '100%', padding: '10px 16px', borderRadius: '10px',
      backgroundColor: 'transparent', border: 'none', cursor: 'pointer',
      color: color, fontSize: 'var(--body-sm)', fontWeight: '500', transition: 'background-color 0.2s', textAlign: 'left'
    }}
    onMouseOver={(e) => e.currentTarget.style.backgroundColor = hoverBg}
    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
  >
    {icon}
    {label}
  </button>
);

export default React.memo(TopNavbar);
