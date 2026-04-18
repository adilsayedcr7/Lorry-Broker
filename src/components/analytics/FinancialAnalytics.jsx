import React from 'react';
import { Wallet, TrendingUp, TrendingDown, RefreshCcw, ShieldCheck, FileWarning, Search, ChevronDown, CheckCircle2, XCircle, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Line, ComposedChart, Legend, PieChart, Pie, Cell } from 'recharts';

const REVENUE_GROWTH_DATA = [
  { month: 'Oct', gmv: 4200000, revenue: 168000, margin: 4 },
  { month: 'Nov', gmv: 4800000, revenue: 195000, margin: 4.06 },
  { month: 'Dec', gmv: 5100000, revenue: 215000, margin: 4.2 },
  { month: 'Jan', gmv: 4900000, revenue: 205000, margin: 4.18 },
  { month: 'Feb', gmv: 6200000, revenue: 260000, margin: 4.19 },
  { month: 'Mar', gmv: 7500000, revenue: 325000, margin: 4.33 }
];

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

  const formatCurrency = (val) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)}Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)}L`;
    if (val >= 1000) return `₹${(val / 1000).toFixed(1)}k`;
    return `₹${val}`;
  };

  const StatCard = ({ title, value, trend, trendUp, icon, alert = false, alertCount }) => (
    <div style={{
      backgroundColor: alert ? 'var(--semantic-error-bg)' : 'var(--card-bg)', 
      borderRadius: 'var(--card-radius)', padding: '24px',
      border: `1px solid ${alert ? 'var(--semantic-error-border)' : 'var(--border-medium)'}`, 
      boxShadow: 'var(--shadow-sm)',
      display: 'flex', flexDirection: 'column', gap: '12px'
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
        {alertCount && (
           <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>
            ({alertCount} count)
           </span>
        )}
      </div>
      {trend && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {trendUp ? <TrendingUp size={14} color="var(--semantic-success-text)" /> : <TrendingDown size={14} color="var(--semantic-error-text)" />}
          <span style={{ fontSize: '12px', fontWeight: '600', color: trendUp ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }}>
            {trend}
          </span>
          <span style={{ fontSize: '12px', color: alert ? 'rgba(220, 38, 38, 0.7)' : 'var(--text-muted)' }}>vs previous</span>
        </div>
      )}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      {/* KPI Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        <StatCard title="Monthly GMV" value="₹7.5Cr" icon={<Wallet size={18} />} trend="+21.3%" trendUp={true} />
        <StatCard title="Platform Revenue" value="₹32.5L" icon={<TrendingUp size={18} />} trend="+24.8%" trendUp={true} />
        <StatCard title="Total Escrow Held" value="₹1.4Cr" icon={<ShieldCheck size={18} />} trend="+15.2%" trendUp={true} />
        <StatCard title="Pending Settlements" value="₹48L" icon={<RefreshCcw size={18} />} trend="-5.4%" trendUp={false} />
        
        <StatCard title="Failed Transactions" value="₹1.2L" alertCount="48" icon={<XCircle size={18} />} trend="+12.1%" trendUp={false} alert={true} />
        <StatCard title="Refunds Issued" value="₹4.5L" icon={<FileWarning size={18} />} trend="-2.1%" trendUp={true} />
        <StatCard title="Insurance Collected" value="₹8.2L" icon={<ShieldCheck size={18} />} trend="+8.4%" trendUp={true} />
      </div>

      {/* Main Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--island-gap)' }}>
        
        {/* Revenue & Margin Growth */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', gridColumn: 'span 2' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>Revenue & Margin Growth</h2>
            <div style={{ display: 'flex', gap: '8px' }}>
               <button style={{ padding: '4px 12px', borderRadius: '4px', border: '1px solid var(--primary-blue)', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600' }}>Both</button>
               <button style={{ padding: '4px 12px', borderRadius: '4px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--text-muted)', fontSize: '12px', fontWeight: '500' }}>GMV Only</button>
               <button style={{ padding: '4px 12px', borderRadius: '4px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--text-muted)', fontSize: '12px', fontWeight: '500' }}>Rev Only</button>
            </div>
          </div>
          <div style={{ height: '350px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={REVENUE_GROWTH_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis yAxisId="left" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={formatCurrency} />
                <YAxis yAxisId="right" orientation="right" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v)=>`${v}%`} domain={[3, 5]} />
                <RechartsTooltip formatter={(value, name) => name === 'Margin (%)' ? [`${value}%`, name] : [formatCurrency(value), name]} contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar yAxisId="left" dataKey="gmv" name="Gross Merchandise Value (GMV)" fill="var(--primary-light)" radius={[4, 4, 0, 0]} maxBarSize={60} />
                <Bar yAxisId="left" dataKey="revenue" name="Platform Revenue" fill="var(--primary-blue)" radius={[4, 4, 0, 0]} maxBarSize={60} />
                <Line yAxisId="right" type="monotone" dataKey="margin" name="Margin (%)" stroke="#f59e0b" strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--island-gap)' }}>
         {/* Escrow Flow Chart */}
         <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>Escrow Movement Flow</h2>
          <div style={{ height: '280px' }}>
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
