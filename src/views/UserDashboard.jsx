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
      backgroundColor: 'var(--icon-bg)', display: 'flex', 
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
    <div style={{ width: '48px', height: '48px', borderRadius: '14px', backgroundColor: 'var(--icon-bg)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Icon size={22} color="var(--text-lighter)" />
    </div>
    <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-lighter)' }}>{message}</span>
    {submessage && <span style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', maxWidth: '240px' }}>{submessage}</span>}
  </div>
);


const UserDashboard = ({ userRole, isKycPending, isVehiclePending }) => {
  const isCompany = userRole === 'company';
  const isTransporter = userRole === 'transporter';
  const navigate = useNavigate();

  // --- COMPANY: Mock KPIs ---
  const COMPANY_KPIS = [
    { title: 'Active Shipments', value: '12', icon: Package, color: 'var(--primary-blue)' },
    { title: 'Monthly Spend', value: '₹1,45,000', icon: IndianRupee, color: 'var(--semantic-error-text)' },
    { title: 'Avg ETA Deviation', value: '+15 min', icon: Clock, color: 'var(--semantic-warning-text)' },
    { title: 'Pending Invoices', value: '3', icon: FileText, color: 'var(--text-lighter)' },
  ];

  // --- TRANSPORTER: Mock KPIs ---
  const TRANSPORTER_KPIS = [
    { title: 'Fleet Availability', value: '8 / 12', icon: Truck, color: 'var(--primary-blue)' },
    { title: 'Avg Revenue / KM', value: '₹42.50', icon: TrendingUp, color: 'var(--semantic-success-text)' },
    { title: 'Driver Compliance', value: '95%', icon: ShieldCheck, color: 'var(--semantic-warning-text)' },
    { title: 'Pending Settlement', value: '₹45,500', icon: Wallet, color: 'var(--text-lighter)' },
  ];

  const renderMockChart = (height, color) => (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '100%', paddingTop: '20px' }}>
      {[40, 70, 45, 90, 65, 80].map((h, i) => (
        <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '100%', height: `${h}%`, backgroundColor: color, borderRadius: '4px 4px 0 0', opacity: i === 5 ? 1 : 0.6 }} />
          <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'][i]}</span>
        </div>
      ))}
    </div>
  );

  const renderCompanyView = () => (
    <>
      {/* KPIs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)' }}>
        {COMPANY_KPIS.map((kpi, idx) => <StatCard key={idx} {...kpi} />)}
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexWrap: 'wrap', minHeight: '280px' }}>
        <WidgetContainer title="Live Shipments" flex="2 1 400px">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { id: 'TRP-5001', route: 'Mumbai → Delhi', status: 'In Transit', eta: 'Tomorrow, 2:00 PM', progress: 70 },
              { id: 'TRP-5002', route: 'Bangalore → Chennai', status: 'Delayed', eta: 'Today, 8:00 PM', progress: 45 },
              { id: 'TRP-5003', route: 'Kochi → Trivandrum', status: 'Loading', eta: 'May 25, 10:00 AM', progress: 10 }
            ].map((shipment, idx) => (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingBottom: '16px', borderBottom: idx < 2 ? '1px solid var(--border-light)' : 'none' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{shipment.route}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>ID: {shipment.id} • ETA: {shipment.eta}</span>
                  </div>
                  <span style={{ fontSize: '11px', fontWeight: '600', padding: '4px 10px', borderRadius: '12px', backgroundColor: shipment.status === 'Delayed' ? 'var(--semantic-error-bg)' : 'var(--primary-light)', color: shipment.status === 'Delayed' ? 'var(--semantic-error-text)' : 'var(--primary-blue)' }}>{shipment.status}</span>
                </div>
                <div style={{ width: '100%', height: '6px', backgroundColor: 'var(--border-light)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${shipment.progress}%`, height: '100%', backgroundColor: shipment.status === 'Delayed' ? 'var(--semantic-error-text)' : 'var(--primary-blue)' }} />
                </div>
              </div>
            ))}
          </div>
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

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)', alignItems: 'stretch' }}>
        <WidgetContainer title="Logistics Spend (6 Months)" style={{ minHeight: '260px' }}>
          {renderMockChart('100%', 'var(--semantic-error-text)')}
        </WidgetContainer>
        <WidgetContainer title="Recent Invoices" style={{ minHeight: '260px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { id: 'INV-2026-001', amount: '₹45,000', status: 'Pending', date: 'May 20, 2026' },
              { id: 'INV-2026-002', amount: '₹12,500', status: 'Paid', date: 'May 15, 2026' },
              { id: 'INV-2026-003', amount: '₹8,200', status: 'Paid', date: 'May 10, 2026' }
            ].map((inv, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '12px', borderBottom: idx < 2 ? '1px solid var(--border-light)' : 'none' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{inv.id}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{inv.date}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{inv.amount}</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: inv.status === 'Paid' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }}>{inv.status}</span>
                </div>
              </div>
            ))}
          </div>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {[
              { id: 'TXN-8091', trip: 'TRP-5001', amount: '₹12,000', status: 'Cleared', date: 'May 21, 2026' },
              { id: 'TXN-8092', trip: 'TRP-4099', amount: '₹8,500', status: 'Pending', date: 'May 19, 2026' },
              { id: 'TXN-8093', trip: 'TRP-4088', amount: '₹22,000', status: 'Cleared', date: 'May 15, 2026' }
            ].map((txn, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '16px', borderBottom: idx < 2 ? '1px solid var(--border-light)' : 'none' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '36px', height: '36px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Wallet size={16} color="var(--text-muted)" />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Trip Advance: {txn.trip}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{txn.date} • {txn.id}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
                  <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{txn.amount}</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '12px', backgroundColor: txn.status === 'Cleared' ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)', color: txn.status === 'Cleared' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }}>{txn.status}</span>
                </div>
              </div>
            ))}
          </div>
        </WidgetContainer>

        <WidgetContainer title="Quick Actions" flex="1 1 300px">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', height: '100%', justifyContent: 'center' }}>
            <button onClick={() => navigate('/user/loads')} style={{ padding: '16px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', transition: 'opacity 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.opacity=0.9} onMouseOut={e=>e.currentTarget.style.opacity=1}>
              <Search size={20} />
              <span style={{ fontSize: '14px', fontWeight: '600' }}>Search Available Loads</span>
            </button>
            <button onClick={() => navigate('/user/fleet/add')} style={{ padding: '16px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', borderRadius: '10px', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', transition: 'all 0.2s', flex: 1 }} onMouseOver={e=>e.currentTarget.style.borderColor='var(--primary-blue)'} onMouseOut={e=>e.currentTarget.style.borderColor='var(--border-medium)'}>
              <Truck size={20} color="var(--primary-blue)" />
              <span style={{ fontSize: '14px', fontWeight: '600' }}>Add Vehicle to Fleet</span>
            </button>
          </div>
        </WidgetContainer>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 'var(--island-gap)', alignItems: 'stretch' }}>
        <WidgetContainer title="Revenue Trends (6 Months)" style={{ minHeight: '260px' }}>
          {renderMockChart('100%', 'var(--semantic-success-text)')}
        </WidgetContainer>
        <WidgetContainer title="Fleet Pulse" style={{ minHeight: '260px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { plate: 'KL-01-AB-1234', type: 'Open Truck', status: 'On Trip' },
              { plate: 'KL-07-CD-5678', type: 'Container', status: 'Available' },
              { plate: 'KL-11-EF-9012', type: 'Trailer', status: 'Maintenance' }
            ].map((v, idx) => (
              <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: v.status === 'On Trip' ? 'var(--primary-blue)' : v.status === 'Available' ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{v.plate}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{v.type}</span>
                  </div>
                </div>
                <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)' }}>{v.status}</span>
              </div>
            ))}
          </div>
        </WidgetContainer>
      </div>
    </>
  );

  const isOnboardingPending = isKycPending || (isTransporter && isVehiclePending);

  if (isOnboardingPending) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: '40px', height: '100%' }}>
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px', letterSpacing: '-0.5px' }}>
            Login Successful
          </h1>
          <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: 0 }}>
            {isCompany ? "Ready to find new transporters?" : "Ready to find new loads?"}
          </p>
        </div>

        <div style={{ width: '100%', maxWidth: '480px' }}>
          <div style={{ marginBottom: '24px' }}>
             <h3 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px' }}>
                What's Next
             </h3>
             <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', border: '1px solid var(--border-medium)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                
                {/* Profile Created - Always Done */}
                <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: '1px solid var(--border-light)' }}>
                   <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                   </div>
                   <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '2px' }}>Profile Created</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Account setup complete</div>
                   </div>
                   <div style={{ padding: '4px 10px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '20px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                      Done
                   </div>
                </div>

                {/* Upload Documents (KYC) */}
                <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px', borderBottom: isTransporter ? '1px solid var(--border-light)' : 'none' }}>
                   <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <FileText size={20} color="white" />
                   </div>
                   <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '2px' }}>Upload Documents</div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{isCompany ? "Business Registration, PAN" : "Licence, RC, insurance"}</div>
                   </div>
                   {!isKycPending ? (
                       <div style={{ padding: '4px 10px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '20px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                          Done
                       </div>
                   ) : (
                       <div style={{ padding: '4px 10px', backgroundColor: '#fef3c7', color: '#b45309', borderRadius: '20px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                          <Clock size={12} strokeWidth={2.5} />
                          Pending
                       </div>
                   )}
                </div>

                {/* Add Vehicle (Transporter Only) */}
                {isTransporter && (
                    <div style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                       <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                          <Truck size={20} color="white" />
                       </div>
                       <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '2px' }}>Add Vehicle</div>
                          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Register your lorry / truck</div>
                       </div>
                       {!isVehiclePending ? (
                           <div style={{ padding: '4px 10px', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '20px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                              Done
                           </div>
                       ) : (
                           <div style={{ padding: '4px 10px', backgroundColor: '#fef3c7', color: '#b45309', borderRadius: '20px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Clock size={12} strokeWidth={2.5} />
                              Pending
                           </div>
                       )}
                    </div>
                )}
             </div>
          </div>
          
          <button 
             onClick={() => navigate(isKycPending ? `/user/kyc?role=${userRole}` : '/user/fleet/add')}
             style={{ width: '100%', padding: '16px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '30px', fontSize: '16px', fontWeight: '600', border: 'none', cursor: 'pointer', transition: 'opacity 0.2s', boxShadow: '0 4px 14px rgba(59, 130, 246, 0.4)' }}
             onMouseOver={e=>e.currentTarget.style.opacity=0.9} onMouseOut={e=>e.currentTarget.style.opacity=1}
          >
             Continue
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
