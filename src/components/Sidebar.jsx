import React, { useState } from 'react';
import { 
  LayoutGrid, Building2, Truck, Wallet, ShieldCheck, 
  MessageSquare, Users, BarChart3, DollarSign, UserCircle, 
  Monitor, Settings, Ticket, ChevronDown, PanelLeftClose, PanelLeftOpen,
  PlusCircle
} from 'lucide-react';

const Sidebar = ({ activePage, onNavigate, userRole = 'admin' }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [entityOpen, setEntityOpen] = useState(false);
  const [operationsOpen, setOperationsOpen] = useState(false);
  const [securityOpen, setSecurityOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);

  const iconProps = { size: 20 };
  
  // Admin nav items
  const adminNavItems = [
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
    { icon: <Wallet {...iconProps} />, id: 'wallet', label: 'Finance & Payments' },
    { icon: <ShieldCheck {...iconProps} />, id: 'security', label: 'Compliance & KYC', hasChild: true,
      children: [
        { id: 'kycVerification', label: 'KYC Verification' },
        { id: 'documentControl', label: 'Document Control' },
        { id: 'bankVerification', label: 'Bank Verification' },
      ]
    },
    { icon: <MessageSquare {...iconProps} />, id: 'disputes', label: 'Disputes & Risk' },
    { icon: <Users {...iconProps} />, id: 'reviews', label: 'Reviews & Reputation', hasChild: true,
      children: [
        { id: 'ratingsManagement', label: 'Ratings Management' },
        { id: 'moderation', label: 'Moderation' }
      ]
    },
    { icon: <BarChart3 {...iconProps} />, id: 'analytics', label: 'Analytics & Reports' },
    { icon: <DollarSign {...iconProps} />, id: 'invoices', label: 'Invoices & Tax' },
    { icon: <UserCircle {...iconProps} />, id: 'admin', label: 'Administration' },
    { icon: <Monitor {...iconProps} />, id: 'system', label: 'System & Integrations' },
    { icon: <Settings {...iconProps} />, id: 'settings', label: 'Settings' },
    { icon: <Ticket {...iconProps} />, id: 'tickets', label: 'Ticket Management' },
  ];

  // User nav items (company / transporter)
  const userNavItems = [
    { icon: <LayoutGrid {...iconProps} />, id: 'dashboard', label: 'Dashboard' },
    { icon: <Ticket {...iconProps} />, id: 'userTickets', label: 'My Tickets' },
    { icon: <PlusCircle {...iconProps} />, id: 'raiseTicket', label: 'Raise a Request' },
    { icon: <Settings {...iconProps} />, id: 'settings', label: 'Settings' },
  ];

  const navItems = userRole === 'admin' ? adminNavItems : userNavItems;

  const isEntityChild = ['companies', 'transporters', 'drivers'].includes(activePage);
  const isEntityActive = activePage === 'entity' || isEntityChild;
  
  const isOperationsChild = ['trips', 'liveTracking', 'loadMonitoring', 'exceptions'].includes(activePage);
  const isOperationsActive = activePage === 'operations' || isOperationsChild;
  
  const isSecurityChild = ['kycVerification', 'documentControl', 'bankVerification'].includes(activePage);
  const isSecurityActive = activePage === 'security' || isSecurityChild;

  const isReviewsChild = ['ratingsManagement', 'moderation'].includes(activePage);
  const isReviewsActive = activePage === 'reviews' || isReviewsChild;

  const handleItemClick = (item) => {
    if (item.hasChild) {
      if (item.id === 'entity') {
        if (isExpanded) {
          setEntityOpen(!entityOpen);
        } else {
          setIsExpanded(true);
          setEntityOpen(true);
        }
      } else if (item.id === 'operations') {
        if (isExpanded) {
          setOperationsOpen(!operationsOpen);
        } else {
          setIsExpanded(true);
          setOperationsOpen(true);
        }
      } else if (item.id === 'security') {
        if (isExpanded) {
          setSecurityOpen(!securityOpen);
        } else {
          setIsExpanded(true);
          setSecurityOpen(true);
        }
      } else if (item.id === 'reviews') {
        if (isExpanded) {
          setReviewsOpen(!reviewsOpen);
        } else {
          setIsExpanded(true);
          setReviewsOpen(true);
        }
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
      transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1), min-width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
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
          background: userRole === 'admin' 
            ? 'linear-gradient(135deg, #3E63DD, #5E81F4)' 
            : 'linear-gradient(135deg, #059669, #34d399)',
          borderRadius: '14px',
          color: 'white',
          fontWeight: 'bold',
          fontSize: '22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          boxShadow: userRole === 'admin' 
            ? '0 4px 12px rgba(62, 99, 221, 0.3)' 
            : '0 4px 12px rgba(5, 150, 105, 0.3)'
        }}>
          {userRole === 'admin' ? 'W' : 'LB'}
        </div>
        <div style={{
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          transition: 'width 0.3s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          width: isExpanded ? '160px' : '0px',
          opacity: isExpanded ? 1 : 0,
        }}>
          <span style={{ 
            marginLeft: '12px', fontWeight: '700', fontSize: '20px', 
            color: 'var(--text-main)', letterSpacing: '0.5px',
            whiteSpace: 'nowrap'
          }}>
            {userRole === 'admin' ? 'WELLIT' : 'Lorry Broker'}
          </span>
          {userRole !== 'admin' && (
            <span style={{
              marginLeft: '12px', fontSize: '11px', fontWeight: '600',
              color: userRole === 'company' ? '#2563eb' : '#7c3aed',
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
          const isActive = item.id === activePage || (item.id === 'entity' && isEntityActive) || (item.id === 'operations' && isOperationsActive) || (item.id === 'security' && isSecurityActive) || (item.id === 'reviews' && isReviewsActive);
          const isOpen = (item.id === 'entity' && entityOpen) || (item.id === 'operations' && operationsOpen) || (item.id === 'security' && securityOpen) || (item.id === 'reviews' && reviewsOpen);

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
                    e.currentTarget.style.backgroundColor = '#f1f5f9';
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
                  transition: 'opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1), width 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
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
                          e.currentTarget.style.backgroundColor = '#f8fafc';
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

      {/* Collapse / Expand Toggle Button */}
      <div style={{
        width: '100%',
        borderTop: '1px solid var(--border-light)',
        marginTop: '16px',
        paddingTop: '16px',
        display: 'flex',
        flexShrink: 0
      }}>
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
            backgroundColor: '#f1f5f9',
            border: '1px solid var(--border-medium)',
            color: 'var(--text-muted)',
            cursor: 'pointer',
            transition: 'background-color 0.2s, color 0.2s',
            whiteSpace: 'nowrap',
            overflow: 'hidden'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = '#e2e8f0';
            e.currentTarget.style.color = 'var(--text-main)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = '#f1f5f9';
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

export default Sidebar;
