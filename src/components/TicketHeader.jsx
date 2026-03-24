import React from 'react';
import { Ticket, Users, Calendar, ArrowLeft } from 'lucide-react';

const TicketHeader = ({ ticket, onBack }) => {
  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding: 'var(--card-padding)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      flexWrap: 'wrap',
      gap: '16px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        {onBack && (
          <button 
            onClick={onBack}
            style={{
              width: '36px', height: '36px',
              borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backgroundColor: '#f1f5f9',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-muted)',
              cursor: 'pointer',
              transition: 'all 0.2s',
              flexShrink: 0
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#e2e8f0'; e.currentTarget.style.color = 'var(--text-main)'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = 'var(--text-muted)'; }}
            title="Back to tickets"
          >
            <ArrowLeft size={18} />
          </button>
        )}
        <div style={{
          width: '48px',
          height: '48px',
          backgroundColor: '#f8fafc',
          borderRadius: '12px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          border: '1px solid var(--border-light)',
          flexShrink: 0
        }}>
          <Ticket size={24} color="var(--text-muted)" />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          <h1 style={{ 
            fontSize: 'var(--heading-xl)', 
            fontWeight: '700', 
            color: 'var(--text-main)',
            letterSpacing: '-0.3px',
            lineHeight: '1.2'
          }}>
            Ticket #{ticket.id}
          </h1>
          <p style={{ 
            color: 'var(--text-muted)', 
            fontSize: 'var(--body-md)',
            fontWeight: '400'
          }}>
            {ticket.typeLabel}
          </p>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'center' }}>
          <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>STATUS</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            <span style={{ fontSize: 'var(--body-md)', color: '#10b981', fontWeight: '600' }}>Open</span>
          </div>
        </div>
        <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--border-light)' }} />
        <HeaderStat 
          label="RAISED BY" 
          value={ticket.raisedBy} 
        />
        <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--border-light)' }} />
        <HeaderStat 
          label="SUBMITTED ON" 
          value={ticket.submittedOn} 
        />
        <div style={{ width: '1px', height: '36px', backgroundColor: 'var(--border-light)' }} />
        <HeaderStat 
          label="UPDATED ON" 
          value="Mar 21, 2026" 
        />
      </div>
    </div>
  );
};

const HeaderStat = ({ label, value }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', alignItems: 'center' }}>
    <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
      {label}
    </span>
    <span style={{ 
      fontSize: 'var(--body-md)', 
      color: 'var(--text-main)', 
      fontWeight: '600'
    }}>
      {value}
    </span>
  </div>
);

export default TicketHeader;
