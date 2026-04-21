import React, { useState, useEffect } from 'react';
import { Wallet, TrendingUp, TrendingDown, RefreshCcw, ShieldCheck, FileWarning, Search, ChevronDown, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Line, ComposedChart, Legend, PieChart, Pie, Cell } from 'recharts';
import { getFinancialPerformance } from '../../services/analyticsService';

const ESCROW_DATA = [
  { month: 'Oct', held: 800000, released: 2400000, disputed: 120000 },
  { month: 'Nov', held: 850000, released: 2800000, disputed: 90000 },
  { month: 'Dec', held: 920000, released: 3200000, disputed: 150000 },
  { month: 'Jan', held: 880000, released: 3100000, disputed: 110000 },
  { month: 'Feb', held: 1200000, released: 4200000, disputed: 180000 },
  { month: 'Mar', held: 1400000, released: 5100000, disputed: 210000 }
];

const TRANSACTION_STATUS = [
  { name: 'Success', value: 88, color: '#10b981' },
  { name: 'Pending/Processing', value: 9, color: '#f59e0b' },
  { name: 'Failed', value: 3, color: '#ef4444' }
];

export const FinancialAnalytics = ({ dateRange, compare }) => {
  const [performanceData, setPerformanceData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPerformance = async () => {
      try {
        setLoading(true);
        const data = await getFinancialPerformance();
        setPerformanceData(data);
      } catch (err) {
        console.error('Failed to fetch financial performance:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchPerformance();
  }, []);

  const formatCurrency = (val) => {
    if (val >= 1000000) return `₹${(val / 1000000).toFixed(1)}M`;
    if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
    return `₹${val}`;
  };

  const StatCard = ({ title, value, trend, trendUp, icon, prefix = '', isLoading }) => (
    <div style={{
      backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
      border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)',
      display: 'flex', flexDirection: 'column', gap: '12px'
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {title}
        </h3>
        <div style={{ color: 'var(--text-lighter)' }}>{icon}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <span style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' }}>
           {isLoading ? '...' : `${prefix}${value}`}
        </span>
      </div>
      {trend && !isLoading && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {trendUp ? <TrendingUp size={14} color="var(--semantic-success-text)" /> : <TrendingDown size={14} color="var(--semantic-error-text)" />}
          <span style={{ fontSize: '12px', fontWeight: '600', color: trendUp ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }}>
            {trend}
          </span>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>vs last month</span>
        </div>
      )}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      {/* Financial KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        <StatCard title="Total Platform GMV" value={loading ? '...' : '₹4.2Cr'} trend="+12.4%" trendUp={true} icon={<Wallet size={20} />} isLoading={loading} />
        <StatCard title="Direct Revenue (Fees)" value={loading ? '...' : '₹18.4L'} trend="+8.1%" trendUp={true} icon={<TrendingUp size={20} />} isLoading={loading} />
        <StatCard title="Avg. Take Rate" value="4.35%" trend="+0.2%" trendUp={true} icon={<RefreshCcw size={20} />} isLoading={loading} />
        <StatCard title="Escrow Liquidity" value="₹2.8Cr" trend="+15.2%" trendUp={true} icon={<ShieldCheck size={20} />} isLoading={loading} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--island-gap)' }}>
        {/* Revenue Growth Chart */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', gridColumn: 'span 1' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>Revenue & Margin Growth</h2>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={performanceData.length > 0 ? performanceData : []}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatCurrency} />
                <YAxis yAxisId="right" orientation="right" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} domain={[0, 10]} />
                <RechartsTooltip formatter={(value, name) => [name === 'Margin (%)' ? `${value}%` : formatCurrency(value), name]} contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar yAxisId="left" dataKey="revenue" name="Net Revenue" fill="var(--primary-blue)" radius={[4, 4, 0, 0]} />
                <Line yAxisId="right" type="monotone" dataKey="margin" name="Margin (%)" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Escrow Flow Chart */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>Escrow Movement Flow</h2>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ESCROW_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatCurrency} />
                <RechartsTooltip formatter={(value) => formatCurrency(value)} contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="released" stackId="a" name="Funds Released" fill="#10b981" />
                <Bar dataKey="held" stackId="a" name="Currently Held" fill="var(--primary-blue)" />
                <Bar dataKey="disputed" stackId="a" name="Disputed (Frozen)" fill="#ef4444" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--island-gap)' }}>
        {/* Transaction Success Rate */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Transaction Success vs Failure</h2>
          <div style={{ flex: 1, minHeight: '220px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={TRANSACTION_STATUS} innerRadius={70} outerRadius={90} paddingAngle={2} dataKey="value" stroke="none">
                  {TRANSACTION_STATUS.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
                </Pie>
                <RechartsTooltip formatter={(value) => `${value}%`} contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
              <p style={{ fontSize: '32px', fontWeight: '700', color: '#10b981', margin: 0 }}>88%</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Success Rate</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '12px', marginTop: '16px' }}>
             {TRANSACTION_STATUS.map((s,i) => (
                <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', backgroundColor: 'var(--bg-color)', padding: '8px', borderRadius: '8px', border: '1px solid var(--border-medium)' }}>
                   <span style={{ fontSize: '18px', fontWeight: '700', color: s.color }}>{s.value}%</span>
                   <span style={{ fontSize: '11px', color: 'var(--text-muted)', textAlign: 'center' }}>{s.name}</span>
                </div>
             ))}
          </div>
        </div>
      </div>
    </div>
  );
};
