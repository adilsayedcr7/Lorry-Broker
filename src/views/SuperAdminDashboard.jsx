import React, { useState, useRef, useEffect } from 'react';
import { Truck, FileCheck, DollarSign, AlertTriangle, Users, BarChart2, PieChart as PieChartIcon, Activity, ChevronRight, Download, Plus, Settings, Pencil, LayoutGrid } from 'lucide-react';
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
  { name: 'Transporters (Fleet Owners)', value: 4500, color: '#3b82f6' },
  { name: 'Brokers', value: 2100, color: '#8b5cf6' },
  { name: 'Companies (Consignors)', value: 1200, color: '#10b981' },
];

const TICKET_DISTRIBUTION = [
  { name: 'KYC & Compliance', value: 45, color: '#f59e0b' },
  { name: 'Payment Disputes', value: 30, color: '#ef4444' },
  { name: 'Tech / App Bugs', value: 15, color: '#6366f1' },
  { name: 'General Queries', value: 10, color: '#94a3b8' },
];

const ALERTS = [
  { id: 1, type: 'kyc', message: '3 new transporter companies await KYC verification.', time: '10 mins ago', color: '#f59e0b', bg: '#fffbeb' },
  { id: 2, type: 'payment', message: 'Settlement failure for Trip #TR-99021 (Amount: ₹45,000).', time: '1 hr ago', color: '#ef4444', bg: '#fef2f2' },
  { id: 3, type: 'system', message: 'High API latency detected from payment gateway partner.', time: '2 hrs ago', color: '#8b5cf6', bg: '#ede9fe' },
];

const ACTIVITY_FEED = [
  { id: 1, action: 'New Load Posted', detail: 'ABC Logistics posted a 20MT load (Delhi → Mumbai)', time: 'Just now', icon: Truck, color: '#3b82f6', bg: '#eff6ff' },
  { id: 2, action: 'Trip Completed', detail: 'Ramesh Fleet delivered Load #LD-8821 in Pune.', time: '12 mins ago', icon: FileCheck, color: '#10b981', bg: '#ecfdf5' },
  { id: 3, action: 'User Disputed', detail: 'Ticket #DIS10002 raised for damage claims.', time: '45 mins ago', icon: AlertTriangle, color: '#ef4444', bg: '#fef2f2' },
  { id: 4, action: 'User Onboarded', detail: 'XYZ Transports completed OTP verification.', time: '1 hr ago', icon: Users, color: '#8b5cf6', bg: '#ede9fe' },
];

const TOP_PERFORMERS = [
  { id: 1, name: 'Ramesh Fleet Services', role: 'Transporter', stat: '142 Trips', color: '#10b981' },
  { id: 2, name: 'ABC Logistics Pvt Ltd', role: 'Company', stat: '89 Loads', color: '#3b82f6' },
  { id: 3, name: 'SK Transport Corp', role: 'Broker', stat: '56 Matches', color: '#8b5cf6' },
];

const STAT_OPTIONS = [
  { label: 'Active Trips', value: '2,481', subtext: 'In-transit right now', icon: Truck, color: '#3b82f6', bg: '#eff6ff' },
  { label: 'Pending KYC', value: '142', subtext: 'Requires admin review', icon: FileCheck, color: '#f59e0b', bg: '#fffbeb' },
  { label: 'Monthly GMV', value: '₹4.2 Cr', subtext: '+12% from last month', icon: DollarSign, color: '#10b981', bg: '#ecfdf5' },
  { label: 'Open Escalations', value: '18', subtext: 'Needs immediate action', icon: AlertTriangle, color: '#ef4444', bg: '#fef2f2' },
  { label: 'Total Users', value: '7,800', subtext: 'Registered entities', icon: Users, color: '#8b5cf6', bg: '#ede9fe' },
  { label: 'System Uptime', value: '99.9%', subtext: 'Last 30 days', icon: Activity, color: '#10b981', bg: '#ecfdf5' },
];

const ALL_CHART_OPTIONS = [
  { key: 'load_volume', label: 'Load Volume Tracking', type: 'graph', group: 'Operations' },
  { key: 'revenue', label: 'Revenue & Margin Growth', type: 'graph', group: 'Finance' },
  { key: 'user_dist', label: 'User Distribution', type: 'pie', group: 'Demographics' },
  { key: 'ticket_dist', label: 'Support Ticket Categories', type: 'pie', group: 'Support' },
];

// --- REUSABLE UI COMPONENTS ---
const StatCard = ({ opt, onChangeLabel, activeStats = [] }) => {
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

  return (
    <div 
      ref={dropdownRef}
      onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}
      style={{
        flex: 1, minWidth: '220px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '24px', boxShadow: 'var(--shadow-sm)', 
        border: isHovered ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        position: 'relative', transition: 'all 0.2s', cursor: 'default'
      }}
    >
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        style={{
          position: 'absolute', top: '12px', right: '12px', width: '24px', height: '24px', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f9',
          border: '1px solid var(--border-light)', color: 'var(--text-lighter)', cursor: 'pointer',
          opacity: isHovered || isDropdownOpen ? 1 : 0, transition: 'opacity 0.15s, background-color 0.15s', zIndex: 2
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
      >
        <Pencil size={11} />
      </button>

      {isDropdownOpen && (
        <div style={{
          position: 'absolute', top: '40px', right: '10px', width: '200px', backgroundColor: 'white',
          border: '1px solid var(--border-medium)', borderRadius: '10px', boxShadow: 'var(--shadow-md)',
          zIndex: 20, padding: '4px'
        }}>
          {STAT_OPTIONS.filter(o => !activeStats.includes(o.label)).length > 0 ? (
            STAT_OPTIONS.filter(o => !activeStats.includes(o.label)).map(o => (
              <button
                key={o.label}
                onClick={() => { onChangeLabel(o); setIsDropdownOpen(false); }}
                style={{
                  width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: '13px',
                  fontWeight: '400', color: 'var(--text-main)',
                  backgroundColor: 'transparent', borderRadius: '6px',
                  cursor: 'pointer', transition: 'background-color 0.1s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                {o.label}
              </button>
            ))
          ) : (
            <div style={{ padding: '12px', fontSize: '12px', color: '#94a3b8', textAlign: 'center' }}>
              All metrics are currently displayed.
            </div>
          )}
        </div>
      )}

      <div>
        <span style={{ fontSize: '13px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{opt.label}</span>
        <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginTop: '8px', marginBottom: '4px' }}>{opt.value}</div>
        <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)' }}>{opt.subtext}</span>
      </div>
      <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: opt.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <Icon size={24} color={opt.color} />
      </div>
    </div>
  );
};

const ChartCard = ({ title, subtitle, icon: Icon, allOptions, activeKey, currentType, onSelect, children }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dropdownRef = useRef(null);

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
          position: 'absolute', top: '14px', right: '14px', width: '26px', height: '26px', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f9',
          border: '1px solid var(--border-light)', color: 'var(--text-lighter)', cursor: 'pointer',
          opacity: isHovered || isDropdownOpen ? 1 : 0, transition: 'opacity 0.15s, background-color 0.15s', zIndex: 2
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
      >
        <Pencil size={11} />
      </button>

      {isDropdownOpen && (
        <div style={{
          position: 'absolute', top: '44px', right: '14px', width: '260px', backgroundColor: 'white',
          border: '1px solid var(--border-medium)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          zIndex: 30, padding: '6px', maxHeight: '380px', overflowY: 'auto',
        }}>
          {currentType === 'graph' && (
            <>
              <div style={{ padding: '6px 10px 4px', fontSize: '10px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BarChart2 size={11} /> Graphs
              </div>
              {Object.entries(graphGroups).map(([group, items]) => (
                <React.Fragment key={group}>
                  <div style={{ padding: '4px 10px 2px', fontSize: '10px', fontWeight: '600', color: '#cbd5e1', letterSpacing: '0.3px' }}>{group}</div>
                  {items.map(o => (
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
                      onMouseOver={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                      onMouseOut={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      {o.label}
                    </button>
                  ))}
                </React.Fragment>
              ))}
            </>
          )}

          {currentType === 'pie' && (
            <>
              <div style={{ padding: '6px 10px 4px', fontSize: '10px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <PieChartIcon size={11} /> Pie Charts
              </div>
              {Object.entries(pieGroups).map(([group, items]) => (
                <React.Fragment key={group}>
                  <div style={{ padding: '4px 10px 2px', fontSize: '10px', fontWeight: '600', color: '#cbd5e1', letterSpacing: '0.3px' }}>{group}</div>
                  {items.map(o => (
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
                      onMouseOver={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                      onMouseOut={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      {o.label}
                    </button>
                  ))}
                </React.Fragment>
              ))}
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
          {subtitle && <span style={{ fontSize: '12px', color: '#94a3b8' }}>{subtitle}</span>}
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
      <div style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '12px', borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
        <p style={{ margin: '0 0 8px 0', fontSize: '12px', fontWeight: '600', color: '#64748b' }}>{label}</p>
        {payload.map((entry, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: entry.color }} />
            <span style={{ fontSize: '13px', color: '#334155' }}>{entry.name}: <span style={{ fontWeight: '600' }}>{entry.value.toLocaleString()}</span></span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

// --- DASHBOARD PAGE ---
const SuperAdminDashboard = () => {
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

  // Use all 6 stat options for the grid layout
  const [activeStats, setActiveStats] = useState([
    STAT_OPTIONS[0], STAT_OPTIONS[1], STAT_OPTIONS[2], 
    STAT_OPTIONS[3], STAT_OPTIONS[4], STAT_OPTIONS[5]
  ]);

  const [activeGraphs, setActiveGraphs] = useState([
    { key: 'load_volume', type: 'graph' },
    { key: 'revenue', type: 'graph' }
  ]);

  const [activePies, setActivePies] = useState([
    { key: 'user_dist', type: 'pie' },
    { key: 'ticket_dist', type: 'pie' }
  ]);

  const handleStatChange = (index, newOpt) => {
    const newStats = [...activeStats];
    newStats[index] = newOpt;
    setActiveStats(newStats);
  };

  const renderGraph = (key) => {
    if (key === 'load_volume') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={LOAD_VOLUME_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} />
            <RechartsTooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
            <Bar dataKey="posted" name="Loads Posted" fill="#3b82f6" radius={[4, 4, 0, 0]} maxBarSize={40} />
            <Bar dataKey="completed" name="Trips Completed" fill="#10b981" radius={[4, 4, 0, 0]} maxBarSize={40} />
          </BarChart>
        </ResponsiveContainer>
      );
    }
    if (key === 'revenue') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -5, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} dy={10} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#94a3b8' }} tickFormatter={(val) => `₹${val/100000}L`} />
            <RechartsTooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="revenue" name="Total GMV" stroke="#8b5cf6" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
            <Line type="monotone" dataKey="margin" name="Platform Margin" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      );
    }
    return null;
  };

  const renderPie = (key) => {
    if (key === 'user_dist') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={USER_DISTRIBUTION} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none">
              {USER_DISTRIBUTION.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
            </Pie>
            <RechartsTooltip content={<CustomTooltip />} />
            <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748b' }} />
          </PieChart>
        </ResponsiveContainer>
      );
    }
    if (key === 'ticket_dist') {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie data={TICKET_DISTRIBUTION} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none">
              {TICKET_DISTRIBUTION.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
            </Pie>
            <RechartsTooltip content={<CustomTooltip />} />
            <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748b' }} />
          </PieChart>
        </ResponsiveContainer>
      );
    }
    return null;
  };

  // --- REUSABLE WIDGET BLOCKS ---
  const renderGraphsBlock = () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px' }}>
      {activeGraphs.map((card, idx) => {
        const opt = ALL_CHART_OPTIONS.find(o => o.key === card.key);
        return (
          <ChartCard 
            key={idx} title={opt?.label || ''} subtitle={opt?.group || ''} icon={BarChart2}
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
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '20px', ...extraStyles }}>
      {activePies.map((card, idx) => {
        const opt = ALL_CHART_OPTIONS.find(o => o.key === card.key);
        return (
          <ChartCard 
            key={idx} title={opt?.label || ''} subtitle={opt?.group || ''} icon={PieChartIcon}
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

  const renderAlertsWidget = () => (
    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)' }}>
        <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <AlertTriangle size={16} color="#ef4444" /> Requires Attention
        </h3>
      </div>
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1, overflowY: 'auto' }}>
        {ALERTS.map(alert => (
          <div key={alert.id} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: alert.color, marginTop: '6px', flexShrink: 0 }} />
            <div>
              <p style={{ fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.5', margin: '0 0 4px 0', fontWeight: '500' }}>{alert.message}</p>
              <span style={{ fontSize: '11px', color: '#94a3b8' }}>{alert.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTopPerformersWidget = () => (
    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', height: '100%' }}>
      <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-light)' }}>
        <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Top Performers</h3>
      </div>
      <div style={{ padding: '12px 20px' }}>
        {TOP_PERFORMERS.map((p, idx) => (
          <div key={p.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: idx !== TOP_PERFORMERS.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
            <div>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>{p.name}</span>
              <span style={{ fontSize: '11px', color: '#94a3b8' }}>{p.role}</span>
            </div>
            <span style={{ fontSize: '12px', fontWeight: '700', color: p.color, backgroundColor: `${p.color}15`, padding: '4px 8px', borderRadius: '6px' }}>{p.stat}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderActivityFeedWidget = () => (
    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Activity size={16} color="#3b82f6" /> Live Activity Feed
        </h3>
        <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>View All</button>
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
                  <span style={{ fontSize: '11px', color: '#94a3b8' }}>• {item.time}</span>
                </div>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5' }}>{item.detail}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );

  const renderQuickActionsWidget = () => (
    <div style={{ backgroundColor: 'var(--primary-light)', borderRadius: 'var(--card-radius)', border: '1px solid #bfdbfe', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px', height: '100%' }}>
      <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1e40af', margin: 0 }}>Quick Actions</h3>
      <button style={{ width: '100%', padding: '10px', backgroundColor: 'white', border: '1px solid #93c5fd', borderRadius: '8px', color: '#3b82f6', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
        <Plus size={16} /> Add Internal User
      </button>
      <button style={{ width: '100%', padding: '10px', backgroundColor: 'white', border: '1px solid #93c5fd', borderRadius: '8px', color: '#3b82f6', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
        <FileCheck size={16} /> Bulk KYC Approval
      </button>
    </div>
  );

  // --- LAYOUT CONFIGURATIONS ---

  const renderGridLayout = () => (
    <>
      <div style={{ display: 'flex', gap: '20px', flexDirection: 'row', alignItems: 'stretch' }}>
        <div style={{ flex: 3, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          {activeStats.map((stat, idx) => (
            <StatCard key={idx} opt={stat} activeStats={activeStats.map(s => s.label)} onChangeLabel={(newOpt) => handleStatChange(idx, newOpt)} />
          ))}
        </div>
        <div style={{ flex: 1, minWidth: '300px' }}>
          {renderAlertsWidget()}
        </div>
      </div>
      {renderGraphsBlock()}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '20px' }}>
        <div style={{ gridColumn: 'span 2', height: '100%' }}>
          {renderPiesBlock({ height: '100%' })}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: '100%' }}>
          {renderTopPerformersWidget()}
          {renderQuickActionsWidget()}
        </div>
      </div>
    </>
  );

  const renderClassicLayout = () => (
    <>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {activeStats.slice(0, 4).map((stat, idx) => (
          <StatCard key={idx} opt={stat} activeStats={activeStats.map(s => s.label)} onChangeLabel={(newOpt) => handleStatChange(idx, newOpt)} />
        ))}
      </div>
      {renderGraphsBlock()}
      {renderPiesBlock()}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.5fr', gap: '20px' }}>
        {renderAlertsWidget()}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {renderTopPerformersWidget()}
          {renderQuickActionsWidget()}
        </div>
        {renderActivityFeedWidget()}
      </div>
    </>
  );

  const renderAnalyticsLayout = () => (
    <>
      {renderGraphsBlock()}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {activeStats.slice(0, 4).map((stat, idx) => (
          <StatCard key={idx} opt={stat} activeStats={activeStats.map(s => s.label)} onChangeLabel={(newOpt) => handleStatChange(idx, newOpt)} />
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '20px' }}>
        {renderPiesBlock()}
        {renderActivityFeedWidget()}
      </div>
    </>
  );

  return (
    <div style={{ 
      flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' 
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
                padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: '#f8fafc',
                color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
              }}
            >
              <LayoutGrid size={14} /> 
              {currentLayout === 'grid' ? 'Grid View' : currentLayout === 'classic' ? 'Classic View' : 'Analytics View'}
              <ChevronRight size={14} style={{ transform: isLayoutDropdownOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s', marginLeft: '4px' }} />
            </button>
            {isLayoutDropdownOpen && (
              <div style={{
                position: 'absolute', top: 'calc(100% + 8px)', right: 0, width: '200px', backgroundColor: 'white',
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
                    onMouseOver={(e) => { if (currentLayout !== l.id) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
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

          <button style={{
            padding: '8px 16px', borderRadius: '8px', border: '1px solid #e2e8f0', backgroundColor: 'white',
            color: '#64748b', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'
          }}>
            <Download size={14} /> Export Report
          </button>
          <button style={{
            padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--primary-blue)',
            color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
          }}>
            <Settings size={14} /> System Config
          </button>
        </div>
      </div>

      {currentLayout === 'grid' && renderGridLayout()}
      {currentLayout === 'classic' && renderClassicLayout()}
      {currentLayout === 'analytics' && renderAnalyticsLayout()}
      
    </div>
  );
};

export default SuperAdminDashboard;
