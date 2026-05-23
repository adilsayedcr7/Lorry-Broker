import React, { useState } from 'react';
import { 
  MessageSquare, Mail, BellRing, Save, Search, Settings2, 
  Trash2, Plus, CornerDownRight, Zap
} from 'lucide-react';

const MOCK_TEMPLATES = [
  { id: 'TPL-SMS-101', name: 'Trip Confirmation', channel: 'SMS', tags: '{{DRIVER_NAME}}, {{TRP_ID}}, {{START_LOC}}', active: true },
  { id: 'TPL-EML-204', name: 'Monthly Settlement Invoice', channel: 'Email', tags: '{{COMPANY_NAME}}, {{MONTH}}, {{TOTAL_AMT}}', active: true },
  { id: 'TPL-PUSH-301', name: 'New Load Alert (Nearby)', channel: 'Push Notification', tags: '{{LOAD_TYPE}}, {{DISTANCE_KM}}, {{RATE}}', active: false },
  { id: 'TPL-SMS-105', name: 'OTP Verification', channel: 'SMS', tags: '{{OTP_CODE}}, {{EXPIRY_MINS}}', active: true },
];

const SystemNotificationsView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('SMS Modules');
  const [editorState, setEditorState] = useState({
    name: 'Trip Confirmation',
    subject: '', // For Email
    body: 'Hi {{DRIVER_NAME}}, your trip {{TRP_ID}} starting from {{START_LOC}} is confirmed. Please reach by time.',
  });

  const tabs = [
    { id: 'SMS Modules', icon: <MessageSquare size={16} /> },
    { id: 'Email Templates', icon: <Mail size={16} /> },
    { id: 'Push Rules', icon: <BellRing size={16} /> }
  ];

  const currentChannel = activeTab === 'SMS Modules' ? 'SMS' : activeTab === 'Email Templates' ? 'Email' : 'Push Notification';
  const filteredTemplates = MOCK_TEMPLATES.filter(t => t.channel === currentChannel);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Notification Engine</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Configure dynamic message templates and delivery rules for users.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
          backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
          fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
        }}>
          <Plus size={16} /> Create Template
        </button>
      </div>

      {/* Main Container */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flex: 1, minHeight: 0, flexWrap: 'wrap' }}>
        
        {/* Left pane: Navigation & List */}
        <div style={{ width: '340px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', overflow: 'hidden', flexShrink: 0, flexGrow: 1 }}>
          {/* Tabs */}
          <div style={{ display: 'flex', padding: '16px', gap: '8px', borderBottom: '1px solid var(--border-light)' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', padding: '10px 4px', borderRadius: '8px', border: 'none',
                  backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                  cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '600' : '500',
                }}
              >
                {tab.icon}
                <span style={{ fontSize: '11px' }}>{tab.id.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 14px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input type="text" placeholder="Search templates..." style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }} />
            </div>
          </div>

          {/* List */}
          <div style={{ flex: 1, overflowY: 'auto' }}>
            {filteredTemplates.map((template, idx) => (
              <div key={idx} 
                style={{ 
                  padding: '16px', borderBottom: '1px solid var(--border-light)', cursor: 'pointer',
                  backgroundColor: idx === 0 ? 'var(--bg-color)' : 'transparent' 
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>{template.name}</h4>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: template.active ? 'var(--semantic-success-text)' : 'var(--text-lighter)' }} />
                </div>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0, fontFamily: 'monospace' }}>{template.id}</p>
              </div>
            ))}
            {filteredTemplates.length === 0 && (
               <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <p style={{ fontSize: '13px', fontWeight: '500' }}>No {activeTab.toLowerCase()} found.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right pane: Editor */}
        <div style={{ flex: '1 1 500px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* Editor Toolbar */}
          <div style={{ display: 'flex', padding: '20px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>{editorState.name}</h2>
              <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{activeTab} • Active Route</span>
            </div>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                <Settings2 size={16} /> Logic Rules
              </button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--semantic-success-text)', border: 'none', color: 'white', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(5, 150, 105, 0.25)' }}>
                <Save size={16} /> Save Changes
              </button>
            </div>
          </div>

          <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Form Fields */}
            {activeTab === 'Email Templates' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Email Subject</label>
                <input 
                  type="text" 
                  value="Your Ziptruck Trip {{TRP_ID}} is Confirmed" 
                  style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '12px 16px', color: 'var(--text-main)', fontSize: '14px', outline: 'none', fontFamily: 'monospace' }} 
                />
              </div>
            )}

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Message Body (Supports dynamic tags)</label>
              <textarea 
                value={editorState.body}
                onChange={(e) => setEditorState({...editorState, body: e.target.value})}
                style={{ flex: 1, minHeight: '200px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '16px', color: 'var(--text-main)', fontSize: '14px', outline: 'none', fontFamily: 'monospace', resize: 'vertical', lineHeight: '1.5' }} 
              />
            </div>

            {/* Smart Tags Panel */}
            <div style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '20px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px' }}><Zap size={14} color="var(--semantic-warning-text)" /> Available Smart Tags</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {['{{DRIVER_NAME}}', '{{TRP_ID}}', '{{START_LOC}}', '{{END_LOC}}', '{{VEHICLE_NO}}', '{{DATE}}', '{{COMPANY_NAME}}'].map(tag => (
                  <span key={tag} style={{ backgroundColor: 'var(--card-bg)', border: '1px dashed var(--border-medium)', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontFamily: 'monospace', color: 'var(--primary-blue)', cursor: 'copy' }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Trigger Config for Push */}
            {activeTab === 'Push Rules' && (
              <div style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '20px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px' }}><Settings2 size={14} /> Trigger Condition</h4>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                  <select style={{ color: 'var(--text-main)', flex: 1, minWidth: '240px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px', color: 'var(--text-main)', fontSize: '13px', outline: 'none' }}>
                    <option>When Trip State Changes to "Confirmed"</option>
                    <option>When Driver Reaches Geofence (10km)</option>
                    <option>On New Broadcast Matching Driver Route</option>
                  </select>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <CornerDownRight size={16} color="var(--text-muted)" />
                    <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Send to App: Driver App</span>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                <Trash2 size={16} /> Delete Template
              </button>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default SystemNotificationsView;
