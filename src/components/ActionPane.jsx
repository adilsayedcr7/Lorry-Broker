import React, { useState } from 'react';

const ROLE_GROUPS = ['Admin', 'Operations', 'Finance', 'Compliance', 'Support'];

const ActionPane = ({ allVerified = false, assignedGroup = 'Support', onReassign }) => {
  const [selectedGroup, setSelectedGroup] = useState(assignedGroup);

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

      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', marginBottom: '8px' }}>
        <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>Assigned Group</span>
        <select 
          value={selectedGroup}
          onChange={(e) => {
            setSelectedGroup(e.target.value);
            if(onReassign) onReassign(e.target.value);
          }}
          style={{ 
            width: '100%', padding: '10px 12px', borderRadius: '8px', 
            border: '1px solid var(--border-medium)', fontSize: 'var(--body-md)', 
            outline: 'none', backgroundColor: '#fafbfc', color: 'var(--text-main)', 
            cursor: 'pointer', fontFamily: 'inherit'
          }}
        >
          {ROLE_GROUPS.map(grp => (
            <option key={grp} value={grp}>{grp}</option>
          ))}
        </select>
      </div>

      {selectedGroup === assignedGroup ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
          <button style={{
            padding: '12px',
            backgroundColor: 'var(--primary-blue)',
            color: 'white',
            borderRadius: '10px',
            fontWeight: '600',
            fontSize: 'var(--body-md)',
            boxShadow: '0 2px 4px rgba(37, 99, 235, 0.2)',
            cursor: 'pointer',
            border: 'none',
            transition: 'background-color 0.2s'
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
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '4px' }}>
          <button style={{
            padding: '12px',
            backgroundColor: 'var(--text-main)',
            color: 'white',
            borderRadius: '10px',
            fontWeight: '600',
            fontSize: 'var(--body-md)',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
            transition: 'background-color 0.2s',
            cursor: 'pointer',
            border: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'black'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--text-main)'}
          onClick={() => {
            if(onReassign) onReassign(selectedGroup);
            alert(`Simulated: Ticket successfully routed to the ${selectedGroup} team.`);
          }}
          >
            Assign to {selectedGroup}
          </button>
        </div>
      )}
    </div>
  );
};

export default ActionPane;
