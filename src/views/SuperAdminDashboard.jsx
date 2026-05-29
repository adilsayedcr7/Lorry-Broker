import React, { useState, useRef, useEffect } from 'react';
import { Truck, FileCheck, DollarSign, AlertTriangle, Users, BarChart2, PieChart as PieChartIcon, Activity, ChevronRight, Download, Plus, Settings, Pencil, LayoutGrid, Clock, Wallet, XCircle, RefreshCcw, Headphones } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

// --- MOCK DATA ---
const REVENUE_DATA = [
  { name: 'Jan', revenue: 450000, margin: 45000 },
  { name: 'Feb', revenue: 520000, margin: 52000 },
  { name: 'Mar', revenue: 680000, margin: 70000 },
  { name: 'Apr', revenue: 640000, margin: 68000 },
  { name: 'May', revenue: 750000, margin: 80000 },
  { name: 'Jun', revenue: 890000, margin: 95000 },
];

const LOAD_VOLUME_DATA = [
  { day: 'Mon', posted: 120, completed: 105 },
  { day: 'Tue', posted: 132, completed: 110 },
  { day: 'Wed', posted: 145, completed: 130 },
  { day: 'Thu', posted: 110, completed: 100 },
  { day: 'Fri', posted: 160, completed: 145 },
  { day: 'Sat', posted: 90, completed: 85 },
  { day: 'Sun', posted: 65, completed: 60 },
];

const USER_DISTRIBUTION = [
  { name: 'Transporters (Fleet Owners)', value: 4500, color: 'var(--semantic-info-text)' },
  { name: 'Drivers', value: 2100, color: 'var(--accent-purple-text)' },
  { name: 'Companies (Consignors)', value: 1200, color: 'var(--semantic-success-text)' },
];

const TICKET_DISTRIBUTION = [
  { name: 'KYC & Compliance', value: 45, color: 'var(--semantic-warning-text)' },
  { name: 'Payment Disputes', value: 30, color: 'var(--semantic-error-text)' },
  { name: 'Tech / App Bugs', value: 15, color: 'var(--accent-indigo-text)' },
  { name: 'General Queries', value: 10, color: 'var(--text-lighter)' },
];

const ALERTS = [
  { id: 1, type: 'kyc', message: '3 new transporter companies await KYC verification.', time: '10 mins ago', color: 'var(--semantic-warning-text)' },
  { id: 2, type: 'settlement', message: 'Settlement failure for Trip #TR-99021 (Amount: ₹45,000).', time: '1 hr ago', color: 'var(--semantic-error-text)' },
  { id: 3, type: 'latency', message: 'High API latency detected from payment gateway partner.', time: '2 hrs ago', color: 'var(--accent-purple-text)' },
  { id: 4, type: 'expired', message: 'Insurance documents for 5 vehicles have expired today.', time: '4 hrs ago', color: 'var(--semantic-warning-text)' },
  { id: 5, type: 'sos', message: 'Driver #D-822 triggered SOS button on Trip #T-990.', time: 'Just now', color: 'var(--semantic-error-text)' },
  { id: 6, type: 'stuck', message: 'Trip #T-882 pending assignment for 6 hours.', time: '3 hrs ago', color: 'var(--semantic-info-text)' },
  { id: 7, type: 'fraud', message: 'High-risk flag: Duplicate RC detected for MP09CD1234.', time: '5 hrs ago', color: 'var(--semantic-error-text)' },
];

const ACTIVITY_FEED = [
  { id: 1, action: 'New Load Posted', detail: 'ABC Logistics posted a 20MT load (Delhi → Mumbai)', time: 'Just now', icon: Truck, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
  { id: 2, action: 'Trip Completed', detail: 'Ramesh Fleet delivered Load #LD-8821 in Pune.', time: '12 mins ago', icon: FileCheck, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
  { id: 3, action: 'User Disputed', detail: 'Ticket #DIS10002 raised for damage claims.', time: '45 mins ago', icon: AlertTriangle, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  { id: 4, action: 'User Onboarded', detail: 'XYZ Transports completed OTP verification.', time: '1 hr ago', icon: Users, color: 'var(--accent-purple-text)', bg: 'var(--accent-purple-bg)' },
];

const TOP_PERFORMERS = [
  { id: 1, name: 'Ramesh Fleet Services', role: 'Transporter', stat: '142 Trips', color: 'var(--semantic-success-text)' },
  { id: 2, name: 'ABC Logistics Pvt Ltd', role: 'Company', stat: '89 Loads', color: 'var(--semantic-info-text)' },
  { id: 3, name: 'SK Transport Corp', role: 'Driver', stat: '56 Matches', color: 'var(--accent-purple-text)' },
];

const STAT_OPTIONS = [
  { label: 'Active Trips', value: '2,481', subtext: 'In-transit right now', icon: Truck, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
  { label: 'Pending Assignment', value: '342', subtext: 'Trips awaiting drivers', icon: Clock, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
  { label: 'Pending KYC', value: '142', subtext: 'Requires admin review', icon: FileCheck, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
  { label: 'Open Escalations', value: '18', subtext: 'Needs immediate action', icon: AlertTriangle, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  { label: 'Total Users', value: '7,800', subtext: 'Registered entities', icon: Users, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
  { label: 'Failed Transactions', value: '24', subtext: 'Today', icon: XCircle, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  { label: 'Platform Revenue', value: '₹1.1L', subtext: 'Commission collected today', icon: Wallet, color: 'var(--accent-purple-text)', bg: 'var(--accent-purple-bg)' },
  { label: 'Total Disputes', value: '42', subtext: 'In last 7 days', icon: AlertTriangle, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  { label: 'Escrow Fund Releases', value: '18', subtext: 'Pending processing', icon: RefreshCcw, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
  { label: 'Open Support Tickets', value: '124', subtext: 'Across all departments', icon: Headphones, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
];

const ALL_CHART_OPTIONS = [
  { key: 'load_volume', label: 'Load Volume Tracking', type: 'graph', group: 'Operations' },
  { key: 'revenue_growth', label: 'Revenue & Margin Growth', type: 'graph', group: 'Finance' },
  { key: 'user_dist', label: 'User Distribution', type: 'pie', group: 'Demographics' },
  { key: 'ticket_dist', label: 'Support Ticket Categories', type: 'pie', group: 'Support' },
  { key: 'heatmap', label: 'Load Demand vs Driver Supply Heatmap', type: 'graph', group: 'Operations' },
  { key: 'avg_cost', label: 'Avg Cost per KM', type: 'graph', group: 'Finance' },
  { key: 'ontime_delivery', label: 'On-Time Delivery Performance %', type: 'graph', group: 'Operations' },
  { key: 'escrow_flow', label: 'Escrow Flow', type: 'graph', group: 'Finance' },
  { key: 'dispute_trend', label: 'Dispute Trend (Monthly)', type: 'graph', group: 'Support' },
  { key: 'platform_fee', label: 'Platform Fee collected', type: 'graph', group: 'Finance' },
  { key: 'fleet_utilisation', label: 'Fleet Utilisation %', type: 'pie', group: 'Operations' },
  { key: 'kyc_approval', label: 'KYC Approval Rate', type: 'pie', group: 'Demographics' },
];

// --- REUSABLE UI COMPONENTS ---
const StatCard = ({ userRole, opt, onChangeLabel, activeStats = [], onNavigate }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dropdownRef = useRef(null);
  
  const Icon = opt.icon;

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isMetricAllowed = (label) => {
    if (userRole === 'superadmin') return true;
    if (['Active Trips', 'Pending Assignment', 'Total Users'].includes(label)) return ['admin', 'manager', 'helpdesk'].includes(userRole);
    if (['Pending KYC'].includes(label)) return ['admin', 'manager', 'helpdesk'].includes(userRole);
    if (['Open Escalations', 'Total Disputes', 'Open Support Tickets'].includes(label)) return true;
    if (['Failed Transactions', 'Platform Revenue', 'Escrow Fund Releases'].includes(label)) return userRole === 'finance'; 
    return true;
  };

  return (
    <div 
      ref={dropdownRef}
      onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}
      onClick={() => onNavigate && onNavigate('dashboard-details', opt.label)}
      style={{
        flex: 1, minWidth: '240px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '24px', boxShadow: 'var(--shadow-sm)', 
        border: isHovered ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'relative', transition: 'all 0.2s', cursor: 'pointer',
        transform: isHovered ? 'translateY(-2px)' : 'none',
        zIndex: isHovered || isDropdownOpen ? 30 : 1
      }}
    >
      <button 
        onClick={(e) => { e.stopPropagation(); setIsDropdownOpen(!isDropdownOpen); }}
        style={{
          position: 'absolute', top: '12px', right: '12px', width: '24px', height: '24px', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-color)',
          border: '1px solid var(--border-light)', color: 'var(--text-lighter)', cursor: 'pointer',
          opacity: isHovered || isDropdownOpen ? 1 : 0, transition: 'opacity 0.15s, background-color 0.15s', zIndex: 10
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
      >
        <Pencil size={11} />
      </button>

      {isDropdownOpen && (
        <div style={{
          position: 'absolute', top: '40px', right: '10px', width: '200px', backgroundColor: 'var(--card-bg)',
          border: '1px solid var(--border-medium)', borderRadius: '10px', boxShadow: 'var(--shadow-md)',
          zIndex: 40, padding: '4px'
        }}>
          {STAT_OPTIONS.filter(o => isMetricAllowed(o.label) && !activeStats.includes(o.label)).length > 0 ? (
            STAT_OPTIONS.filter(o => isMetricAllowed(o.label) && !activeStats.includes(o.label)).map(o => (
              <button
                key={o.label}
                onClick={(e) => {
                  e.stopPropagation();
                  onChangeLabel(o);
                  setIsDropdownOpen(false);
                }}
                style={{
                  width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: '13px',
                  fontWeight: '400', color: 'var(--text-main)',
                  backgroundColor: 'transparent', borderRadius: '6px',
                  cursor: 'pointer', transition: 'background-color 0.1s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                {o.label}
              </button>
            ))
          ) : (
            <div style={{ padding: '12px', fontSize: '12px', color: 'var(--text-lighter)', textAlign: 'center' }}>
              All metrics are currently displayed.
            </div>
          )}
        </div>
      )}

      <div>
        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{opt.label}</span>
        <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginTop: '8px', marginBottom: '4px' }}>{opt.value}</div>
        <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)' }}>{opt.subtext}</span>
      </div>
      <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: opt.bg || (opt.color + '1A'), display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={24} color={opt.color} />
      </div>
    </div>
  );
};

const ChartCard = ({ userRole, title, subtitle, icon: Icon, allOptions, activeKey, currentType, onSelect, children }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dropdownRef = useRef(null);

  const isMetricAllowed = (label) => {
    if (userRole === 'superadmin') return true;
    if (['Active Trips', 'Pending Assignment', 'Total Users'].includes(label)) return ['admin', 'manager', 'helpdesk'].includes(userRole);
    if (['Pending KYC'].includes(label)) return ['admin', 'manager', 'helpdesk'].includes(userRole);
    if (['Open Escalations', 'Total Disputes', 'Open Support Tickets'].includes(label)) return true;
    if (['Failed Transactions', 'Platform Revenue', 'Escrow Fund Releases'].includes(label)) return userRole === 'finance'; 
    return true;
  };

  const isChartAllowed = (key) => {
    if (userRole === 'superadmin') return true;
    if (['load_volume', 'user_dist', 'dispute_trend', 'ontime_delivery'].includes(key)) return ['admin', 'manager', 'helpdesk'].includes(userRole);
    if (['revenue_growth', 'escrow_flow', 'platform_fee', 'avg_cost'].includes(key)) return userRole === 'finance';
    if (key === 'ticket_dist') return ['admin', 'manager', 'helpdesk'].includes(userRole);
    if (key === 'heatmap') return ['admin', 'manager'].includes(userRole);
    if (key === 'fleet_utilisation') return ['admin', 'manager'].includes(userRole);
    if (key === 'kyc_approval') return ['admin', 'helpdesk'].includes(userRole);
    return true;
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const graphGroups = {};
  const pieGroups = {};
  allOptions.forEach(o => {
    if (o.type === 'graph') { (graphGroups[o.group] = graphGroups[o.group] || []).push(o); }
    else { (pieGroups[o.group] = pieGroups[o.group] || []).push(o); }
  });

  return (
    <div 
      ref={dropdownRef}
      onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}
      style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: isHovered ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', height: '100%', position: 'relative', transition: 'border-color 0.2s'
      }}
    >
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        style={{
          position: 'absolute', top: '12px', right: '12px', width: '24px', height: '24px', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-color)',
          border: '1px solid var(--border-light)', color: 'var(--text-lighter)', cursor: 'pointer',
          opacity: isHovered || isDropdownOpen ? 1 : 0, transition: 'opacity 0.15s, background-color 0.15s', zIndex: 2
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
      >
        <Pencil size={11} />
      </button>

      {isDropdownOpen && (
        <div style={{
          position: 'absolute', top: '44px', right: '14px', width: '260px', backgroundColor: 'var(--card-bg)',
          border: '1px solid var(--border-medium)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          zIndex: 30, padding: '6px', maxHeight: '380px', overflowY: 'auto',
        }}>
          {currentType === 'graph' && (
            <>
              <div style={{ padding: '6px 10px 4px', fontSize: '10px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BarChart2 size={11} /> Graphs
              </div>
              {Object.entries(graphGroups).map(([group, items]) => {
                const allowedItems = items.filter(o => isChartAllowed(o.key));
                if (allowedItems.length === 0) return null;
                return (
                  <React.Fragment key={group}>
                    <div style={{ padding: '4px 10px 2px', fontSize: '10px', fontWeight: '600', color: 'var(--border-dark)', letterSpacing: '0.3px' }}>{group}</div>
                    {allowedItems.map(o => (
                      <button
                        key={o.key}
                        onClick={() => { onSelect(o.key, 'graph'); setIsDropdownOpen(false); }}
                        style={{
                          width: '100%', textAlign: 'left', padding: '7px 12px', fontSize: '12px',
                          fontWeight: o.key === activeKey ? '600' : '400',
                          color: o.key === activeKey ? 'var(--primary-blue)' : 'var(--text-main)',
                          backgroundColor: o.key === activeKey ? 'var(--primary-light)' : 'transparent',
                          borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s',
                        }}
                        onMouseOver={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                        onMouseOut={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = 'transparent'; }}
                      >
                        {o.label}
                      </button>
                    ))}
                  </React.Fragment>
                );
              })}
            </>
          )}

          {currentType === 'pie' && (
            <>
              <div style={{ padding: '6px 10px 4px', fontSize: '10px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <PieChartIcon size={11} /> Pie Charts
              </div>
              {Object.entries(pieGroups).map(([group, items]) => {
                const allowedItems = items.filter(o => isChartAllowed(o.key));
                if (allowedItems.length === 0) return null;
                return (
                  <React.Fragment key={group}>
                    <div style={{ padding: '4px 10px 2px', fontSize: '10px', fontWeight: '600', color: 'var(--border-dark)', letterSpacing: '0.3px' }}>{group}</div>
                    {allowedItems.map(o => (
                      <button
                        key={o.key}
                        onClick={() => { onSelect(o.key, 'pie'); setIsDropdownOpen(false); }}
                        style={{
                          width: '100%', textAlign: 'left', padding: '7px 12px', fontSize: '12px',
                          fontWeight: o.key === activeKey ? '600' : '400',
                          color: o.key === activeKey ? 'var(--primary-blue)' : 'var(--text-main)',
                          backgroundColor: o.key === activeKey ? 'var(--primary-light)' : 'transparent',
                          borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s',
                        }}
                        onMouseOver={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                        onMouseOut={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = 'transparent'; }}
                      >
                        {o.label}
                      </button>
                    ))}
                  </React.Fragment>
                );
              })}
            </>
          )}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '24px' }}>
        <div style={{ padding: '8px', backgroundColor: 'var(--primary-light)', borderRadius: '10px' }}>
          <Icon size={18} color="var(--primary-blue)" />
        </div>
        <div>
          <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{title}</h3>
          {subtitle && <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{subtitle}</span>}
        </div>
      </div>
      <div style={{ flex: 1, minHeight: '260px', width: '100%' }}>
        {children}
      </div>
    </div>
  );
};

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', padding: '12px', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>{label}</p>
        {payload.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: entry.color }} />
            <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{entry.name}: <span style={{ fontWeight: '600' }}>{entry.value.toLocaleString()}</span></span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// --- DASHBOARD PAGE ---
const SuperAdminDashboard = ({ userRole = 'superadmin', onNavigate }) => {
  const [currentLayout, setCurrentLayout] = useState('grid');
  const [isLayoutDropdownOpen, setIsLayoutDropdownOpen] = useState(false);
  const layoutDropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (layoutDropdownRef.current && !layoutDropdownRef.current.contains(e.target)) setIsLayoutDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // RBAC Setup
  const isSuper = userRole === 'superadmin';
  const isAdmin = userRole === 'admin';
  const isManager = userRole === 'manager';
  const isFinance = userRole === 'finance';
  const isHelpdesk = userRole === 'helpdesk';

  // Permission Logic
  const canViewAlerts = true; // Everyone sees alerts
  const canViewTopPerformers = isAdmin || isManager || isSuper;
  const canViewActivityFeed = isAdmin || isManager || isSuper || isHelpdesk;
  const canViewQuickActions = true;
  const canAddInternalUser = isSuper;
  const canBulkApproveKYC = isSuper || isAdmin || isHelpdesk;
  const canExportReport = isSuper || isFinance || isAdmin;
  const canResolveSOS = isSuper || isAdmin || isManager || isHelpdesk;
  const canViewViewEscalated = isSuper || isHelpdesk || isAdmin;
  const canViewSystemConfig = isSuper;

  // Role-Based Access for KPI Metrics
  const isMetricAllowed = (label) => {
    if (isSuper) return true;
    if (['Active Trips', 'Pending Assignment', 'Total Users'].includes(label)) return isAdmin || isManager || isHelpdesk;
    if (['Pending KYC'].includes(label)) return isAdmin || isManager || isHelpdesk;
    if (['Open Escalations', 'Total Disputes', 'Open Support Tickets'].includes(label)) return true;
    if (['Failed Transactions', 'Platform Revenue', 'Escrow Fund Releases'].includes(label)) return isFinance; 
    return true;
  };

  // Role-Based Access for Charts
  const isChartAllowed = (key) => {
    if (isSuper) return true;
    if (['load_volume', 'user_dist', 'dispute_trend', 'ontime_delivery'].includes(key)) return isAdmin || isManager || isHelpdesk;
    if (['revenue_growth', 'escrow_flow', 'platform_fee', 'avg_cost'].includes(key)) return isFinance;
    if (key === 'ticket_dist') return isAdmin || isManager || isHelpdesk;
    if (key === 'heatmap') return isAdmin || isManager;
    if (key === 'fleet_utilisation') return isAdmin || isManager;
    if (key === 'kyc_approval') return isAdmin || isHelpdesk;
    return true;
  };

  // Resolve Default Dashbaord Content based on Role
  const getDefaultStatsForRole = () => {
    const allowed = STAT_OPTIONS.filter(opt => isMetricAllowed(opt.label));
    if (allowed.length === 0) return Array(8).fill(STAT_OPTIONS[0]);
    const slots = [];
    for(let i=0; i<8; i++) {
        slots.push(allowed[i % allowed.length]);
    }
    return slots;
  };

  const getDefaultChartsForRole = (type) => {
    const allowed = ALL_CHART_OPTIONS.filter(opt => opt.type === type && isChartAllowed(opt.key));
    if (allowed.length === 0) {
      // Return placeholders if nothing allowed
      return Array(2).fill(ALL_CHART_OPTIONS.find(o => o.type === type) || ALL_CHART_OPTIONS[0]);
    }
    const slots = [];
    const count = 2; 
    for(let i=0; i<count; i++) {
        slots.push(allowed[i % allowed.length]);
    }
    return slots;
  };

  const [activeStats, setActiveStats] = useState(() => getDefaultStatsForRole());
  const [activeGraphs, setActiveGraphs] = useState(() => getDefaultChartsForRole('graph'));
  const [activePies, setActivePies] = useState(() => getDefaultChartsForRole('pie'));

  const handleStatChange = (index, newOpt) => {
    const newStats = [...activeStats];
    newStats[index] = newOpt;
    setActiveStats(newStats);
  };

  // Sync state when role changes
  useEffect(() => {
    setActiveStats(getDefaultStatsForRole());
    setActiveGraphs(getDefaultChartsForRole('graph'));
    setActivePies(getDefaultChartsForRole('pie'));
  }, [userRole]);

  const renderGraph = (key) => {
    if (key === 'load_volume') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={LOAD_VOLUME_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke='var(--bg-color)' />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-lighter)' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-lighter)' }} />
            <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'var(--text-main)', fillOpacity: 0.05 }} />
            <Bar dataKey="posted" name="Loads Posted" fill="var(--semantic-info-text)" radius={[4, 4, 0, 0]} maxBarSize={40} isAnimationActive={false} />
            <Bar dataKey="completed" name="Trips Completed" fill="var(--semantic-success-text)" radius={[4, 4, 0, 0]} maxBarSize={40} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      );
    }
    if (key === 'revenue_growth') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -5, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke='var(--bg-color)' />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-lighter)' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-lighter)' }} tickFormatter={(val) => `₹${val/100000}L`} />
            <RechartsTooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="revenue" name="Total GMV" stroke="var(--accent-purple-text)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, stroke: 'var(--card-bg)', strokeWidth: 2 }} isAnimationActive={false} />
            <Line type="monotone" dataKey="margin" name="Platform Margin" stroke="var(--semantic-warning-text)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6, stroke: 'var(--card-bg)', strokeWidth: 2 }} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      );
    }
    if (key === 'heatmap' || key === 'ontime_delivery' || key === 'escrow_flow' || key === 'dispute_trend' || key === 'avg_cost' || key === 'platform_fee') {
      // Functional placeholders for the remaining metrics using variations of the same data for now
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={LOAD_VOLUME_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke='var(--bg-color)' />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-lighter)' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-lighter)' }} />
            <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: 'var(--text-main)', fillOpacity: 0.05 }} />
            <Bar dataKey="posted" fill={key === 'heatmap' ? 'var(--semantic-error-text)' : 'var(--primary-blue)'} radius={[4, 4, 0, 0]} maxBarSize={40} isAnimationActive={false} />
          </BarChart>
        </ResponsiveContainer>
      );
    }
    return null;
  };

  const renderPie = (key) => {
    const data = (key === 'user_dist' || key === 'kyc_approval') ? USER_DISTRIBUTION : TICKET_DISTRIBUTION;
    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none" isAnimationActive={false}>
            {data.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
          </Pie>
          <RechartsTooltip content={<CustomTooltip />} />
          <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" wrapperStyle={{ fontSize: '12px', color: 'var(--text-muted)' }} />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  // --- REUSABLE WIDGET BLOCKS ---
  const renderGraphsBlock = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)' }}>
      {activeGraphs.map((card, idx) => {
        const opt = ALL_CHART_OPTIONS.find(o => o.key === card.key);
        return (
          <ChartCard 
            key={idx} userRole={userRole} title={opt?.label || ''} subtitle={opt?.group || ''} icon={BarChart2}
            allOptions={ALL_CHART_OPTIONS} activeKey={card.key} currentType={card.type}
            onSelect={(newKey, newType) => {
              const newGraphs = [...activeGraphs]; newGraphs[idx] = { key: newKey, type: newType }; setActiveGraphs(newGraphs);
            }}
          >
            <div style={{ height: '260px', width: '100%' }}>{renderGraph(card.key)}</div>
          </ChartCard>
        );
      })}
    </div>
  );

  const renderPiesBlock = (extraStyles = {}) => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)', ...extraStyles }}>
      {activePies.map((card, idx) => {
        const opt = ALL_CHART_OPTIONS.find(o => o.key === card.key);
        return (
          <ChartCard 
            key={idx} userRole={userRole} title={opt?.label || ''} subtitle={opt?.group || ''} icon={PieChartIcon}
            allOptions={ALL_CHART_OPTIONS} activeKey={card.key} currentType={card.type}
            onSelect={(newKey, newType) => {
              const newPies = [...activePies]; newPies[idx] = { key: newKey, type: newType }; setActivePies(newPies);
            }}
          >
            <div style={{ height: '260px', width: '100%' }}>{renderPie(card.key)}</div>
          </ChartCard>
        );
      })}
    </div>
  );

  const renderAlertsWidget = () => {
    if (!canViewAlerts) return null;
    
    const filteredAlerts = ALERTS.filter(alert => {
      if (alert.type === 'kyc') return isSuper || isAdmin || isManager || isHelpdesk;
      if (alert.type === 'settlement') return isSuper || isFinance;
      if (alert.type === 'latency') return isSuper;
      if (alert.type === 'expired') return isSuper || isAdmin || isManager || isHelpdesk;
      if (alert.type === 'sos') return isSuper || isAdmin || isManager || isHelpdesk;
      if (alert.type === 'stuck') return isSuper || isAdmin || isManager || isHelpdesk;
      if (alert.type === 'fraud') return isSuper || isAdmin;
      return true;
    });

    if (filteredAlerts.length === 0) return null;

    return (
    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)' }}>
        <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={16} color="var(--semantic-error-text)" /> Requires Attention
        </h3>
      </div>
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '24px', flex: 1, overflowY: 'auto', maxHeight: '255px' }}>
        {filteredAlerts.map(alert => {
          const getTargetPage = (type) => {
            if (type === 'kyc') return 'kyc-verification';
            if (type === 'settlement') return 'tickets';
            if (type === 'latency') return 'system-data';
            if (type === 'expired') return 'document-control';
            if (type === 'sos') return 'tickets';
            if (type === 'stuck') return 'tickets';
            if (type === 'fraud') return 'moderation';
            return 'dashboard';
          };
          return (
            <div 
              key={alert.id} 
              onClick={() => onNavigate && onNavigate(getTargetPage(alert.type))}
              style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', cursor: 'pointer', padding: '4px', borderRadius: '8px', transition: 'background-color 0.2s', marginLeft: '-4px' }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: alert.color, marginTop: '6px', flexShrink: 0 }} />
              <div>
                <p style={{ fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.5', margin: '0 0 4px 0', fontWeight: '500' }}>{alert.message}</p>
                <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{alert.time}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
    );
  };

  const renderTopPerformersWidget = () => {
    if (!canViewTopPerformers) return null;
    return (
    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-light)' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Top Performers</h3>
      </div>
      <div style={{ padding: '12px 20px', flex: 1, overflowY: 'auto' }}>
        {TOP_PERFORMERS.map((p, idx) => (
          <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: idx !== TOP_PERFORMERS.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>{p.name}</span>
              <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{p.role}</span>
            </div>
            <span style={{ fontSize: '12px', fontWeight: '700', color: p.color, backgroundColor: `${p.color}15`, padding: '4px 8px', borderRadius: '6px' }}>{p.stat}</span>
          </div>
        ))}
      </div>
    </div>
    );
  };

  const renderActivityFeedWidget = () => {
    if (!canViewActivityFeed) return null;
    return (
    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={16} color="var(--semantic-info-text)" /> Live Activity Feed
        </h3>
        <button style={{ background: 'none', border: 'none', color: 'var(--semantic-info-text)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>View All</button>
      </div>
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '24px', flex: 1, overflowY: 'auto' }}>
        {ACTIVITY_FEED.map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={item.id} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
              {idx !== ACTIVITY_FEED.length - 1 && <div style={{ position: 'absolute', top: '32px', left: '15px', bottom: '-24px', width: '2px', backgroundColor: 'var(--border-light)' }} />}
              <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1, flexShrink: 0 }}>
                <Icon size={14} color={item.color} />
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{item.action}</span>
                  <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>• {item.time}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5' }}>{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
    );
  };

  const renderQuickActionsWidget = () => {
    if (!canViewQuickActions) return null;

    const actionButtonStyle = { 
      padding: '8px 16px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', 
      borderRadius: '8px', color: 'var(--primary-blue)', fontSize: '13px', fontWeight: '600', 
      display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', transition: 'all 0.2s' 
    };

    return (
      <div style={{ 
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', 
        padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap',
        boxShadow: 'var(--shadow-sm)' 
      }}>
        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', marginRight: '8px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          Quick Actions:
        </span>
        
        {canAddInternalUser && (
          <button style={actionButtonStyle} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.borderColor = 'var(--primary-blue)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.borderColor = 'var(--border-medium)'; }}>
            <Plus size={16} /> Add Internal User
          </button>
        )}

        {canBulkApproveKYC && (
          <button style={actionButtonStyle} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.borderColor = 'var(--primary-blue)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.borderColor = 'var(--border-medium)'; }}>
            <FileCheck size={16} /> Bulk KYC Approval
          </button>
        )}

        {canExportReport && (
          <button style={actionButtonStyle} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.borderColor = 'var(--primary-blue)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.borderColor = 'var(--border-medium)'; }}>
            <Download size={16} /> Export Report
          </button>
        )}

        {canResolveSOS && (
          <button style={actionButtonStyle} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.borderColor = 'var(--primary-blue)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.borderColor = 'var(--border-medium)'; }}>
            <AlertTriangle size={16} color="var(--semantic-error-text)" /> Resolve SOS
          </button>
        )}

        {canViewViewEscalated && (
          <button style={actionButtonStyle} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.borderColor = 'var(--primary-blue)'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.borderColor = 'var(--border-medium)'; }}>
            <Activity size={16} /> View Escalated Tickets
          </button>
        )}
      </div>
    );
  };

  // --- LAYOUT CONFIGURATIONS ---

  const renderGridLayout = () => (
    <>
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexWrap: 'wrap', alignItems: 'stretch' }}>
        <div style={{ flex: '3 1 600px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
          {activeStats.map((stat, idx) => (
            <StatCard key={idx} opt={stat} userRole={userRole} onChangeLabel={(newOpt) => handleStatChange(idx, newOpt)} activeStats={activeStats.map(s => s.label)} onNavigate={onNavigate} />
          ))}
        </div>
        <div style={{ flex: '1 1 300px', minWidth: '300px' }}>
          {renderAlertsWidget()}
        </div>
      </div>
      {renderGraphsBlock()}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)', alignItems: 'stretch' }}>
        <div style={{ gridColumn: 'span auto' }}>
          {renderPiesBlock({ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' })}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
          {renderTopPerformersWidget()}
        </div>
      </div>
    </>
  );

  const renderClassicLayout = () => (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        {activeStats.slice(0, 4).map((stat, idx) => (
          <StatCard key={idx} userRole={userRole} opt={stat} activeStats={activeStats.map(s => s.label)} onChangeLabel={(newOpt) => handleStatChange(idx, newOpt)} onNavigate={onNavigate} />
        ))}
      </div>
      {renderGraphsBlock()}
      {renderPiesBlock()}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)' }}>
        {renderAlertsWidget()}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
          {renderTopPerformersWidget()}
        </div>
        {renderActivityFeedWidget()}
      </div>
    </>
  );

  const renderAnalyticsLayout = () => (
    <>
      {renderGraphsBlock()}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        {activeStats.slice(0, 4).map((stat, idx) => (
          <StatCard key={idx} userRole={userRole} opt={stat} activeStats={activeStats.map(s => s.label)} onChangeLabel={(newOpt) => handleStatChange(idx, newOpt)} onNavigate={onNavigate} />
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--island-gap)' }}>
        {renderPiesBlock()}
        {renderActivityFeedWidget()}
      </div>
    </>
  );

  return (
    <div style={{ 
      flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, minHeight: 0, overflowY: 'auto', paddingBottom: '24px' 
    }}>
      
      {/* Header */}
      <div style={{ 
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '16px 24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1.2', margin: 0 }}>
            Platform Overview
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px', marginBottom: 0 }}>
            Super Admin control center and ecosystem health.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          
          {/* Layout Switcher Dropdown */}
          <div ref={layoutDropdownRef} style={{ position: 'relative' }}>
            <button 
              onClick={() => setIsLayoutDropdownOpen(!isLayoutDropdownOpen)}
              style={{
                padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
              }}
            >
              <LayoutGrid size={14} /> 
              {currentLayout === 'grid' ? 'Grid View' : currentLayout === 'classic' ? 'Classic View' : 'Analytics View'}
              <ChevronRight size={14} style={{ transform: isLayoutDropdownOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s', marginLeft: '4px' }} />
            </button>
            {isLayoutDropdownOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: '200px', backgroundColor: 'var(--card-bg)',
                border: '1px solid var(--border-medium)', borderRadius: '10px', boxShadow: 'var(--shadow-md)', zIndex: 50, padding: '4px'
              }}>
                {[
                  { id: 'grid', label: 'Grid View', desc: 'Dense top metrics' },
                  { id: 'classic', label: 'Classic View', desc: 'Standard 4-column' },
                  { id: 'analytics', label: 'Analytics View', desc: 'Graphs prioritized' }
                ].map(l => (
                  <button
                    key={l.id}
                    onClick={() => { setCurrentLayout(l.id); setIsLayoutDropdownOpen(false); }}
                    style={{
                      width: '100%', textAlign: 'left', padding: '10px 12px', 
                      backgroundColor: currentLayout === l.id ? 'var(--primary-light)' : 'transparent', borderRadius: '6px',
                      border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '4px'
                    }}
                    onMouseOver={(e) => { if (currentLayout !== l.id) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                    onMouseOut={(e) => { if (currentLayout !== l.id) e.currentTarget.style.backgroundColor = 'transparent'; }}
                  >
                    <span style={{ fontSize: '13px', fontWeight: currentLayout === l.id ? '600' : '500', color: currentLayout === l.id ? 'var(--primary-blue)' : 'var(--text-main)' }}>
                      {l.label}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{l.desc}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-medium)', margin: '0 4px' }} />

          {canExportReport && (
            <button style={{
              padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)',
              color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
            }}>
              <Download size={14} /> Export Report
            </button>
          )}
        </div>
      </div>
      {renderQuickActionsWidget()}

      {currentLayout === 'grid' && renderGridLayout()}
      {currentLayout === 'classic' && renderClassicLayout()}
      {currentLayout === 'analytics' && renderAnalyticsLayout()}
      
    </div>
  );
};

export default SuperAdminDashboard;
