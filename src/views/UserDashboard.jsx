import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Package, IndianRupee, Clock, FileText, Truck, ShieldCheck, Wallet, 
  MapPin, TrendingUp, AlertCircle, Navigation, Activity, Plus, Search
} from 'lucide-react';

// --- Shared Components ---
const StatCard = ({ title, value, icon: Icon, color }) => (
  <div style={{
    backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
    border: '1px solid var(--border-medium)', padding: '24px',
    boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '20px',
    cursor: 'default'
  }}>
    <div style={{
      width: '56px', height: '56px', borderRadius: '16px',
      backgroundColor: 'var(--bg-color)', display: 'flex', 
      alignItems: 'center', justifyContent: 'center',
      border: '1px solid var(--border-light)', flexShrink: 0
    }}>
      <Icon size={28} color={color} />
    </div>
    <div style={{ flex: 1 }}>
      <h3 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px', textTransform: 'uppercase', letterSpacing: '0.8px' }}>
        {title}
      </h3>
      <span style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-1px' }}>
        {value}
      </span>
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

const EmptyWidget = ({ icon: Icon, message, submessage }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '12px', padding: '20px' }}>
    <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={22} color="var(--text-lighter)" />
    </div>
    <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-lighter)' }}>{message}</span>
    {submessage && <span style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '240px' }}>{submessage}</span>}
  </div>
);


const UserDashboard = ({ userRole, isKycPending }) => {
  const isCompany = userRole === 'company';
  const navigate = useNavigate();

  // --- COMPANY: Zero-state KPIs ---
  const COMPANY_KPIS = [
    { title: 'Active Shipments', value: '0', icon: Package, color: 'var(--primary-blue)' },
    { title: 'Monthly Spend', value: '₹0', icon: IndianRupee, color: 'var(--semantic-error-text)' },
    { title: 'Avg ETA Deviation', value: '—', icon: Clock, color: 'var(--semantic-warning-text)' },
    { title: 'Pending Invoices', value: '0', icon: FileText, color: 'var(--text-lighter)' },
  ];

  // --- TRANSPORTER: Zero-state KPIs ---
  const TRANSPORTER_KPIS = [
    { title: 'Fleet Availability', value: '0 / 0', icon: Truck, color: 'var(--primary-blue)' },
    { title: 'Revenue per KM', value: '—', icon: TrendingUp, color: 'var(--semantic-success-text)' },
    { title: 'Driver Compliance', value: '—', icon: ShieldCheck, color: 'var(--semantic-warning-text)' },
    { title: 'Pending Settlement', value: '₹0', icon: Wallet, color: 'var(--text-lighter)' },
  ];

  const renderCompanyView = () => (
    <>
      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        {COMPANY_KPIS.map((kpi, idx) => <StatCard key={idx} {...kpi} />)}
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexWrap: 'wrap', minHeight: '280px' }}>
        <WidgetContainer title="Live Shipments" flex="2 1 400px">
          <EmptyWidget icon={Navigation} message="No active shipments" submessage="Post your first load to start tracking shipments here." />
        </WidgetContainer>

        <WidgetContainer title="Quick Actions" flex="1 1 300px">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px', height: '100%' }}>
            <button onClick={() => navigate('/user/loads')} style={{ padding: '24px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '12px', border: 'none', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'opacity 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.opacity=0.9} onMouseOut={e=>e.currentTarget.style.opacity=1}>
              <Plus size={28} />
              <span style={{ fontSize: '15px', fontWeight: '600' }}>Post New Load</span>
            </button>
            <button style={{ padding: '24px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', borderRadius: '12px', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', transition: 'background-color 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--border-light)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}>
              <FileText size={28} color="var(--text-muted)" />
              <span style={{ fontSize: '15px', fontWeight: '600' }}>View Statements</span>
            </button>
          </div>
        </WidgetContainer>
      </div>

      {/* Empty charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)', alignItems: 'stretch' }}>
        <WidgetContainer title="Logistics Spend (6 Months)" style={{ minHeight: '260px' }}>
          <EmptyWidget icon={IndianRupee} message="No spend data yet" submessage="Your logistics spending trends will appear here once you complete shipments." />
        </WidgetContainer>
        <WidgetContainer title="Invoicing Status" style={{ minHeight: '260px' }}>
          <EmptyWidget icon={FileText} message="No invoices yet" submessage="Invoice breakdowns will appear after your first completed shipment." />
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

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexWrap: 'wrap', minHeight: '280px' }}>
        <WidgetContainer title="Recent Payouts & Settlements" flex="2 1 400px">
          <EmptyWidget icon={Wallet} message="No payouts yet" submessage="Your payout history will appear here once you complete your first trip." />
        </WidgetContainer>

        <WidgetContainer title="Quick Actions" flex="1 1 300px">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%', justifyContent: 'center' }}>
            <button onClick={() => navigate('/user/loads')} style={{ padding: '16px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', transition: 'opacity 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.opacity=0.9} onMouseOut={e=>e.currentTarget.style.opacity=1}>
              <Search size={20} />
              <span style={{ fontSize: '14px', fontWeight: '600' }}>Search Available Loads</span>
            </button>
            <button style={{ padding: '16px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', borderRadius: '10px', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.borderColor='var(--primary-blue)'} onMouseOut={e=>e.currentTarget.style.borderColor='var(--border-medium)'}>
              <Truck size={20} color="var(--primary-blue)" />
              <span style={{ fontSize: '14px', fontWeight: '600' }}>Add Vehicle to Fleet</span>
            </button>
          </div>
        </WidgetContainer>
      </div>

      {/* Empty charts row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)', alignItems: 'stretch' }}>
        <WidgetContainer title="Revenue Trends (6 Months)" style={{ minHeight: '260px' }}>
          <EmptyWidget icon={TrendingUp} message="No revenue data yet" submessage="Your earnings trends will appear here once you complete trips." />
        </WidgetContainer>
        <WidgetContainer title="Fleet Pulse" style={{ minHeight: '260px' }}>
          <EmptyWidget icon={Truck} message="No vehicles registered" submessage="Add vehicles to your fleet to see utilization metrics here." />
        </WidgetContainer>
      </div>
    </>
  );

  // --- ONBOARDING (KYC Pending) ---
  const ONBOARDING_STEPS = isCompany ? [
    { label: 'Complete KYC', desc: 'Verify your identity and business documents', icon: ShieldCheck, active: true },
    { label: 'Post Your First Load', desc: 'Create a shipment request with route and cargo details', icon: Package, active: false },
    { label: 'Track Shipments', desc: 'Monitor your loads in real-time on the map', icon: Navigation, active: false },
    { label: 'Manage Invoices', desc: 'View billing, download statements, and reconcile', icon: IndianRupee, active: false },
  ] : [
    { label: 'Complete KYC', desc: 'Verify your identity and fleet documents', icon: ShieldCheck, active: true },
    { label: 'Add Your Fleet', desc: 'Register vehicles and assign drivers', icon: Truck, active: false },
    { label: 'Find Loads', desc: 'Browse available loads matching your capability', icon: MapPin, active: false },
    { label: 'Start Earning', desc: 'Accept loads, complete trips, and get paid', icon: TrendingUp, active: false },
  ];

  if (isKycPending) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
        {/* KYC Banner */}
        <div style={{
          backgroundColor: '#fffbeb', border: '1px solid #fef3c7', padding: '24px 32px',
          borderRadius: '16px', display: 'flex', alignItems: 'center', gap: '20px',
          boxShadow: '0 10px 15px -3px rgba(251, 191, 36, 0.1), 0 4px 6px -2px rgba(251, 191, 36, 0.05)',
          animation: 'fadeIn 0.5s ease-out'
        }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AlertCircle size={24} color="#d97706" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#92400e', margin: '0 0 6px', letterSpacing: '-0.3px' }}>Action Required: Complete KYC Verification</h3>
            <p style={{ fontSize: '14px', color: '#b45309', margin: 0, lineHeight: '1.5', opacity: 0.9 }}>
              To unlock full platform features including load booking and payouts, please complete your mandatory identity verification.
            </p>
          </div>
          <button onClick={() => navigate(`/user/kyc?role=${isCompany ? 'company' : 'transporter'}`)} style={{ padding: '12px 24px', backgroundColor: '#d97706', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(217, 119, 6, 0.25)', transition: 'transform 0.2s', whiteSpace: 'nowrap' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            Verify Account
          </button>
        </div>

        {/* Welcome + Setup Steps */}
        <div style={{
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
          border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)',
          padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1
        }}>
          <div style={{ textAlign: 'center', maxWidth: '480px', marginBottom: '40px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '20px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
              {isCompany ? <Package size={32} color="var(--primary-blue)" /> : <Truck size={32} color="var(--primary-blue)" />}
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
              Welcome to Ziptruck
            </h2>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.6' }}>
              {isCompany
                ? "You're almost ready to start shipping. Complete these steps to unlock your dashboard."
                : "You're almost ready to start earning. Complete these steps to unlock your dashboard."}
            </p>
          </div>

          <div style={{ width: '100%', maxWidth: '520px', display: 'flex', flexDirection: 'column', gap: '0' }}>
            {ONBOARDING_STEPS.map((s, idx) => (
              <div key={idx} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
                {idx < ONBOARDING_STEPS.length - 1 && (
                  <div style={{ position: 'absolute', left: '19px', top: '40px', bottom: '-8px', width: '2px', backgroundColor: 'var(--border-light)' }} />
                )}
                <div style={{
                  width: '40px', height: '40px', borderRadius: '12px', flexShrink: 0,
                  backgroundColor: s.active ? 'var(--primary-blue)' : 'var(--bg-color)',
                  border: s.active ? 'none' : '1px solid var(--border-medium)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1
                }}>
                  <s.icon size={18} color={s.active ? 'white' : 'var(--text-lighter)'} />
                </div>
                <div style={{ flex: 1, paddingBottom: idx < ONBOARDING_STEPS.length - 1 ? '24px' : '0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '700', color: s.active ? 'var(--text-main)' : 'var(--text-lighter)' }}>{s.label}</span>
                    {s.active && <span style={{ fontSize: '10px', fontWeight: '700', color: 'var(--primary-blue)', backgroundColor: 'var(--primary-light)', padding: '2px 8px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Next</span>}
                  </div>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{s.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <button onClick={() => navigate(`/user/kyc?role=${isCompany ? 'company' : 'transporter'}`)} style={{
            marginTop: '36px', padding: '14px 40px', backgroundColor: 'var(--primary-blue)', color: 'white',
            border: 'none', borderRadius: '12px', fontSize: '15px', fontWeight: '700', cursor: 'pointer',
            boxShadow: '0 4px 16px rgba(62, 99, 221, 0.3)', transition: 'transform 0.2s'
          }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='none'}>
            Get Started — Verify Account
          </button>
        </div>
      </div>
    );
  }

  // --- VERIFIED USER DASHBOARD (empty real state) ---
  return (
    <div style={{ position: 'relative', height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minHeight: '100%' }}>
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
    </div>
  );
};

export default UserDashboard;
