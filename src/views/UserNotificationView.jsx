import React from 'react';
import { Bell, AlertTriangle, Info, CheckCircle2, CreditCard } from 'lucide-react';

const MOCK_NOTIFICATIONS = [
  { id: 1, type: 'alert', title: 'Action Required: KYC Update', desc: 'Your PAN details need verification.', time: '2 hours ago', read: false },
  { id: 2, type: 'payment', title: 'Payment Released', desc: '₹18,000 has been transferred for TRP-8842.', time: '1 day ago', read: false },
  { id: 3, type: 'success', title: 'Trip Completed', desc: 'TRP-8842 has been marked as completed successfully.', time: '1 day ago', read: true },
  { id: 4, type: 'info', title: 'Welcome to the Platform', desc: 'Get started by posting your first load or adding your first vehicle.', time: '3 days ago', read: true }
];

const UserNotificationView = () => {
  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ backgroundColor: 'var(--card-bg)', padding: '24px 32px', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>Notifications</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Stay updated on your trips, payments, and account status.</p>
        </div>
        <button style={{ padding: '8px 16px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
          Mark all as read
        </button>
      </div>

      <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', overflowY: 'auto' }}>
        {MOCK_NOTIFICATIONS.map((notif, idx) => (
          <div key={notif.id} style={{ 
            padding: '20px 24px', 
            borderBottom: idx < MOCK_NOTIFICATIONS.length - 1 ? '1px solid var(--border-light)' : 'none', 
            display: 'flex', 
            gap: '16px', 
            alignItems: 'flex-start', 
            backgroundColor: notif.read ? 'transparent' : 'var(--bg-color)', 
            transition: 'all 0.2s', 
            cursor: 'pointer',
            borderLeft: notif.read ? 'none' : '4px solid var(--primary-blue)'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = notif.read ? 'transparent' : 'var(--bg-color)'}
          >
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '10px', 
              backgroundColor: notif.type === 'alert' ? 'var(--semantic-error-bg)' : 
                               notif.type === 'payment' ? 'var(--semantic-info-bg)' : 
                               notif.type === 'success' ? 'var(--semantic-success-bg)' : 
                               'var(--bg-color)', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              flexShrink: 0 
            }}>
              {notif.type === 'alert' && <AlertTriangle size={20} color="var(--semantic-error-text)" />}
              {notif.type === 'payment' && <CreditCard size={20} color="var(--semantic-info-text)" />}
              {notif.type === 'success' && <CheckCircle2 size={20} color="var(--semantic-success-text)" />}
              {notif.type === 'info' && <Info size={20} color="var(--text-muted)" />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <div style={{ fontSize: '15px', fontWeight: notif.read ? '600' : '700', color: 'var(--text-main)' }}>{notif.title}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{notif.time}</div>
              </div>
              <div style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.4' }}>{notif.desc}</div>
            </div>
            {!notif.read && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', marginTop: '6px' }} />}
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserNotificationView;
