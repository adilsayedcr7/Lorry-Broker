import React, { useState } from 'react';
import { 
  LayoutGrid, Building2, Truck, Wallet, ShieldCheck, 
  MessageSquare, Users, BarChart3, DollarSign, UserCircle, 
  Monitor, Settings, Ticket, ChevronDown, PanelLeftClose, PanelLeftOpen,
  PlusCircle, AlertTriangle
} from 'lucide-react';

const Sidebar = ({ activePage, onNavigate, userRole = 'admin' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [entityOpen, setEntityOpen] = useState(false);
  const [operationsOpen, setOperationsOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [analyticsOpen, setAnalyticsOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [financeOpen, setFinanceOpen] = useState(false);
  const [systemOpen, setSystemOpen] = useState(false);

  const iconProps = { size: 20 };
  
  // Admin nav items
  const ALL_ADMIN_ITEMS = [
    { icon: <LayoutGrid {...iconProps} />, id: 'dashboard', label: 'Dashboard' },
    { icon: <Building2 {...iconProps} />, id: 'entity', label: 'Entity Management', hasChild: true,
      children: [
        { id: 'companies', label: 'Companies' },
        { id: 'transporters', label: 'Transporters' },
        { id: 'drivers', label: 'Drivers' },
      ]
    },
    { icon: <Truck {...iconProps} />, id: 'operations', label: 'Operations', hasChild: true,
      children: [
        { id: 'trips', label: 'Trips Management' },
        { id: 'liveTracking', label: 'Live Tracking' },
        { id: 'loadMonitoring', label: 'Load Monitoring' },
        { id: 'exceptions', label: 'Exceptions & Controls' },
      ]
    },
    { icon: <Wallet {...iconProps} />, id: 'finance', label: 'Finance & Payments', hasChild: true,
      children: [
        { id: 'financeWallets', label: 'Wallets' },
        { id: 'financeTransactions', label: 'Transactions' },
        { id: 'financeRefunds', label: 'Refunds & Adjustments' },
        { id: 'financePayouts', label: 'Payouts' }
      ]
    },
    { icon: <ShieldCheck {...iconProps} />, id: 'security', label: 'Compliance & KYC', hasChild: true,
      children: [
        { id: 'kycVerification', label: 'KYC Verification' },
        { id: 'documentControl', label: 'Document Control' },
        { id: 'bankVerification', label: 'Bank Verification' },
      ]
    },
    { icon: <AlertTriangle {...iconProps} />, id: 'riskMonitoring', label: 'Risk Monitoring' },
    { icon: <Users {...iconProps} />, id: 'reviews', label: 'Reviews & Reputation', hasChild: true,
      children: [
        { id: 'ratingsManagement', label: 'Ratings Management' },
        { id: 'moderation', label: 'Moderation' }
      ]
    },
    { icon: <BarChart3 {...iconProps} />, id: 'analytics', label: 'Analytics & Reports', hasChild: true,
      children: [
        { id: 'analyticsDashboard', label: 'Analytics Dashboard' },
        { id: 'reportsList', label: 'Reports' },
        { id: 'dataExports', label: 'Exports' }
      ]
    },
    { icon: <DollarSign {...iconProps} />, id: 'invoices', label: 'Invoices & Tax' },
    { icon: <UserCircle {...iconProps} />, id: 'admin', label: 'Administration', hasChild: true,
      children: [
        { id: 'adminUsersRoles', label: 'Users & Roles' },
        { id: 'adminAuditLogs', label: 'Audit Logs' },
        { id: 'adminPolicies', label: 'Policy Management' }
      ]
    },
    { icon: <Monitor {...iconProps} />, id: 'system', label: 'System & Integrations', hasChild: true,
      children: [
        { id: 'systemIntegrations', label: 'Integrations' },
        { id: 'systemNotifications', label: 'Notifications' },
        { id: 'systemData', label: 'Data Management' }
      ]
    },
    { icon: <Settings {...iconProps} />, id: 'settings', label: 'Settings' },
    { icon: <Ticket {...iconProps} />, id: 'tickets', label: 'Ticket Management' },
  ];

  let adminNavItems = ALL_ADMIN_ITEMS;

  if (userRole === 'admin') {
    adminNavItems = ALL_ADMIN_ITEMS.filter(i => !['wallet', 'invoices', 'system'].includes(i.id));
  } else if (userRole === 'manager') {
    adminNavItems = ALL_ADMIN_ITEMS.filter(i => !['wallet', 'security', 'riskMonitoring', 'invoices', 'admin', 'system'].includes(i.id));
  } else if (userRole === 'finance') {
    adminNavItems = ALL_ADMIN_ITEMS.filter(i => !['entity', 'operations', 'security', 'riskMonitoring', 'reviews', 'admin', 'system'].includes(i.id));
  } else if (userRole === 'helpdesk') {
    adminNavItems = ALL_ADMIN_ITEMS.filter(i => !['wallet', 'riskMonitoring', 'analytics', 'invoices', 'admin', 'system'].includes(i.id));
  }

  // User nav items (company / transporter)
  const userNavItems = [
    { icon: <LayoutGrid {...iconProps} />, id: 'dashboard', label: 'Dashboard' },
    { icon: <Ticket {...iconProps} />, id: 'userTickets', label: 'My Tickets' },
    { icon: <PlusCircle {...iconProps} />, id: 'raiseTicket', label: 'Raise a Request' },
    { icon: <Settings {...iconProps} />, id: 'settings', label: 'Settings' },
  ];

  const isAdminRole = ['superadmin', 'admin', 'manager', 'finance', 'helpdesk'].includes(userRole);
  const navItems = isAdminRole ? adminNavItems : userNavItems;

  const isEntityChild = ['companies', 'transporters', 'drivers'].includes(activePage);
  const isEntityActive = activePage === 'entity' || isEntityChild;
  
  const isOperationsChild = ['trips', 'liveTracking', 'loadMonitoring', 'exceptions'].includes(activePage);
  const isOperationsActive = activePage === 'operations' || isOperationsChild;
  
  const isSecurityChild = ['kycVerification', 'documentControl', 'bankVerification'].includes(activePage);
  const isSecurityActive = activePage === 'security' || isSecurityChild;

  const isReviewsChild = ['ratingsManagement', 'moderation'].includes(activePage);
  const isReviewsActive = activePage === 'reviews' || isReviewsChild;

  const isAnalyticsChild = ['analyticsDashboard', 'reportsList', 'dataExports'].includes(activePage);
  const isAnalyticsActive = activePage === 'analytics' || isAnalyticsChild;

  const isAdminChild = ['adminUsersRoles', 'adminAuditLogs', 'adminPolicies'].includes(activePage);
  const isAdminActive = activePage === 'admin' || isAdminChild;

  const isFinanceChild = ['financeWallets', 'financeTransactions', 'financeRefunds', 'financePayouts'].includes(activePage);
  const isFinanceActive = activePage === 'finance' || isFinanceChild;

  const isSystemChild = ['systemIntegrations', 'systemNotifications', 'systemData'].includes(activePage);
  const isSystemActive = activePage === 'system' || isSystemChild;

  const handleItemClick = (item) => {
    if (item.hasChild) {
      if (!isExpanded) setIsExpanded(true);
      
      if (item.id === 'entity') {
        const nextState = !entityOpen;
        setEntityOpen(nextState);
        if (nextState) { setOperationsOpen(false); setSecurityOpen(false); setReviewsOpen(false); }
      } else if (item.id === 'operations') {
        const nextState = !operationsOpen;
        setOperationsOpen(nextState);
        if (nextState) { setEntityOpen(false); setSecurityOpen(false); setReviewsOpen(false); }
      } else if (item.id === 'security') {
        const nextState = !securityOpen;
        setSecurityOpen(nextState);
        if (nextState) { setEntityOpen(false); setOperationsOpen(false); setReviewsOpen(false); }
      } else if (item.id === 'reviews') {
        const nextState = !reviewsOpen;
        setReviewsOpen(nextState);
        if (nextState) { setEntityOpen(false); setOperationsOpen(false); setSecurityOpen(false); setAnalyticsOpen(false); }
      } else if (item.id === 'analytics') {
        const nextState = !analyticsOpen;
        setAnalyticsOpen(nextState);
        if (nextState) { setEntityOpen(false); setOperationsOpen(false); setSecurityOpen(false); setReviewsOpen(false); setAdminOpen(false); setFinanceOpen(false); }
      } else if (item.id === 'admin') {
        const nextState = !adminOpen;
        setAdminOpen(nextState);
        if (nextState) { setEntityOpen(false); setOperationsOpen(false); setSecurityOpen(false); setReviewsOpen(false); setAnalyticsOpen(false); setFinanceOpen(false); setSystemOpen(false); }
      } else if (item.id === 'finance') {
        const nextState = !financeOpen;
        setFinanceOpen(nextState);
        if (nextState) { setEntityOpen(false); setOperationsOpen(false); setSecurityOpen(false); setReviewsOpen(false); setAnalyticsOpen(false); setAdminOpen(false); setSystemOpen(false); }
      } else if (item.id === 'system') {
        const nextState = !systemOpen;
        setSystemOpen(nextState);
        if (nextState) { setEntityOpen(false); setOperationsOpen(false); setSecurityOpen(false); setReviewsOpen(false); setAnalyticsOpen(false); setAdminOpen(false); setFinanceOpen(false); }
      }
    } else {
      onNavigate && onNavigate(item.id);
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
          const isActive = item.id === activePage || (item.id === 'entity' && isEntityActive) || (item.id === 'operations' && isOperationsActive) || (item.id === 'security' && isSecurityActive) || (item.id === 'reviews' && isReviewsActive) || (item.id === 'analytics' && isAnalyticsActive) || (item.id === 'admin' && isAdminActive) || (item.id === 'finance' && isFinanceActive) || (item.id === 'system' && isSystemActive);
          const isOpen = (item.id === 'entity' && entityOpen) || (item.id === 'operations' && operationsOpen) || (item.id === 'security' && securityOpen) || (item.id === 'reviews' && reviewsOpen) || (item.id === 'analytics' && analyticsOpen) || (item.id === 'admin' && adminOpen) || (item.id === 'finance' && financeOpen) || (item.id === 'system' && systemOpen);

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
                  backgroundColor: isActive ? 'var(--primary-blue)' : 'transparent',
                  color: isActive ? 'white' : 'var(--text-muted)',
                  border: 'none',
                  cursor: 'pointer',
                  transition: 'background-color 0.2s, color 0.2s',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  flexShrink: 0
                }}
                onMouseOver={(e) => {
                  if(!isActive) {
                    e.currentTarget.style.backgroundColor = 'var(--bg-color)';
                    e.currentTarget.style.color = 'var(--text-main)';
                  }
                }}
                onMouseOut={(e) => {
                  if(!isActive) {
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
                    fontWeight: isActive ? '600' : '500', 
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
                        color: isActive ? 'white' : 'var(--text-lighter)', 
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
                maxHeight: (item.hasChild && isOpen && isExpanded) ? '200px' : '0px',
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
                  const childActive = activePage === child.id;
                  return (
                    <button
                      key={child.id}
                      onClick={() => onNavigate && onNavigate(child.id)}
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
