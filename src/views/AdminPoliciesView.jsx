import React, { useState } from 'react';
import { 
  FileText, ShieldCheck, DollarSign, XCircle, FileWarning, Link as LinkIcon, Download, Globe, CheckCircle2, Save, Undo2
} from 'lucide-react';

const AdminPoliciesView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('cancellation');
  const [hasChanges, setHasChanges] = useState(false);

  // Mock Forms Data
  const [cancellationRules, setCancellationRules] = useState({
    freeCancellationWindow: '2', // hours
    penaltyFlatFee: '500', // flat INR
    penaltyPercentage: '10', // % of trip cost
    driverCompensation: '50' // % of penalty
  });

  const [commissionRates, setCommissionRates] = useState([
    { id: 1, type: 'Standard Fleet', rate: '2.5', min: '100', status: 'Active' },
    { id: 2, type: 'Premium Verified', rate: '1.5', min: '150', status: 'Active' },
    { id: 3, type: 'Spot Market (Instant Booking)', rate: '4.0', min: '250', status: 'Active' },
  ]);

  const tabs = [
    { id: 'cancellation', label: 'Cancellation Rules', icon: <XCircle size={16} /> },
    { id: 'dryrun', label: 'Dry Run Charges', icon: <FileWarning size={16} /> },
    { id: 'commission', label: 'Commission Rates', icon: <DollarSign size={16} /> },
    { id: 'insurance', label: 'Insurance Rules', icon: <ShieldCheck size={16} /> },
    { id: 'terms', label: 'Terms of Use', icon: <FileText size={16} /> },
  ];

  const handleInputChange = (setter) => (e) => {
    setter(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setHasChanges(true);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'cancellation':
        return (
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            <div style={{ backgroundColor: 'rgba(59, 130, 246, 0.1)', border: '1px solid var(--primary-blue)', borderRadius: '8px', padding: '16px', display: 'flex', gap: '12px' }}>
              <Globe size={20} color="var(--primary-blue)" style={{ flexShrink: 0 }} />
              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Live on Public Website & App</h4>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Changes saved here will instantly update the cancellation matrix shown to operators and drivers.</p>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Free Cancellation Window</label>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 4px 0' }}>Time allowed before pickup without penalty.</p>
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px' }}>
                  <input name="freeCancellationWindow" value={cancellationRules.freeCancellationWindow} onChange={handleInputChange(setCancellationRules)} style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '14px', width: '100%' }} />
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Hours</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Driver Compensation Share</label>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 4px 0' }}>Percentage of penalty distributed to driver.</p>
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px' }}>
                  <input name="driverCompensation" value={cancellationRules.driverCompensation} onChange={handleInputChange(setCancellationRules)} style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '14px', width: '100%' }} />
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>%</span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Penalty (Flat Fee)</label>
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px' }}>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', marginRight: '8px' }}>₹</span>
                  <input name="penaltyFlatFee" value={cancellationRules.penaltyFlatFee} onChange={handleInputChange(setCancellationRules)} style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '14px', width: '100%' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Penalty (Percentage of Trip)</label>
                <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px' }}>
                  <input name="penaltyPercentage" value={cancellationRules.penaltyPercentage} onChange={handleInputChange(setCancellationRules)} style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '14px', width: '100%' }} />
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>%</span>
                </div>
              </div>
            </div>
            <p style={{ fontSize: '12px', color: 'var(--semantic-info-text)' }}>Note: The system will charge whichever penalty amount is higher (Flat Fee vs Percentage).</p>
          </div>
        );

      case 'commission':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
                <tr>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Operator Type</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Platform Rate (%)</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Min Floor (₹)</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
                  <th style={{ padding: '16px 24px' }}></th>
                </tr>
              </thead>
              <tbody>
                {commissionRates.map((rate, idx) => (
                  <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{rate.type}</td>
                    <td style={{ padding: '16px 24px' }}>
                      <input type="text" defaultValue={rate.rate} onChange={() => setHasChanges(true)} style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', padding: '6px 10px', borderRadius: '6px', width: '60px', textAlign: 'center' }} />
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <input type="text" defaultValue={rate.min} onChange={() => setHasChanges(true)} style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', padding: '6px 10px', borderRadius: '6px', width: '80px', textAlign: 'center' }} />
                    </td>
                    <td style={{ padding: '16px 24px' }}>
                      <span style={{ backgroundColor: 'rgba(52, 211, 153, 0.15)', color: 'var(--semantic-success-text)', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600' }}>{rate.status}</span>
                    </td>
                    <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                      <button style={{ backgroundColor: 'transparent', border: '1px solid var(--border-medium)', padding: '4px 12px', borderRadius: '6px', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer' }}>Edit Override</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ padding: '24px' }}>
              <button style={{ backgroundColor: 'transparent', border: '1px dashed var(--border-medium)', width: '100%', padding: '12px', borderRadius: '8px', color: 'var(--primary-blue)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                + Add Tiered Commission Rate
              </button>
            </div>
          </div>
        );
      
      case 'terms':
        return (
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Terms of Use (T&C) Document</h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}><LinkIcon size={14} /> Copy Public Link</button>
                <button style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', cursor: 'pointer' }}><Download size={14} /> Download PDF</button>
              </div>
            </div>
            
            <div style={{ flex: 1, backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column' }}>
              {/* Fake WYSIWYG Toolbar */}
              <div style={{ display: 'flex', gap: '12px', borderBottom: '1px solid var(--border-light)', paddingBottom: '12px', marginBottom: '16px', color: 'var(--text-muted)', fontSize: '14px', fontWeight: '600' }}>
                <span>B</span><span>I</span><span>U</span><span>T</span><span>≡</span><span>≡</span>
              </div>
              <textarea 
                defaultValue="## 1. Acceptance of Terms&#10;By accessing and using the Lorry Driver platform, you accept and agree to be bound by the terms and provision of this agreement.&#10;&#10;## 2. Platform Liability&#10;Lorry Driver acts strictly as an intermediary connecting Transporters and Shippers. We are not liable for cargo damage unhandled by explicitly opted insurance plans..."
                onChange={() => setHasChanges(true)}
                style={{ flex: 1, backgroundColor: 'transparent', border: 'none', color: 'var(--text-main)', fontSize: '14px', lineHeight: '1.6', outline: 'none', resize: 'none', fontFamily: 'monospace' }} 
              />
            </div>
          </div>
        )
      
      default:
        return (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <FileWarning size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
            <p style={{ fontSize: '14px', fontWeight: '500' }}>This configuration module is under development.</p>
          </div>
        );
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Policy Management</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Configure global system rules, rates, and legal declarations.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          {hasChanges ? (
            <>
              <button 
                onClick={() => setHasChanges(false)}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}
              >
                <Undo2 size={16} /> Discard
              </button>
              <button 
                onClick={() => setHasChanges(false)}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--semantic-success-text)', border: 'none', color: '#101010', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}
              >
                <Save size={16} /> Publish Changes
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--semantic-success-text)', fontSize: '13px', fontWeight: '600', padding: '8px 16px' }}>
              <CheckCircle2 size={16} /> Up to Date
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flex: 1, minHeight: 0, flexWrap: 'wrap' }}>
        {/* Sidebar Tabs */}
        <div style={{
          width: '260px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column', padding: '16px', flexShrink: 0, flexGrow: 1
        }}>
          <h3 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '16px', paddingLeft: '8px' }}>Configurations</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 14px', borderRadius: '8px', border: 'none',
                  backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                  cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '600' : '500',
                  textAlign: 'left'
                }}
                onMouseOver={(e) => { if(activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)' } }}
                onMouseOut={(e) => { if(activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)' } }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Editor Panel */}
        <div style={{
          flex: '1 1 500px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          {renderContent()}
        </div>

      </div>
    </div>
  );
};

export default AdminPoliciesView;
