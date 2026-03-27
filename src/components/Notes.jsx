import React from 'react';

const Notes = () => {
  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding: 'var(--card-padding)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <h2 style={{ 
        fontSize: 'var(--heading-sm)', 
        fontWeight: '600', 
        color: 'var(--text-main)', 
        marginBottom: '12px'
      }}>
        Internal Notes
      </h2>
      <textarea 
        placeholder="Add internal notes about this ticket… (auto-saved)"
        style={{
          width: '100%',
          minHeight: '80px',
          padding: '12px',
          borderRadius: '10px',
          border: '1px solid var(--border-light)',
          backgroundColor: 'var(--bg-color)',
          fontSize: 'var(--body-md)',
          resize: 'none',
          outline: 'none',
          color: 'var(--text-main)'
        }}
        onFocus={(e) => {
          e.target.style.border = '1px solid var(--primary-blue)';
          e.target.style.boxShadow = '0 0 0 3px var(--primary-light)';
        }}
        onBlur={(e) => {
          e.target.style.border = '1px solid var(--border-light)';
          e.target.style.boxShadow = 'none';
        }}
      />
    </div>
  );
};

export default Notes;
