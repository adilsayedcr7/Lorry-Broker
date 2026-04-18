import React from 'react';
import { Activity, Server, Smartphone, CreditCard, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Line, ComposedChart, Legend, ReferenceLine, Cell } from 'recharts';

const UPTIME_DATA = [
  { day: '01', uptime: 100 }, { day: '05', uptime: 99.99 }, { day: '10', uptime: 100 }, 
  { day: '15', uptime: 99.95 }, { day: '20', uptime: 99.98 }, { day: '25', uptime: 100 }, { day: '30', uptime: 100 }
];

const API_LATENCY = [
  { endpoint: '/api/v1/auth', latency: 450 },
  { endpoint: '/api/v1/trips/sync', latency: 820 },
  { endpoint: '/api/v1/wallet/balance', latency: 610 },
  { endpoint: '/api/v1/gps/live', latency: 310 },
  { endpoint: '/api/v1/documents/upload', latency: 1250 }
];

const OTP_DATA = [
  { channel: 'SMS', success: 94, fail: 6 },
  { channel: 'WhatsApp', success: 98, fail: 2 },
  { channel: 'Email', success: 99.5, fail: 0.5 }
];

const GATEWAY_DATA = [
  { day: 'Mon', success: 92, failed: 5, timeout: 3 },
  { day: 'Tue', success: 95, failed: 3, timeout: 2 },
  { day: 'Wed', success: 88, failed: 8, timeout: 4 },
  { day: 'Thu', success: 96, failed: 2, timeout: 2 },
  { day: 'Fri', success: 91, failed: 6, timeout: 3 }
];

export const SystemPerformanceAnalytics = ({ dateRange, compare }) => {

  const StatCard = ({ title, value, icon, subValue, alert = false }) => (
    <div style={{
      backgroundColor: alert ? 'var(--semantic-error-bg)' : 'var(--card-bg)', 
      borderRadius: 'var(--card-radius)', padding: '24px',
      border: `1px solid ${alert ? 'var(--semantic-error-border)' : 'var(--border-medium)'}`, 
      boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column', gap: '12px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '13px', fontWeight: '600', color: alert ? 'var(--semantic-error-text)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {title}
        </h3>
        <div style={{ color: alert ? 'var(--semantic-error-text)' : 'var(--text-lighter)' }}>{icon}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <span style={{ fontSize: '28px', fontWeight: '700', color: alert ? 'var(--semantic-error-text)' : 'var(--text-main)' }}>
          {value}
        </span>
      </div>
      {subValue && (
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
        <StatCard title="System Uptime" value="99.98%" icon={<Activity size={18} />} subValue="Last 30 Days" />
        <StatCard title="Avg API Response" value="184 ms" icon={<Server size={18} />} subValue="Platform Average latency" />
        <StatCard title="OTP Delivery Success" value="97.3%" icon={<Smartphone size={18} />} subValue="Across all channels" />
        <StatCard title="Gateway Success Rate" value="92.4%" icon={<CreditCard size={18} />} alert={true} subValue="Threshold: 95% (Warning)" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--island-gap)' }}>
        
        {/* System Uptime */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>System Uptime (%)</h2>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={UPTIME_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis domain={['dataMin - 0.05', 100]} stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
                <ReferenceLine y={99.9} stroke="#ef4444" strokeDasharray="3 3" label={{ position: 'insideTopLeft', value: 'SLA (99.9%)', fill: '#ef4444', fontSize: 11 }} />
                <Line type="stepAfter" dataKey="uptime" name="Uptime (%)" stroke="#10b981" strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Payment Gateway */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>Payment Gateway Health</h2>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={GATEWAY_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="success" stackId="a" name="Success" fill="#10b981" />
                <Bar dataKey="failed" stackId="a" name="Failed" fill="#ef4444" />
                <Bar dataKey="timeout" stackId="a" name="Timeout" fill="#f59e0b" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* API Latency */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>API Latency Target Watchlist</h2>
            <span style={{ fontSize: '12px', color: 'var(--semantic-error-text)', backgroundColor: 'var(--semantic-error-bg)', padding: '4px 8px', borderRadius: '4px' }}>Top 5 Slowest</span>
          </div>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={API_LATENCY} layout="vertical" margin={{ left: 50 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" horizontal={false} />
                <XAxis type="number" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="endpoint" type="category" stroke="var(--text-muted)" fontSize={10} tickLine={false} axisLine={false} width={120} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} formatter={(val)=>`${val}ms`} />
                <ReferenceLine x={500} stroke="#f59e0b" strokeDasharray="3 3" label={{ position: 'insideTopRight', value: 'Warning Thresh (500ms)', fill: '#f59e0b', fontSize: 10, offset: 5 }} />
                <Bar dataKey="latency" name="Latency (ms)" fill="var(--primary-blue)" radius={[0, 4, 4, 0]} barSize={20}>
                  {API_LATENCY.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.latency > 500 ? '#f59e0b' : 'var(--primary-blue)'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* OTP Delivery */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>OTP Delivery Rate by Channel</h2>
          <div style={{ height: '240px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={OTP_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="channel" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} formatter={(val)=>`${val}%`} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '11px', paddingTop: '10px' }} />
                <Bar dataKey="success" stackId="a" name="Success %" fill="#10b981" />
                <Bar dataKey="fail" stackId="a" name="Failure %" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
