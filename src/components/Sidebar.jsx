import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  LayoutGrid, Building2, Truck, Wallet, ShieldCheck, 
  MessageSquare, Users, BarChart3, DollarSign, UserCircle, 
  Monitor, Settings, Ticket, ChevronDown, PanelLeftClose, PanelLeftOpen,
  PlusCircle, AlertTriangle
} from 'lucide-react';

const Sidebar = ({ userRole = 'admin' }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isExpanded, setIsExpanded] = useState(window.innerWidth >= 1024);
  const [openMenu, setOpenMenu] = useState(null);

  const isAdminRole = ['superadmin', 'admin', 'manager', 'finance', 'helpdesk'].includes(userRole);
  const root = isAdminRole ? '/admin' : '/user';

  // Handle auto-collapse on window resize
  React.useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024 && isExpanded) {
        setIsExpanded(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isExpanded]);

  // Open parent menu based on current path
  React.useEffect(() => {
    const path = location.pathname;
    const parentMap = {
      entity: ['companies', 'transporters', 'drivers'],
      operations: ['trips', 'live-tracking', 'load-monitoring', 'exceptions'],
      finance: ['wallets', 'transactions', 'refunds', 'payouts'],
      security: ['kyc-verification', 'document-control', 'bank-verification'],
      reviews: ['ratings-management', 'moderation'],
      analytics: ['analytics', 'reports', 'exports'],
      admin: ['roles', 'audit', 'policies'],
      system: ['integrations', 'notifications', 'system-data']
    };
    for (const [parent, children] of Object.entries(parentMap)) {
      if (children.some(child => path.includes(`${root}/${child}`)) || path.includes(`${root}/${parent}`)) {
        setOpenMenu(parent);
        break;
      }
    }
  }, [location.pathname, root]);

  const iconProps = { size: 20 };
  
  // Admin nav items mapping
  const ALL_ADMIN_ITEMS = [
    { icon: <LayoutGrid {...iconProps} />, id: 'dashboard', path: '/admin/dashboard', label: 'Dashboard' },
    { icon: <Building2 {...iconProps} />, id: 'entity', label: 'Entity Management', hasChild: true,
      children: [
        { id: 'companies', path: '/admin/companies', label: 'Companies' },
        { id: 'transporters', path: '/admin/transporters', label: 'Transporters' },
        { id: 'drivers', path: '/admin/drivers', label: 'Drivers' },
      ]
    },
    { icon: <Truck {...iconProps} />, id: 'operations', label: 'Operations', hasChild: true,
      children: [
        { id: 'trips', path: '/admin/trips', label: 'Trips Management' },
        { id: 'live-tracking', path: '/admin/live-tracking', label: 'Live Tracking' },
        { id: 'load-monitoring', path: '/admin/load-monitoring', label: 'Load Monitoring' },
        { id: 'exceptions', path: '/admin/exceptions', label: 'Exceptions & Controls' },
      ]
    },
    { icon: <Wallet {...iconProps} />, id: 'finance', label: 'Finance & Payments', hasChild: true,
      children: [
        { id: 'wallets', path: '/admin/wallets', label: 'Wallets' },
        { id: 'transactions', path: '/admin/transactions', label: 'Transactions' },
        { id: 'refunds', path: '/admin/refunds', label: 'Refunds & Adjustments' },
        { id: 'payouts', path: '/admin/payouts', label: 'Payouts' }
      ]
    },
    { icon: <ShieldCheck {...iconProps} />, id: 'security', label: 'Compliance & KYC', hasChild: true,
      children: [
        { id: 'kyc-verification', path: '/admin/kyc-verification', label: 'KYC Verification' },
        { id: 'document-control', path: '/admin/document-control', label: 'Document Control' },
        { id: 'bank-verification', path: '/admin/bank-verification', label: 'Bank Verification' },
      ]
    },
    { icon: <AlertTriangle {...iconProps} />, id: 'risk-monitoring', path: '/admin/risk-monitoring', label: 'Risk Monitoring' },
    { icon: <Users {...iconProps} />, id: 'reviews', label: 'Reviews & Reputation', hasChild: true,
      children: [
        { id: 'ratings-management', path: '/admin/ratings-management', label: 'Ratings Management' },
        { id: 'moderation', path: '/admin/moderation', label: 'Moderation' }
      ]
    },
    { icon: <BarChart3 {...iconProps} />, id: 'analytics', label: 'Analytics & Reports', hasChild: true,
      children: [
        { id: 'analytics', path: '/admin/analytics', label: 'Analytics Dashboard' },
        { id: 'reports', path: '/admin/reports', label: 'Reports' },
        { id: 'exports', path: '/admin/exports', label: 'Exports' }
      ]
    },
    { icon: <DollarSign {...iconProps} />, id: 'invoices', path: '/admin/invoices', label: 'Invoices & Tax' },
    { icon: <UserCircle {...iconProps} />, id: 'admin', label: 'Administration', hasChild: true,
      children: [
        { id: 'roles', path: '/admin/roles', label: 'Users & Roles' },
        { id: 'audit', path: '/admin/audit', label: 'Audit Logs' },
        { id: 'policies', path: '/admin/policies', label: 'Policy Management' }
      ]
    },
    { icon: <Monitor {...iconProps} />, id: 'system', label: 'System & Integrations', hasChild: true,
      children: [
        { id: 'integrations', path: '/admin/integrations', label: 'Integrations' },
        { id: 'notifications', path: '/admin/notifications', label: 'Notifications' },
        { id: 'system-data', path: '/admin/system-data', label: 'Data Management' }
      ]
    },
    { icon: <Settings {...iconProps} />, id: 'settings', path: '/admin/settings', label: 'Settings' },
    { icon: <Ticket {...iconProps} />, id: 'tickets', path: '/admin/tickets', label: 'Ticket Management' },
  ];

  let adminNavItems = ALL_ADMIN_ITEMS;
  if (userRole === 'admin') {
    adminNavItems = ALL_ADMIN_ITEMS.filter(i => !['wallets', 'invoices', 'system'].includes(i.id));
  } else if (userRole === 'manager') {
    adminNavItems = ALL_ADMIN_ITEMS.filter(i => !['wallets', 'security', 'risk-monitoring', 'invoices', 'admin', 'system'].includes(i.id));
  } else if (userRole === 'finance') {
    adminNavItems = ALL_ADMIN_ITEMS.filter(i => !['entity', 'operations', 'security', 'risk-monitoring', 'reviews', 'admin', 'system'].includes(i.id));
  } else if (userRole === 'helpdesk') {
    adminNavItems = ALL_ADMIN_ITEMS.filter(i => !['wallets', 'risk-monitoring', 'analytics', 'invoices', 'admin', 'system'].includes(i.id));
  }

  // User nav items (company / transporter)
  const userNavItems = [
    { icon: <LayoutGrid {...iconProps} />, id: 'dashboard', path: '/user/dashboard', label: 'Dashboard' },
    { icon: <Ticket {...iconProps} />, id: 'userTickets', path: '/user/tickets', label: 'My Tickets' },
    { icon: <PlusCircle {...iconProps} />, id: 'raiseTicket', path: '/user/raise-ticket', label: 'Raise a Request' },
    { icon: <Settings {...iconProps} />, id: 'settings', path: '/user/settings', label: 'Settings' },
  ];

  const navItems = isAdminRole ? adminNavItems : userNavItems;

  const handleItemClick = (item) => {
    if (item.hasChild) {
      if (!isExpanded) setIsExpanded(true);
      setOpenMenu(prev => prev === item.id ? null : item.id);
    } else {
      navigate(item.path);
    }
  };

  const roleLabel = userRole === 'company' ? 'Company' : userRole === 'transporter' ? 'Transporter' : 'Admin';

  return (
    <aside style={{
      width: isExpanded ? '280px' : '80px',
      minWidth: isExpanded ? '280px' : '80px',
      backgroundColor: 'var(--card-bg)',
      borderRadius: '24px',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 16px',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      overflowY: 'auto',
      overflowX: 'hidden',
    }}>

      {/* Logo Section */}
      <div style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        marginBottom: '28px',
        paddingLeft: '2px',
        height: '44px',
        flexShrink: 0
      }}>
        <div style={{
          width: '44px',
          height: '44px',
          minWidth: '44px',
          background: isAdminRole 
            ? 'linear-gradient(135deg, #3E63DD, #5E81F4)' 
            : 'linear-gradient(135deg, var(--semantic-success-text), #34d399)',
          borderRadius: '14px',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: isAdminRole 
            ? '0 4px 12px rgba(62, 99, 221, 0.3)' 
            : '0 4px 12px rgba(5, 150, 105, 0.3)'
        }}>
          {isAdminRole ? 'W' : 'LB'}
        </div>
        <div style={{
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          width: isExpanded ? '160px' : '0px',
          opacity: isExpanded ? 1 : 0,
        }}>
          <span style={{ 
            marginLeft: '12px', fontWeight: '700', fontSize: '20px', 
            color: 'var(--text-main)', letterSpacing: '0.5px',
            whiteSpace: 'nowrap'
          }}>
            {isAdminRole ? 'WELLIT' : 'Lorry Driver'}
          </span>
          {!isAdminRole && (
            <span style={{
              marginLeft: '12px', fontSize: '11px', fontWeight: '600',
              color: userRole === 'company' ? 'var(--semantic-info-text)' : '#7c3aed',
              textTransform: 'uppercase', letterSpacing: '0.5px',
              whiteSpace: 'nowrap'
            }}>
              {roleLabel} Portal
            </span>
          )}
        </div>
      </div>

      {/* Navigation Items */}
      <nav style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: '4px',
        flex: 1
      }}>
        {navItems.map(item => {
          const path = location.pathname;
          // Check if item or any of its children are active
          const isItemActive = item.path ? path === item.path : (item.children && item.children.some(c => path === c.path));
          const isOpen = openMenu === item.id;

          return (
            <React.Fragment key={item.id}>
              <button
                onClick={() => handleItemClick(item)}
                style={{
                  height: '44px',
                  width: '100%',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'flex-start',
                  padding: '0 12px',
                  backgroundColor: isItemActive ? 'var(--primary-blue)' : 'transparent',
                  color: isItemActive ? 'white' : 'var(--text-muted)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s, color 0.2s',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  flexShrink: 0
                }}
                onMouseOver={(e) => {
                  if(!isItemActive) {
                    e.currentTarget.style.backgroundColor = 'var(--bg-color)';
                    e.currentTarget.style.color = 'var(--text-main)';
                  }
                }}
                onMouseOut={(e) => {
                  if(!isItemActive) {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = 'var(--text-muted)';
                  }
                }}
              >
                <div style={{ 
                  color: 'inherit', display: 'flex', flexShrink: 0, 
                  width: '24px', justifyContent: 'center', alignItems: 'center' 
                }}>
                  {item.icon}
                </div>
                
                <div style={{
                  display: 'flex',
                  flex: 1,
                  alignItems: 'center',
                  marginLeft: '10px',
                  overflow: 'hidden',
                  width: isExpanded ? '180px' : '0px',
                  opacity: isExpanded ? 1 : 0,
                }}>
                  <span style={{ 
                    fontSize: '14px', 
                    fontWeight: isItemActive ? '600' : '500', 
                    color: 'inherit',
                    flex: 1,
                    textAlign: 'left',
                    whiteSpace: 'nowrap'
                  }}>
                    {item.label}
                  </span>
                  {item.hasChild && (
                    <ChevronDown 
                      size={16} 
                      style={{ 
                        color: isItemActive ? 'white' : 'var(--text-lighter)', 
                        flexShrink: 0,
                        transition: 'transform 0.2s',
                        transform: (isOpen && isExpanded) ? 'rotate(180deg)' : 'rotate(0deg)'
                      }} 
                    />
                  )}
                </div>
              </button>

              {/* Sub-items */}
              <div style={{
                overflow: 'hidden',
                transition: 'max-height 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1), margin 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                maxHeight: (item.hasChild && isOpen && isExpanded) ? `${item.children.length * 40}px` : '0px',
                opacity: (item.hasChild && isOpen && isExpanded) ? 1 : 0,
                marginLeft: '24px',
                paddingLeft: '16px',
                borderLeft: '2px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                gap: '2px',
                marginTop: (item.hasChild && isOpen && isExpanded) ? '2px' : '0px',
                marginBottom: (item.hasChild && isOpen && isExpanded) ? '4px' : '0px',
              }}>
                {item.hasChild && item.children.map(child => {
                  const childActive = location.pathname === child.path;
                  return (
                    <button
                      key={child.id}
                      onClick={() => navigate(child.path)}
                      style={{
                        padding: '8px 14px',
                        borderRadius: '8px',
                        fontSize: '13px',
                        fontWeight: childActive ? '600' : '400',
                        color: childActive ? 'var(--primary-blue)' : 'var(--text-muted)',
                        backgroundColor: childActive ? 'var(--primary-light)' : 'transparent',
                        border: 'none',
                        cursor: 'pointer',
                        transition: 'background-color 0.15s, color 0.15s',
                        textAlign: 'left',
                        whiteSpace: 'nowrap',
                        width: '100%'
                      }}
                      onMouseOver={(e) => {
                        if (!childActive) {
                          e.currentTarget.style.backgroundColor = 'var(--bg-color)';
                          e.currentTarget.style.color = 'var(--text-main)';
                        }
                      }}
                      onMouseOut={(e) => {
                        if (!childActive) {
                          e.currentTarget.style.backgroundColor = 'transparent';
                          e.currentTarget.style.color = 'var(--text-muted)';
                        }
                      }}
                    >
                      {child.label}
                    </button>
                  );
                })}
              </div>
            </React.Fragment>
          );
        })}
      </nav>

      {/* Menu Options */}
      <div style={{
        width: '100%',
        borderTop: '1px solid var(--border-light)',
        marginTop: '16px',
        paddingTop: '16px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        flexShrink: 0
      }}>
        {/* Collapse / Expand Toggle Button */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          style={{
            width: '100%',
            height: '44px',
            borderRadius: '12px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-start',
            padding: '0 12px',
            backgroundColor: 'var(--bg-color)',
            border: '1px solid var(--border-medium)',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'background-color 0.2s, color 0.2s',
            whiteSpace: 'nowrap',
            overflow: 'hidden'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--border-medium)';
            e.currentTarget.style.color = 'var(--text-main)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--bg-color)';
            e.currentTarget.style.color = 'var(--text-muted)';
          }}
          title={isExpanded ? 'Collapse Menu' : 'Expand Menu'}
        >
          <div style={{ 
            color: 'inherit', display: 'flex', flexShrink: 0, 
            width: '24px', justifyContent: 'center', alignItems: 'center' 
          }}>
            {isExpanded ? <PanelLeftClose size={20} /> : <PanelLeftOpen size={20} />}
          </div>
          <div style={{
            display: 'flex',
            flex: 1,
            alignItems: 'center',
            marginLeft: '10px',
            overflow: 'hidden',
            transition: 'opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            width: isExpanded ? '180px' : '0px',
            opacity: isExpanded ? 1 : 0,
          }}>
            <span style={{ fontSize: '14px', fontWeight: '500', color: 'inherit' }}>
              Collapse Menu
            </span>
          </div>
        </button>
      </div>
    </aside>
  );
};

export default React.memo(Sidebar);
