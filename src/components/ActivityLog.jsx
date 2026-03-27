import React, { useState, useEffect } from 'react';

const ActivityLog = () => {
  const [logs, setLogs] = useState([
    { id: 3, label: 'Documents pending verification', time: '5:12 pm' },
    { id: 2, label: 'Reviewed by John (Admin)', time: '4:50 pm' },
    { id: 1, label: 'Ticket submitted by applicant', time: '4:27 pm' },
  ]);

  useEffect(() => {
    const handleAddAudit = (e) => {
      const ts = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }).toLowerCase();
      setLogs((prev) => [
        { id: Date.now(), label: e.detail.message, time: ts },
        ...prev
      ]);
    };
    window.addEventListener('addTicketAudit', handleAddAudit);
    return () => window.removeEventListener('addTicketAudit', handleAddAudit);
  }, []);

  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding: 'var(--card-padding)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      minHeight: 0
    }}>
      <h2 style={{ 
        fontSize: 'var(--heading-sm)', 
        fontWeight: '600', 
        color: 'var(--text-main)', 
        marginBottom: '16px',
        flexShrink: 0
      }}>
        Activity Log
      </h2>

      <div style={{ 
        textAlign: 'center', 
        color: 'var(--text-lighter)', 
        fontSize: 'var(--body-sm)',
        fontWeight: '500',
        marginBottom: '16px',
        borderBottom: '1px solid var(--border-light)',
        paddingBottom: '12px',
        flexShrink: 0
      }}>
        April 21 2026
      </div>

      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px', 
        position: 'relative',
        flex: 1,
        overflowY: 'auto',
      }}>
        {/* Vertical line timeline */}
        <div style={{
          position: 'absolute',
          left: '6px',
          top: '6px',
          bottom: '6px',
          width: '2px',
          backgroundColor: 'var(--border-light)',
          zIndex: 0
        }} />

        {logs.map((log, index) => (
          <div key={log.id} style={{ display: 'flex', alignItems: 'flex-start', position: 'relative', zIndex: 1, marginBottom: '20px' }}>
            <div style={{
              width: '14px',
              height: '14px',
              borderRadius: '50%',
              backgroundColor: index === 0 ? 'var(--primary-blue)' : 'var(--card-bg)',
              border: index === 0 ? '3px solid var(--primary-light)' : '2px solid var(--border-medium)',
              marginTop: '2px',
              marginRight: '12px',
              flexShrink: 0
            }} />
            <div style={{ display: 'flex', flex: 1, flexDirection: 'column' }}>
              <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500', lineHeight: '1.4' }}>{log.label}</span>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', marginTop: '2px' }}>{log.time}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActivityLog;
