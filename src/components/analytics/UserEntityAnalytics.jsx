import React, { useState, useEffect } from 'react';
import { Users, UserPlus, ShieldAlert, FileSignature, Star, Clock, DownloadCloud, Building2, Truck } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell } from 'recharts';
import { getEntityMetrics } from '../../services/analyticsService';

export const UserEntityAnalytics = ({ dateRange, compare }) => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        setLoading(true);
        const data = await getEntityMetrics();
        setMetrics(data);
      } catch (err) {
        console.error('Failed to fetch entity metrics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  const USER_DISTRIBUTION = [
    { name: 'Transporters', value: metrics?.transporters?.total || 0, color: '#3b82f6' },
    { name: 'Companies/Shippers', value: metrics?.companies?.total || 0, color: '#8b5cf6' },
    { name: 'Drivers', value: metrics?.drivers?.total || 0, color: '#10b981' }
  ];

  const TICKET_CATEGORIES = [
    { name: 'Payment Disputes', value: 45, color: '#ef4444' },
    { name: 'Tech / App Bugs', value: 25, color: '#f59e0b' },
    { name: 'KYC & Compliance', value: 20, color: '#3b82f6' },
    { name: 'General Queries', value: 10, color: '#8b5cf6' }
  ];

  const KYC_FUNNEL = [
    { month: 'Jan', 'Signed Up': 400, 'KYC Submitted': 320, 'Approved': 280 },
    { month: 'Feb', 'Signed Up': 550, 'KYC Submitted': 450, 'Approved': 390 },
    { month: 'Mar', 'Signed Up': 480, 'KYC Submitted': 400, 'Approved': 350 }
  ];

  const StatCard = ({ title, value, icon, subValue, alert = false, isLoading }) => (
    <div style={{
      backgroundColor: alert ? 'var(--semantic-error-bg)' : 'var(--card-bg)', 
      borderRadius: 'var(--card-radius)', padding: '24px',
      border: `1px solid ${alert ? 'var(--semantic-error-border)' : 'var(--border-medium)'}`, 
      boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '12px',
      minHeight: '140px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '13px', fontWeight: '600', color: alert ? 'var(--semantic-error-text)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {title}
        </h3>
        <div style={{ color: alert ? 'var(--semantic-error-text)' : 'var(--text-lighter)' }}>{icon}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <span style={{ fontSize: '28px', fontWeight: '700', color: alert ? 'var(--semantic-error-text)' : 'var(--text-main)' }}>
          {isLoading ? '...' : value}
        </span>
      </div>
      {subValue && !isLoading && (
        <span style={{ fontSize: '12px', fontWeight: '500', color: alert ? 'rgba(220, 38, 38, 0.7)' : 'var(--text-muted)' }}>
          {subValue}
        </span>
      )}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      {/* KPI Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        <StatCard title="Total Registered Entities" value={(metrics?.companies?.total || 0) + (metrics?.transporters?.total || 0) + (metrics?.drivers?.total || 0)} icon={<Users size={18} />} subValue="All time count" isLoading={loading} />
        <StatCard title="Companies Approved" value={metrics?.companies?.approved || 0} icon={<Building2 size={18} />} subValue={`${metrics?.companies?.pending || 0} Pending KYC`} isLoading={loading} />
        <StatCard title="Transporters Approved" value={metrics?.transporters?.approved || 0} icon={<Truck size={18} />} subValue={`${metrics?.transporters?.pending || 0} Pending KYC`} isLoading={loading} />
        <StatCard title="Action Required (KYC)" value={(metrics?.companies?.pending || 0) + (metrics?.transporters?.pending || 0)} icon={<Clock size={18} />} alert={true} subValue="Tickets on hold" isLoading={loading} />
        <StatCard title="Active Drivers" value="2,850" icon={<Users size={18} />} subValue="Active in last 30 days" />
        <StatCard title="Platform Avg Rating" value="4.6 / 5" icon={<Star size={18} />} subValue="Across all rated trips" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: 'var(--island-gap)' }}>
        {/* User Distribution */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Entity Distribution</h2>
          <div style={{ flex: 1, minHeight: '220px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={USER_DISTRIBUTION} innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
                  {USER_DISTRIBUTION.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
              <p style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>4.3k</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Total</p>
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px', justifyContent: 'center' }}>
             {USER_DISTRIBUTION.map((s,i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                   <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: s.color }} />
                   <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{s.name} ({s.value})</span>
                </div>
             ))}
          </div>
        </div>

        {/* KYC Funnel */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>Registration & KYC Funnel</h2>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={KYC_FUNNEL} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="Signed Up" fill="var(--primary-light)" radius={[2, 2, 0, 0]} maxBarSize={30} />
                <Bar dataKey="KYC Submitted" fill="var(--primary-blue)" radius={[2, 2, 0, 0]} maxBarSize={30} />
                <Bar dataKey="Approved" fill="#10b981" radius={[2, 2, 0, 0]} maxBarSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Tickets */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Support Ticket Categories</h2>
          <div style={{ flex: 1, minHeight: '220px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={TICKET_CATEGORIES} innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
                  {TICKET_CATEGORIES.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} formatter={(val)=>`${val}%`} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
              <ShieldAlert size={24} color="var(--text-lighter)" />
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginTop: '16px', justifyContent: 'center' }}>
             {TICKET_CATEGORIES.map((s,i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                   <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: s.color }} />
                   <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{s.name} ({s.value}%)</span>
                </div>
             ))}
          </div>
        </div>
      </div>
      
      {/* Top Performers */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
             <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>Top Platform Performers</h2>
             <div style={{ display: 'flex', gap: '8px' }}>
                <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px' }} defaultValue="revenue">
                   <option value="trips">By Completed Trips</option>
                   <option value="revenue">By Generated Revenue</option>
                   <option value="rating">By Average Rating</option>
                </select>
             </div>
        </div>
        <div style={{ overflowX: 'auto' }}>
           <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
             <thead style={{ borderBottom: '1px solid var(--border-medium)' }}>
               <tr>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Entity Name</th>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Entity Type</th>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Trips</th>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Rating</th>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Revenue Gen</th>
               </tr>
             </thead>
             <tbody>
               {[
                 {n:'Ramesh Fleet Logi', t:'Transporter', c:420, r:'4.8', v:'₹14.2L'},
                 {n:'Express Lines', t:'Transporter', c:380, r:'4.6', v:'₹11.8L'},
                 {n:'Balaji Cements', t:'Company', c:290, r:'4.9', v:'₹9.4L'},
                 {n:'MD Logistics', t:'Transporter', c:210, r:'4.4', v:'₹7.2L'},
               ].map((r, i) => (
                 <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                   <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>{r.n}</td>
                   <td style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-muted)' }}>{r.t}</td>
                   <td style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-main)' }}>{r.c}</td>
                   <td style={{ padding: '12px 16px', fontSize: '13px', color: '#f59e0b', fontWeight: '600' }}>★ {r.r}</td>
                   <td style={{ padding: '12px 16px', fontSize: '13px', color: '#10b981', fontWeight: '600' }}>{r.v}</td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
      </div>

    </div>
  );
};
