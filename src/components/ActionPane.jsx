import React from 'react';

const ActionPane = ({ allVerified = false }) => {
  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding: 'var(--card-padding)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px'
    }}>
      <h2 style={{ 
        fontSize: 'var(--heading-sm)', 
        fontWeight: '600', 
        color: 'var(--text-main)',
      }}>
        Actions
      </h2>

      <textarea
        placeholder="Add a note or reason for your decision…"
        style={{
          width: '100%',
          height: '72px',
          padding: '12px',
          borderRadius: '10px',
          border: '1px solid var(--border-medium)',
          backgroundColor: '#fafafa',
          fontSize: 'var(--body-md)',
          resize: 'none',
          outline: 'none',
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
        onFocus={(e) => {
          e.target.style.border = '1px solid var(--primary-blue)';
          e.target.style.boxShadow = '0 0 0 3px var(--primary-light)';
        }}
        onBlur={(e) => {
          e.target.style.border = '1px solid var(--border-medium)';
          e.target.style.boxShadow = 'none';
        }}
      />

      <label style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '6px',
        fontSize: 'var(--body-sm)',
        color: 'var(--text-muted)',
        fontWeight: '400',
        cursor: 'pointer',
      }}>
        <input 
          type="checkbox" 
          style={{ width: '14px', height: '14px', accentColor: 'var(--primary-blue)', cursor: 'pointer' }} 
        />
        <span>Notify the user via email</span>
      </label>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
        <button style={{
          padding: '12px',
          backgroundColor: 'var(--primary-blue)',
          color: 'white',
          borderRadius: '10px',
          fontWeight: '600',
          fontSize: 'var(--body-md)',
          boxShadow: '0 2px 4px rgba(37, 99, 235, 0.2)'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}
        >
          Approve Ticket
        </button>

        <button 
          disabled={allVerified}
          style={{
            padding: '12px',
            backgroundColor: allVerified ? '#fef2f2' : 'white',
            color: allVerified ? '#fca5a5' : 'var(--accent-red-text)',
            borderRadius: '10px',
            fontWeight: '600',
            fontSize: 'var(--body-md)',
            border: '1px solid var(--accent-red-bg)',
            transition: 'background-color 0.2s',
            cursor: allVerified ? 'not-allowed' : 'pointer',
            opacity: allVerified ? 0.5 : 1
          }}
          onMouseOver={(e) => { if (!allVerified) e.currentTarget.style.backgroundColor = 'var(--accent-red-bg)'; }}
          onMouseOut={(e) => { if (!allVerified) e.currentTarget.style.backgroundColor = 'white'; }}
        >
          Reject Ticket
        </button>
      </div>
    </div>
  );
};

export default ActionPane;
