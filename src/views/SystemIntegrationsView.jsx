import React, { useState } from 'react';
import { 
  CreditCard, ShieldCheck, Truck, FileText, MessageSquare, 
  Settings, CheckCircle2, AlertCircle, RefreshCw, Plus, X
} from 'lucide-react';

const MOCK_INTEGRATIONS = [
  { id: 'pay_razor', name: 'Razorpay', category: 'Payment Gateway', status: 'Connected', icon: <CreditCard size={24} color="#101010" />, bg: '#fff' },
  { id: 'pay_payu', name: 'PayU', category: 'Payment Gateway', status: 'Configuration Needed', icon: <CreditCard size={24} color="#fff" />, bg: '#00a368' },
  { id: 'gov_digi', name: 'DigiLocker', category: 'Document Verification', status: 'Connected', icon: <ShieldCheck size={24} color="#0d428b" />, bg: '#fff' },
  { id: 'gov_vahan', name: 'VAHAN API', category: 'Vehicle Verification', status: 'Connected', icon: <Truck size={24} color="#e53935" />, bg: '#fff' },
  { id: 'gov_gst', name: 'GST & PAN', category: 'Tax Verification', status: 'API Error', icon: <FileText size={24} color="#fff" />, bg: '#f59e0b' },
  { id: 'com_wa', name: 'WhatsApp Business', category: 'Communications', status: 'Connected', icon: <MessageSquare size={24} color="#fff" />, bg: '#25D366' },
  { id: 'com_sms', name: 'Twilio SMS', category: 'Communications', status: 'Configuration Needed', icon: <MessageSquare size={24} color="#fff" />, bg: '#F22F46' },
];

const SystemIntegrationsView = ({ userRole }) => {
  const [selectedConfig, setSelectedConfig] = useState(null);

  const renderConfigDrawer = () => {
    if (!selectedConfig) return null;

    return (
      <div style={{
        position: 'absolute', top: 0, right: 0, bottom: 0, width: 'min(400px, 90vw)',
        backgroundColor: 'var(--card-bg)', borderLeft: '1px solid var(--border-medium)',
        boxShadow: '-8px 0 24px rgba(0,0,0,0.5)', zIndex: 10, display: 'flex', flexDirection: 'column'
      }}>
        {/* Drawer Header */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: selectedConfig.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-medium)' }}>
              {selectedConfig.icon}
            </div>
            <div>
              <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{selectedConfig.name}</h3>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>{selectedConfig.category}</p>
            </div>
          </div>
          <button onClick={() => setSelectedConfig(null)} style={{ backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
            <X size={20} />
          </button>
        </div>

        {/* Drawer Content */}
        <div style={{ padding: '24px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-medium)' }}>
            <div>
              <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Environment</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Production Mode</p>
            </div>
            {/* Fake Toggle */}
            <div style={{ width: '40px', height: '24px', backgroundColor: 'var(--semantic-success-text)', borderRadius: '12px', position: 'relative', cursor: 'pointer' }}>
              <div style={{ position: 'absolute', right: '2px', top: '2px', width: '20px', height: '20px', backgroundColor: '#101010', borderRadius: '50%' }} />
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>API Key / Client ID</label>
             <input type="password" value="••••••••••••••••••••••••" readOnly style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px', color: 'var(--text-main)', fontSize: '13px', outline: 'none' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>API Secret</label>
             <input type="password" value="••••••••••••••••••••••••••••••••" readOnly style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px', color: 'var(--text-main)', fontSize: '13px', outline: 'none' }} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
             <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Webhook Endpoint</label>
             <div style={{ display: 'flex', gap: '8px' }}>
               <input type="text" value="https://api.lorrydriver.in/webhooks/razorpay" readOnly style={{ flex: 1, backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px', color: 'var(--text-muted)', fontSize: '12px', outline: 'none' }} />
               <button style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '0 12px', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>Copy</button>
             </div>
          </div>
        </div>

        {/* Drawer Footer */}
        <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '12px' }}>
          <button style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', padding: '12px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            <RefreshCw size={16} /> Test Connection
          </button>
          <button style={{ flex: 1, padding: '12px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)' }}>
            Save config
          </button>
        </div>
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)', position: 'relative', overflow: 'hidden' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>API Integrations</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Manage external service connections for Payments, Verification, and Communications.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
          backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
          fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
        }}>
          <Plus size={16} /> Add Custom Webhook
        </button>
      </div>

      {/* Grid Area */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
          {MOCK_INTEGRATIONS.map((integration) => (
            <div key={integration.id} 
              onClick={() => setSelectedConfig(integration)}
              style={{
                backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)',
                padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', cursor: 'pointer',
                transition: 'border-color 0.2s, box-shadow 0.2s'
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.boxShadow = 'none'; }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: integration.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-medium)' }}>
                  {integration.icon}
                </div>
                <div style={{ 
                  display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '12px',
                  backgroundColor: integration.status === 'Connected' ? 'rgba(52, 211, 153, 0.15)' : integration.status === 'Configuration Needed' ? 'var(--bg-color)' : 'rgba(239, 68, 68, 0.15)',
                  color: integration.status === 'Connected' ? 'var(--semantic-success-text)' : integration.status === 'Configuration Needed' ? 'var(--text-muted)' : 'var(--semantic-error-text)',
                  border: integration.status === 'Configuration Needed' ? '1px solid var(--border-medium)' : 'none'
                }}>
                  {integration.status === 'Connected' && <CheckCircle2 size={14} />}
                  {integration.status === 'Configuration Needed' && <Settings size={14} />}
                  {integration.status === 'API Error' && <AlertCircle size={14} />}
                  {integration.status}
                </div>
              </div>
              
              <div>
                <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>{integration.name}</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>{integration.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {renderConfigDrawer()}
    </div>
  );
};

export default SystemIntegrationsView;
