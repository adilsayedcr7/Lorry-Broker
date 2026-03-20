import React from 'react';
import { Search, Bell, ChevronDown } from 'lucide-react';

const TopNavbar = () => {
  return (
    <header style={{
      padding: '16px 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      backgroundColor: 'var(--card-bg)',
      borderRadius: '24px',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      flexShrink: 0 // Prevent squishing
    }}>
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '12px',
        fontWeight: '700',
        fontSize: 'var(--heading-md)',
        color: 'var(--text-main)',
        letterSpacing: '0.5px'
      }}>
        <div style={{
          width: '32px',
          height: '32px',
          background: 'linear-gradient(135deg, #3E63DD, #5E81F4)',
          borderRadius: '8px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontSize: '16px',
          boxShadow: '0 2px 8px rgba(62, 99, 221, 0.3)'
        }}>
          D
        </div>
        WELLIT
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        {/* Search Bar */}
        <div style={{
          position: 'relative',
          width: '360px'
        }}>
          <Search size={18} style={{ 
            position: 'absolute', 
            left: '16px', 
            top: '50%', 
            transform: 'translateY(-50%)',
            color: 'var(--text-muted)'
          }} />
          <input 
            type="text"
            placeholder="Search tickets, users, or IDs…"
            style={{
              width: '100%',
              padding: '12px 16px 12px 48px',
              borderRadius: '24px',
              border: '1px solid var(--border-medium)',
              backgroundColor: '#f8fafc',
              fontSize: 'var(--body-md)',
              outline: 'none',
              transition: 'all 0.2s',
              color: 'var(--text-main)'
            }}
            onFocus={(e) => {
              e.target.style.border = '1px solid var(--primary-blue)';
              e.target.style.backgroundColor = 'white';
              e.target.style.boxShadow = '0 0 0 3px var(--primary-light)';
            }}
            onBlur={(e) => {
              e.target.style.border = '1px solid var(--border-medium)';
              e.target.style.backgroundColor = '#f8fafc';
              e.target.style.boxShadow = 'none';
            }}
          />
        </div>

        {/* Notifications */}
        <button style={{
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          backgroundColor: '#f8fafc',
          border: '1px solid var(--border-medium)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          transition: 'background-color 0.2s, border-color 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--text-lighter)'}
        onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-medium)'}
        >
          <Bell size={20} color="var(--text-main)" />
          {/* Badge */}
          <div style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            width: '8px',
            height: '8px',
            backgroundColor: 'var(--accent-red-text)',
            borderRadius: '50%',
            border: '2px solid white'
          }} />
        </button>

        {/* Profile */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          backgroundColor: 'white',
          padding: '6px 16px 6px 6px',
          borderRadius: '32px',
          border: '1px solid var(--border-medium)',
          cursor: 'pointer',
          transition: 'border-color 0.2s',
          boxShadow: 'var(--shadow-sm)'
        }}
        onMouseOver={(e) => e.currentTarget.style.borderColor = 'var(--text-lighter)'}
        onMouseOut={(e) => e.currentTarget.style.borderColor = 'var(--border-medium)'}
        >
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: '#f1f5f9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '600',
            color: 'var(--text-main)',
            fontSize: 'var(--body-md)'
          }}>
            L
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)', lineHeight: '1.2' }}>LorryB</span>
            <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>Admin</span>
          </div>
          <ChevronDown size={16} color="var(--text-muted)" style={{ marginLeft: '8px' }} />
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
