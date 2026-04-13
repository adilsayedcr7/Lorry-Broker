import React, { useState, useRef, useEffect } from 'react';
import { Pencil } from 'lucide-react';

const EditableStatCard = ({ 
  label, 
  value, 
  icon, // can be a string (emoji) or a React element
  subtitle,
  color = 'var(--primary-blue)',
  bg = 'transparent',
  options = [], 
  activeStats = [],
  onChangeLabel,
  onClickCard, // New prop for drill-down navigation
  // New style variant for pages like Invoices that have different card structure
  variant = 'default' 
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const availableOptions = options.filter(opt => !activeStats.includes(opt));

  return (
    <div 
      ref={dropdownRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(e) => {
        if (!isDropdownOpen && onClickCard) onClickCard(label);
      }}
      style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: variant === 'lucide' ? '20px 24px' : '16px 20px', 
        boxShadow: isHovered ? 'var(--shadow-md)' : 'var(--shadow-sm)',
        border: isHovered ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        position: 'relative', transition: 'all 0.2s', cursor: onClickCard ? 'pointer' : 'default',
        zIndex: isDropdownOpen ? 10 : 1,
        transform: isHovered && onClickCard ? 'translateY(-2px)' : 'none',
        display: variant === 'lucide' ? 'flex' : 'block',
        alignItems: variant === 'lucide' ? 'center' : 'stretch',
        gap: variant === 'lucide' ? '16px' : '0'
      }}
    >
      <button 
        onClick={(e) => { e.stopPropagation(); setIsDropdownOpen(!isDropdownOpen); }}
        style={{
          position: 'absolute', top: '10px', right: '10px', width: '26px', height: '26px', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-color)',
          border: '1px solid var(--border-light)', color: 'var(--text-lighter)', cursor: 'pointer',
          opacity: isHovered || isDropdownOpen ? 1 : 0, transition: 'opacity 0.15s, background-color 0.15s', zIndex: 2
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
      >
        <Pencil size={11} />
      </button>

      {isDropdownOpen && availableOptions.length > 0 && (
        <div style={{
          position: 'absolute', top: '40px', right: '10px', width: '200px', backgroundColor: 'var(--card-bg)',
          border: '1px solid var(--border-medium)', borderRadius: '10px', boxShadow: 'var(--shadow-md)',
          zIndex: 20, padding: '4px'
        }}>
          {availableOptions.map(opt => (
            <button
              key={opt}
              onClick={() => { onChangeLabel(opt); setIsDropdownOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
                fontWeight: opt === label ? '600' : '400', color: opt === label ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: opt === label ? 'var(--primary-light)' : 'transparent', borderRadius: '6px',
                cursor: 'pointer', transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { if (opt !== label) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
              onMouseOut={(e) => { if (opt !== label) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      {variant === 'lucide' ? (
        <>
          <div style={{ padding: '12px', backgroundColor: bg, borderRadius: '12px', color: color }}>
            {icon}
          </div>
          <div>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', fontWeight: '500' }}>{label}</p>
            <h3 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', marginTop: '2px' }}>{value}</h3>
            {subtitle && <p style={{ fontSize: '11px', color: 'var(--text-lighter)', marginTop: '2px' }}>{subtitle}</p>}
          </div>
        </>
      ) : (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
            <span style={{ fontSize: '14px' }}>{icon}</span>
            <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', fontWeight: '400' }}>{label}</span>
          </div>
          <span style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color }}>{value}</span>
        </>
      )}
    </div>
  );
};

export default EditableStatCard;
