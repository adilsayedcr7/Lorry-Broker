import React from 'react';
import { Ticket, ArrowLeft } from 'lucide-react';

const TicketHeader = ({ ticket, onBack }) => {
  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: '16px',
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      gap: '16px',
      flexShrink: 0,
    }}>
      {/* Left: Back button + Ticket icon + Title */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {onBack && (
          <button 
            onClick={onBack}
            style={{
              width: '36px', height: '36px',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backgroundColor: 'var(--bg-color)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              flexShrink: 0
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--border-medium)'; e.currentTarget.style.color = 'var(--text-main)'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
            title="Back to tickets"
          >
            <ArrowLeft size={18} />
          </button>
        )}
        <div style={{
          width: '44px', height: '44px',
          backgroundColor: 'var(--bg-color)', borderRadius: '12px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          border: '1px solid var(--border-light)', flexShrink: 0,
        }}>
          <Ticket size={20} color="var(--semantic-info-text)" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
          <span style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-main)', letterSpacing: '-0.2px' }}>
            Ticket #{ticket.id}
          </span>
          <span style={{ fontSize: '13px', color: 'var(--text-lighter)', fontWeight: '400' }}>
            {ticket.typeLabel}
          </span>
        </div>
      </div>

      {/* Right: Stats row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
        {/* Status */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: 'var(--semantic-success-text)' }} />
            <span style={{ fontSize: '14px', color: 'var(--semantic-success-text)', fontWeight: '600' }}>Open</span>
          </div>
        </div>

        <div style={{ width: '1px', height: '32px', backgroundColor: 'var(--bg-color)' }} />

        {/* Raised By */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Raised By</span>
          <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>{ticket.raisedBy}</span>
        </div>

        <div style={{ width: '1px', height: '32px', backgroundColor: 'var(--bg-color)' }} />

        {/* Submitted On */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Submitted On</span>
          <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>{ticket.submittedOn}</span>
        </div>

        <div style={{ width: '1px', height: '32px', backgroundColor: 'var(--bg-color)' }} />

        {/* Updated On */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Updated On</span>
          <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>Mar 21, 2026</span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(TicketHeader);
