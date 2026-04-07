import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Line, ComposedChart, Legend,
  AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';
import { Pickaxe, ShieldAlert, Clock, Coins, TrendingUp, TrendingDown, Map as MapIcon, CalendarRange, DownloadCloud } from 'lucide-react';

const LOAD_DEMAND_DATA = [
  { day: 'Mon', demand: 1200, supply: 900 },
  { day: 'Tue', demand: 1400, supply: 1000 },
  { day: 'Wed', demand: 1100, supply: 1150 },
  { day: 'Thu', demand: 1600, supply: 1200 },
  { day: 'Fri', demand: 1800, supply: 1400 },
  { day: 'Sat', demand: 1300, supply: 1500 },
  { day: 'Sun', demand: 900, supply: 1100 }
];

const COST_DISTRIBUTION = [
  { name: 'Fuel', value: 45, color: '#3b82f6' },
  { name: 'Toll', value: 15, color: '#8b5cf6' },
  { name: 'Driver', value: 25, color: '#10b981' },
  { name: 'Maintenance', value: 15, color: '#f59e0b' }
];

const AnalyticsDashboardView = ({ userRole }) => {
  const [timeRange, setTimeRange] = useState('7D');

  const StatCard = ({ title, value, trend, trendUp, icon, suffix = '' }) => (
    <div style={{
      backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
      border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)',
      display: 'flex', flexDirection: 'column', gap: '12px', flex: 1
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3 style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
          {title}
        </h3>
        <div style={{ color: 'var(--text-lighter)' }}>{icon}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
        <span style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' }}>
          {value}<span style={{ fontSize: '16px', fontWeight: '500', color: 'var(--text-muted)' }}>{suffix}</span>
        </span>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        {trendUp ? <TrendingUp size={14} color="var(--semantic-success-text)" /> : <TrendingDown size={14} color="var(--semantic-error-text)" />}
        <span style={{ fontSize: '12px', fontWeight: '600', color: trendUp ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }}>
          {trend}
        </span>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>vs last week</span>
      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', paddingBottom: '24px' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Analytics Dashboard</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Deep dive into platform performance metrics.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          <div style={{
            display: 'flex', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-medium)', padding: '4px'
          }}>
            {['24H', '7D', '30D', 'YTD'].map(tr => (
              <button
                key={tr}
                onClick={() => setTimeRange(tr)}
                style={{
                  padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer',
                  backgroundColor: timeRange === tr ? 'var(--primary-light)' : 'transparent',
                  color: timeRange === tr ? 'var(--primary-blue)' : 'var(--text-muted)',
                  transition: 'all 0.2s'
                }}
              >
                {tr}
              </button>
            ))}
          </div>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '0 16px', borderRadius: '8px',
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer'
          }}>
            <CalendarRange size={16} /> Custom Dates
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        <StatCard title="Avg Cost per KM" value="₹42" suffix=".50" trend="+1.2%" trendUp={false} icon={<Coins size={18} />} />
        <StatCard title="On-Time Performance" value="94" suffix=".2%" trend="+2.4%" trendUp={true} icon={<Clock size={18} />} />
        <StatCard title="Fleet Utilization" value="78" suffix="%" trend="-1.5%" trendUp={false} icon={<Pickaxe size={18} />} />
        <StatCard title="Avg Rate of Defect" value="2" suffix=".8%" trend="-0.4%" trendUp={true} icon={<ShieldAlert size={18} />} />
      </div>

      {/* Main Charts Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: 'var(--island-gap)' }}>
        
        {/* Load Demand vs Supply */}
        <div style={{
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
          border: '1px solid var(--border-medium)'
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>Load Demand vs Supply</h2>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={LOAD_DEMAND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                  cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="demand" name="Freight Demand (Loads)" fill="var(--primary-blue)" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Line type="monotone" dataKey="supply" name="Fleet Supply (Vehicles)" stroke="var(--semantic-success-text)" strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Cost Distribution */}
        <div style={{
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
          border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column'
        }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>Trip Cost Breakdown</h2>
          <div style={{ flex: 1, minHeight: '220px', position: 'relative' }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={COST_DISTRIBUTION}
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {COST_DISTRIBUTION.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }}
                  itemStyle={{ color: 'var(--text-main)' }}
                />
              </PieChart>
            </ResponsiveContainer>
            <div style={{
              position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)',
              textAlign: 'center'
            }}>
              <p style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>₹42</p>
              <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: 0, marginTop: '-2px' }}>Avg / KM</p>
            </div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '12px', marginTop: '16px' }}>
            {COST_DISTRIBUTION.map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: item.color }} />
                <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.name}</span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', marginLeft: 'auto' }}>{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* City / Route Heatmap Placeholder */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column',
        position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', zIndex: 2 }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>City / Route Heatmap</h2>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)',
            fontSize: '12px', cursor: 'pointer'
          }}>
            <DownloadCloud size={14} /> Export Map Data
          </button>
        </div>
        
        {/* Mock Heatmap Visualization */}
        <div style={{
          height: '350px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', zIndex: 1
        }}>
          {/* Faux map background logic */}
          <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(var(--text-muted) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          
          <div style={{ textAlign: 'center', zIndex: 2 }}>
            <MapIcon size={48} color="var(--primary-blue)" style={{ opacity: 0.5, marginBottom: '16px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px' }}>Live Geospatial Data Active</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', maxWidth: '400px', margin: '0 auto' }}>
              High-density traffic corridors are currently concentrated along the Mumbai-Delhi freight route. System is rendering regional overlays.
            </p>
          </div>

          {/* Faux Data Points */}
          <div style={{ position: 'absolute', top: '30%', left: '40%', width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(239,68,68,0.4) 0%, rgba(239,68,68,0) 70%)', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: '60%', left: '70%', width: '180px', height: '180px', background: 'radial-gradient(circle, rgba(234,179,8,0.3) 0%, rgba(234,179,8,0) 70%)', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: '20%', left: '20%', width: '90px', height: '90px', background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(59,130,246,0) 70%)', borderRadius: '50%' }} />
        </div>
      </div>

    </div>
  );
};

export default AnalyticsDashboardView;
