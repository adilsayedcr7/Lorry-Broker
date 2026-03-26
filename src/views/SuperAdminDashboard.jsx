import React, { useState, useRef, useEffect } from 'react';
import { Truck, FileCheck, DollarSign, AlertTriangle, Users, BarChart2, PieChart as PieChartIcon, Activity, ChevronRight, Download, Plus, Settings } from 'lucide-react';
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

// --- REUSABLE UI COMPONENTS ---
const StatCard = ({ label, value, subtext, icon: Icon, color, bg }) => (
  <div style={{
    flex: 1, minWidth: '220px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
    padding: '24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
    display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between'
  }}>
    <div>
      <span style={{ fontSize: '13px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</span>
      <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginTop: '8px', marginBottom: '4px' }}>{value}</div>
      <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)' }}>{subtext}</span>
    </div>
    <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={24} color={color} />
    </div>
  </div>
);

const ChartCard = ({ title, subtitle, icon: Icon, children }) => (
  <div style={{
    backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
    boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
    display: 'flex', flexDirection: 'column', height: '100%'
  }}>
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
  return (
    <div style={{ padding: '24px 32px', maxWidth: '1440px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Platform Overview</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Super Admin control center and ecosystem health.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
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

      {/* Row 1: The Pulse (Stat Cards) */}
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        <StatCard label="Active Trips" value="2,481" subtext="In-transit right now" icon={Truck} color="#3b82f6" bg="#eff6ff" />
        <StatCard label="Pending KYC" value="142" subtext="Requires admin review" icon={FileCheck} color="#f59e0b" bg="#fffbeb" />
        <StatCard label="Monthly GMV" value="₹4.2 Cr" subtext="+12% from last month" icon={DollarSign} color="#10b981" bg="#ecfdf5" />
        <StatCard label="Open Escalations" value="18" subtext="Needs immediate action" icon={AlertTriangle} color="#ef4444" bg="#fef2f2" />
      </div>

      {/* Row 2: Trends & Operations (Graphs) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
        <ChartCard title="Load Volume Tracking" subtitle="Last 7 Days (Posted vs Completed)" icon={BarChart2}>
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
        </ChartCard>

        <ChartCard title="Revenue & Margin Growth" subtitle="Year-to-Date (Monthly)" icon={Activity}>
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
        </ChartCard>
      </div>

      {/* Row 3: Breakdowns (Pie Charts) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
        <ChartCard title="User Distribution" subtitle="All registered entities on platform" icon={PieChartIcon}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={USER_DISTRIBUTION} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none">
                {USER_DISTRIBUTION.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <RechartsTooltip content={<CustomTooltip />} />
              <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748b' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Support Ticket Categories" subtitle="Active and pending tickets" icon={PieChartIcon}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={TICKET_DISTRIBUTION} cx="50%" cy="50%" innerRadius={70} outerRadius={100} paddingAngle={2} dataKey="value" stroke="none">
                {TICKET_DISTRIBUTION.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <RechartsTooltip content={<CustomTooltip />} />
              <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#64748b' }} />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Row 4: Action & Awareness (Lists) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.5fr', gap: '20px' }}>
        
        {/* Actionable Alerts */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={16} color="#ef4444" /> Requires Attention
            </h3>
          </div>
          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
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

        {/* Top Performers & Quick Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)' }}>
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

          <div style={{ backgroundColor: 'var(--primary-light)', borderRadius: 'var(--card-radius)', border: '1px solid #bfdbfe', padding: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: '#1e40af', margin: 0 }}>Quick Actions</h3>
            <button style={{ width: '100%', padding: '10px', backgroundColor: 'white', border: '1px solid #93c5fd', borderRadius: '8px', color: '#3b82f6', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
              <Plus size={16} /> Add Internal User
            </button>
            <button style={{ width: '100%', padding: '10px', backgroundColor: 'white', border: '1px solid #93c5fd', borderRadius: '8px', color: '#3b82f6', fontSize: '13px', fontWeight: '600', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', cursor: 'pointer' }}>
              <FileCheck size={16} /> Bulk KYC Approval
            </button>
          </div>

        </div>

        {/* Live Activity Feed */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
          <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Activity size={16} color="#3b82f6" /> Live Activity Feed
            </h3>
            <button style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>View All</button>
          </div>
          <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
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

      </div>
      
    </div>
  );
};

export default SuperAdminDashboard;
