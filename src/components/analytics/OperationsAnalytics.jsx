import React, { useState, useEffect } from 'react';
import { Pickaxe, ShieldAlert, Clock, Coins, TrendingUp, TrendingDown, Map as MapIcon, DownloadCloud, AlertTriangle, Route } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Line, ComposedChart, Legend, PieChart, Pie, Cell } from 'recharts';
import { getOperationsMetrics } from '../../services/analyticsService';

const LOAD_DEMAND_DATA = [
  { day: 'Mon', demand: 1200, supply: 900 },
  { day: 'Tue', demand: 1400, supply: 1000 },
  { day: 'Wed', demand: 1100, supply: 1150 },
  { day: 'Thu', demand: 1600, supply: 1200 },
  { day: 'Fri', demand: 1800, supply: 1400 },
  { day: 'Sat', demand: 1300, supply: 1500 },
  { day: 'Sun', demand: 900, supply: 1100 }
];

const ON_TIME_TREND = [
  { month: 'Jan', rate: 88, target: 85 },
  { month: 'Feb', rate: 91, target: 85 },
  { month: 'Mar', rate: 89, target: 85 },
  { month: 'Apr', rate: 94, target: 85 },
];

export const OperationsAnalytics = ({ dateRange, compare }) => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMetrics = async () => {
      try {
        setLoading(true);
        const data = await getOperationsMetrics();
        setMetrics(data);
      } catch (err) {
        console.error('Failed to fetch operations metrics:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchMetrics();
  }, []);

  const StatCard = ({ title, value, trend, trendUp, icon, suffix = '', alert = false, isLoading }) => (
    <div style={{
      backgroundColor: alert ? 'var(--semantic-error-bg)' : 'var(--card-bg)', 
      borderRadius: 'var(--card-radius)', padding: '24px',
      border: `1px solid ${alert ? 'var(--semantic-error-border)' : 'var(--border-medium)'}`, 
      boxShadow: 'var(--shadow-sm)',
      display: 'flex', flexDirection: 'column', gap: '12px',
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
          {isLoading ? '...' : value}<span style={{ fontSize: '16px', fontWeight: '500', color: alert ? 'var(--semantic-error-text)' : 'var(--text-muted)' }}>{suffix}</span>
        </span>
      </div>
      {trend && !isLoading && (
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
      {/* 8 KPI Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        <StatCard title="Total Active Trips" value={metrics?.totalActiveTrips || 0} suffix=" Live" icon={<Route size={18} />} trend="+5.2%" trendUp={true} isLoading={loading} />
        <StatCard title="Trips Completed" value={metrics?.completedTrips || 0} icon={<Pickaxe size={18} />} trend="+12.4%" trendUp={true} isLoading={loading} />
        <StatCard title="Trips Cancelled" value={metrics?.cancelledTrips || 0} icon={<ShieldAlert size={18} />} trend="-2.1%" trendUp={true} isLoading={loading} />
        <StatCard title="Cancellation Rate" value={metrics?.cancellationRate || 0} suffix="%" icon={<TrendingDown size={18} />} trend="-0.4%" trendUp={true} alert={false} isLoading={loading} />
        
        <StatCard title="On-Time Delivery Rate" value="94.2" suffix="%" icon={<Clock size={18} />} trend="+2.4%" trendUp={true} isLoading={loading} />
        <StatCard title="Avg Trip Duration" value="38" suffix=" hrs" icon={<Clock size={18} />} trend="-1.5 hrs" trendUp={true} isLoading={loading} />
        <StatCard title="Orphan / Unassigned" value={metrics?.unassignedLoads || 0} suffix=" Loads" icon={<AlertTriangle size={18} />} alert={true} isLoading={loading} />
        <StatCard title="SOS Alerts" value={metrics?.sosAlerts || 0} suffix=" Active" icon={<ShieldAlert size={18} />} alert={true} isLoading={loading} />
      </div>

      {/* Primary Chart Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 'var(--island-gap)' }}>
        {/* Load Volume Tracking */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>Load Demand vs Supply Tracking</h2>
            <select style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid var(--border-medium)', fontSize: '12px' }}>
              <option>Daily</option><option>Weekly</option>
            </select>
          </div>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={LOAD_DEMAND_DATA}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Bar dataKey="demand" name="Freight Demand (Loads)" fill="var(--primary-blue)" radius={[4, 4, 0, 0]} maxBarSize={40} />
                <Line type="monotone" dataKey="supply" name="Fleet Supply (Vehicles)" stroke="var(--semantic-success-text)" strokeWidth={3} dot={{ r: 4 }} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* On-Time Performance Trend */}
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '24px' }}>On-Time Performance Trend</h2>
          <div style={{ height: '300px' }}>
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={ON_TIME_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-medium)" vertical={false} />
                <XAxis dataKey="month" stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--text-muted)" fontSize={12} tickLine={false} axisLine={false} domain={['dataMin - 5', 'dataMax + 5']} />
                <RechartsTooltip contentStyle={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px' }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
                <Line type="monotone" dataKey="rate" name="System SLA (%)" stroke="var(--primary-blue)" strokeWidth={3} dot={{ r: 4 }} />
                <Line type="step" dataKey="target" name="Target (85%)" stroke="var(--text-muted)" strokeDasharray="5 5" strokeWidth={2} dot={false} />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Geospatial Map Area */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', zIndex: 2, flexWrap: 'wrap', gap: '12px' }}>
          <h2 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>Route Heatmap & Logistics Corridors</h2>
          <div style={{ display: 'flex', gap: '8px' }}>
            <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px' }}>
               <option>All Vehicle Types</option><option>Open Trailor</option><option>Container</option>
            </select>
            <select style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px' }}>
               <option>All Cargo Categories</option><option>FMCG</option><option>Auto Parts</option>
            </select>
            <button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer' }}>
              <DownloadCloud size={14} /> Export
            </button>
          </div>
        </div>
        
        {/* Mock Heatmap */}
        <div style={{ height: '350px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', zIndex: 1 }}>
          <div style={{ position: 'absolute', inset: 0, opacity: 0.1, backgroundImage: 'radial-gradient(var(--text-muted) 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
          <div style={{ textAlign: 'center', zIndex: 2 }}>
            <MapIcon size={48} color="var(--primary-blue)" style={{ opacity: 0.5, marginBottom: '16px' }} />
            <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px' }}>Live Geospatial Data Active</h3>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', maxWidth: '400px', margin: '0 auto' }}>Rendering dynamic load demand across regions...</p>
          </div>
          <div style={{ position: 'absolute', top: '30%', left: '40%', width: '120px', height: '120px', background: 'radial-gradient(circle, rgba(239,68,68,0.4) 0%, rgba(239,68,68,0) 70%)', borderRadius: '50%' }} />
          <div style={{ position: 'absolute', top: '60%', left: '70%', width: '180px', height: '180px', background: 'radial-gradient(circle, rgba(234,179,8,0.3) 0%, rgba(234,179,8,0) 70%)', borderRadius: '50%' }} />
        </div>

        {/* Top 10 Routes Data Table */}
        <div style={{ marginTop: '24px', overflowX: 'auto' }}>
           <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '12px' }}>Top Routes by Volume</h3>
           <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
             <thead style={{ borderBottom: '1px solid var(--border-medium)' }}>
               <tr>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Origin</th>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Destination</th>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Trip Count</th>
                 <th style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>Avg Duration</th>
               </tr>
             </thead>
             <tbody>
               {[{o:'Mumbai', d:'Delhi', c:1420, t:'42h'},{o:'Chennai', d:'Bangalore', c:980, t:'8h'}].map((r, i) => (
                 <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                   <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '500' }}>{r.o}</td>
                   <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '500' }}>{r.d}</td>
                   <td style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-muted)' }}>{r.c}</td>
                   <td style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-muted)' }}>{r.t}</td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>
      </div>
    </div>
  );
};
