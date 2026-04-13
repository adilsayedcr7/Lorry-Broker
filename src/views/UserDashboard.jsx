import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, IndianRupee, Clock, FileText, Truck, ShieldCheck, Wallet, 
  MapPin, TrendingUp, AlertCircle, CheckCircle2, Navigation, Activity
} from 'lucide-react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, 
  Tooltip as RechartsTooltip, Cell, PieChart, Pie, Legend, LineChart, Line
} from 'recharts';

// --- Shared Components ---
const StatCard = ({ title, value, subtext, icon: Icon, color }) => (
  <div style={{
    backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
    border: '1px solid var(--border-medium)', padding: '24px',
    boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '20px',
    transition: 'transform 0.2s ease, box-shadow 0.2s ease',
    cursor: 'default'
  }}>
    <div style={{
      width: '56px', height: '56px', borderRadius: '16px',
      backgroundColor: `var(--bg-color)`, display: 'flex', 
      alignItems: 'center', justifyContent: 'center',
      border: '1px solid var(--border-light)',
      flexShrink: 0
    }}>
      <Icon size={28} color={color} />
    </div>
    <div style={{ flex: 1 }}>
      <h3 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
        {title}
      </h3>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
        <span style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-1px' }}>
          {value}
        </span>
        {subtext && <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--semantic-success-text)', backgroundColor: 'rgba(34, 197, 94, 0.08)', padding: '2px 8px', borderRadius: '6px' }}>{subtext}</span>}
      </div>
    </div>
  </div>
);

const WidgetContainer = ({ title, children, flex = 1, style = {} }) => (
  <div style={{
    flex, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
    border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)',
    display: 'flex', flexDirection: 'column', ...style
  }}>
    <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0, letterSpacing: '-0.3px' }}>{title}</h3>
    </div>
    <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
      {children}
    </div>
  </div>
);

// --- Company View Data & Mockups ---
const COMPANY_KPIS = [
  { title: 'Active Shipments', value: '42', subtext: '+5 this week', icon: Package, color: 'var(--primary-blue)' },
  { title: 'Monthly Spend', value: '₹12.4 Lakh', subtext: '-2.4% vs last mo', icon: IndianRupee, color: 'var(--semantic-error-text)' },
  { title: 'Avg ETA Deviation', value: '+45 Mins', subtext: 'Improved', icon: Clock, color: 'var(--semantic-warning-text)' },
  { title: 'Pending Invoices', value: '14', subtext: '₹3.2 Lakh value', icon: FileText, color: 'var(--text-lighter)' },
];

const COMPANY_COST_DATA = [
  { month: 'Oct', cost: 1450000 }, { month: 'Nov', cost: 1600000 }, { month: 'Dec', cost: 1520000 },
  { month: 'Jan', cost: 1300000 }, { month: 'Feb', cost: 1400000 }, { month: 'Mar', cost: 1240000 },
];

const COMPANY_INVOICE_DATA = [
  { name: 'Paid', value: 75, color: 'var(--semantic-success-text)' },
  { name: 'Pending', value: 15, color: 'var(--semantic-warning-text)' },
  { name: 'Overdue', value: 10, color: 'var(--semantic-error-text)' },
];

const COMPANY_LIVE_TRACKING = [
  { id: 'TRP-9021', status: 'In Transit', origin: 'Kochi', dest: 'Bangalore', eta: '2 hrs', color: 'var(--primary-blue)' },
  { id: 'TRP-9045', status: 'Delayed', origin: 'Trivandrum', dest: 'Chennai', eta: 'Tomorrow', color: 'var(--semantic-error-text)' },
  { id: 'TRP-9088', status: 'At Source', origin: 'Calicut', dest: 'Coimbatore', eta: 'Dispatched', color: 'var(--semantic-warning-text)' },
];

// --- Transporter View Data & Mockups ---
const TRANSPORTER_KPIS = [
  { title: 'Fleet Availability', value: '18 / 24', subtext: 'Active today', icon: Truck, color: 'var(--primary-blue)' },
  { title: 'Revenue per KM', value: '₹42.5', subtext: '+₹1.2 avg', icon: TrendingUp, color: 'var(--semantic-success-text)' },
  { title: 'Driver Compliance', value: '96%', subtext: '2 actions needed', icon: ShieldCheck, color: 'var(--semantic-warning-text)' },
  { title: 'Pending Settlement', value: '₹2.8 Lakh', subtext: 'Clearance expected', icon: Wallet, color: 'var(--text-lighter)' },
];

const TRANSPORTER_EARNINGS_DATA = [
  { month: 'Oct', revenue: 850000 }, { month: 'Nov', revenue: 920000 }, { month: 'Dec', revenue: 1050000 },
  { month: 'Jan', revenue: 980000 }, { month: 'Feb', revenue: 1100000 }, { month: 'Mar', revenue: 1150000 },
];

const TRANSPORTER_FLEET_DATA = [
  { name: 'In Transit', value: 14, color: 'var(--primary-blue)' },
  { name: 'Idle', value: 6, color: 'var(--text-lighter)' },
  { name: 'Maintenance', value: 4, color: 'var(--semantic-error-text)' },
];

const TRANSPORTER_PAYOUT_TIMELINE = [
  { id: 'PAY-8821', desc: 'Advance for TRP-4421', amount: '₹14,000', status: 'Credited', icon: CheckCircle2, color: 'var(--semantic-success-text)' },
  { id: 'PAY-8824', desc: 'Final Settlement TRP-3901', amount: '₹32,500', status: 'Processing', icon: Activity, color: 'var(--primary-blue)' },
  { id: 'PAY-8830', desc: 'Advance for TRP-4450', amount: '₹12,000', status: 'Pending Upload', icon: AlertCircle, color: 'var(--semantic-warning-text)' },
];


const UserDashboard = ({ userRole, isKycPending }) => {
  const isCompany = userRole === 'company';
  const navigate = useNavigate();
  
  const formatterINR = (val) => `₹${(val / 100000).toFixed(1)}L`;

  const renderCompanyView = () => (
    <>
      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        {COMPANY_KPIS.map((kpi, idx) => <StatCard key={idx} {...kpi} />)}
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexWrap: 'wrap', minHeight: '320px' }}>
        <WidgetContainer title="Critical Live Shipments" flex="2 1 400px">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%', overflowY: 'auto' }}>
            {COMPANY_LIVE_TRACKING.map(trip => (
              <div key={trip.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Navigation size={18} color={trip.color} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px' }}>{trip.origin} → {trip.dest}</h4>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Trip: {trip.id}</span>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: trip.color, marginBottom: '4px' }}>{trip.status}</div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ETA: {trip.eta}</div>
                </div>
              </div>
            ))}
          </div>
        </WidgetContainer>

        <WidgetContainer title="Quick Actions" flex="1 1 300px">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', height: '100%' }}>
              <button style={{ padding: '24px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '12px', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'opacity 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.opacity=0.9} onMouseOut={e=>e.currentTarget.style.opacity=1}>
                <Package size={28} />
                <span style={{ fontSize: '15px', fontWeight: '600' }}>Post New Load</span>
              </button>
              <button style={{ padding: '24px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', borderRadius: '12px', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'background-color 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--border-light)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}>
                <FileText size={28} color="var(--text-muted)" />
                <span style={{ fontSize: '15px', fontWeight: '600' }}>View Statements</span>
              </button>
            </div>
        </WidgetContainer>
      </div>

      {/* Row 2: Graph + Pie Chart */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)', alignItems: 'stretch' }}>
        {/* Cost Analytics */}
        <WidgetContainer title="Logistics Spend (6 Months)" style={{ minHeight: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={COMPANY_COST_DATA} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
              <YAxis tickFormatter={formatterINR} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <RechartsTooltip cursor={{ fill: 'var(--primary-light)', opacity: 0.4 }} formatter={(val) => `₹${val.toLocaleString()}`} contentStyle={{ borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }} />
              <Bar dataKey="cost" fill="var(--primary-blue)" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </WidgetContainer>

        <WidgetContainer title="Invoicing Status" style={{ minHeight: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={COMPANY_INVOICE_DATA} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value" stroke="none">
                {COMPANY_INVOICE_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
        </WidgetContainer>
      </div>
    </>
  );

  const renderTransporterView = () => (
    <>
      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        {TRANSPORTER_KPIS.map((kpi, idx) => <StatCard key={idx} {...kpi} />)}
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexWrap: 'wrap', minHeight: '320px' }}>
        <WidgetContainer title="Recent Payouts & Settlements" flex="2 1 400px">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0', height: '100%', overflowY: 'auto' }}>
            {TRANSPORTER_PAYOUT_TIMELINE.map((pay, idx) => (
              <div key={pay.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 0', borderBottom: idx !== TRANSPORTER_PAYOUT_TIMELINE.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <pay.icon size={16} color={pay.color} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 2px' }}>{pay.amount}</h4>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{pay.desc}</span>
                  </div>
                </div>
                <div style={{ fontSize: '12px', fontWeight: '600', color: pay.color, padding: '4px 10px', backgroundColor: 'var(--bg-color)', borderRadius: '6px' }}>
                  {pay.status}
                </div>
              </div>
            ))}
          </div>
        </WidgetContainer>

        <WidgetContainer title="Quick Actions" flex="1 1 300px">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%', justifyContent: 'center' }}>
              <button style={{ padding: '16px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', borderRadius: '10px', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.borderColor='var(--primary-blue)'} onMouseOut={e=>e.currentTarget.style.borderColor='var(--border-medium)'}>
                <MapPin size={20} color="var(--primary-blue)" />
                <span style={{ fontSize: '14px', fontWeight: '600' }}>Search Available Loads</span>
              </button>
              <button style={{ padding: '16px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', borderRadius: '10px', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.borderColor='var(--primary-blue)'} onMouseOut={e=>e.currentTarget.style.borderColor='var(--border-medium)'}>
                <Truck size={20} color="var(--primary-blue)" />
                <span style={{ fontSize: '14px', fontWeight: '600' }}>Assign Driver to Trip</span>
              </button>
            </div>
        </WidgetContainer>
      </div>

      {/* Row 2: Analytics - Side by Side */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)', alignItems: 'stretch' }}>
        {/* Earnings Analytics */}
        <WidgetContainer title="Revenue Trends (6 Months)" style={{ minHeight: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={TRANSPORTER_EARNINGS_DATA} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} dy={10} />
              <YAxis tickFormatter={formatterINR} axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'var(--text-muted)' }} />
              <RechartsTooltip cursor={{ stroke: 'var(--border-medium)', strokeWidth: 1, strokeDasharray: '3 3' }} formatter={(val) => `₹${val.toLocaleString()}`} contentStyle={{ borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }} />
              <Line type="monotone" dataKey="revenue" stroke="var(--primary-blue)" strokeWidth={3} dot={{ r: 4, fill: 'var(--card-bg)', strokeWidth: 2 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </WidgetContainer>

        {/* Fleet Pulse */}
        <WidgetContainer title="Fleet Pulse" style={{ minHeight: '300px' }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={TRANSPORTER_FLEET_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={70} paddingAngle={2} dataKey="value" stroke="none">
                {TRANSPORTER_FLEET_DATA.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <RechartsTooltip contentStyle={{ borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }} />
              <Legend verticalAlign="bottom" height={36} iconType="circle" iconSize={8} wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
            </PieChart>
          </ResponsiveContainer>
        </WidgetContainer>
      </div>
    </>
  );

  return (
    <div style={{ position: 'relative', height: '100%' }}>
      {isKycPending && (
        <div style={{
          backgroundColor: '#fffbeb', border: '1px solid #fef3c7', padding: '20px 32px',
          borderRadius: '16px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px',
          boxShadow: '0 10px 15px -3px rgba(251, 191, 36, 0.1), 0 4px 6px -2px rgba(251, 191, 36, 0.05)', 
          zIndex: 10, position: 'relative', animation: 'fadeIn 0.5s ease-out'
        }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AlertCircle size={24} color="#d97706" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#92400e', margin: '0 0 6px', letterSpacing: '-0.3px' }}>Action Required: Complete KYC Verification</h3>
            <p style={{ fontSize: '14px', color: '#b45309', margin: 0, lineHeight: '1.5', opacity: 0.9 }}>
              To unlock full platform features including load booking and payouts, please complete your mandatory identity verification. Your dashboard is currently in restricted view-only mode.
            </p>
          </div>
          <button onClick={() => navigate('/user/kyc')} style={{ padding: '12px 24px', backgroundColor: '#d97706', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', pointerEvents: 'auto', boxShadow: '0 4px 12px rgba(217, 119, 6, 0.25)', transition: 'transform 0.2s' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            Verify Account
          </button>
        </div>
      )}
      
      {!isKycPending && (
        <div style={{ 
          display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minHeight: '100%'
        }}>
        {/* Header */}
        <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '20px 28px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>
            Overview
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            {isCompany ? "Manage your loads, tracking, and logistics spending" : "Manage your fleet, earnings, and payouts"}
          </p>
        </div>
        <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', padding: '6px 12px', backgroundColor: 'var(--primary-light)', borderRadius: '6px', textTransform: 'capitalize' }}>
          {isCompany ? 'Company Portal' : 'Transporter Portal'}
        </div>
      </div>

        {isCompany ? renderCompanyView() : renderTransporterView()}
        </div>
      )}
    </div>
  );
};

export default UserDashboard;
