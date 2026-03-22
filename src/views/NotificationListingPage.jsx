import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Filter, Search, ChevronLeft, ChevronRight, ChevronDown, Bell, Check, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X, Pencil } from 'lucide-react';

const STAT_OPTIONS = ['Total Notifications', 'Unread', 'System Alerts', 'Account Updates'];

const CATEGORIES = ['System', 'Account', 'Ticket', 'KYC'];
const CATEGORY_ICONS = {
  System: '⚠️',
  Account: '👤',
  Ticket: '🎫',
  KYC: '🛡️',
};
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const generateNotifications = () => {
  const messages = [
    'Your account has been created and pending approval.',
    'Ticket #12483982 has been moved to Finance Review.',
    'New Transporter uploaded their KYC documents.',
    'System scheduled maintenance in 24 hours.',
    'A dispute #9923 was raised for Trip #8812.',
    'Invoice #INV-2026-001 has been generated.',
    'Driver Rajesh completed 100 trips.',
    'Warning: Unusual login attempt detected.'
  ];
  
  const data = [];
  for (let i = 0; i < 60; i++) {
    const category = CATEGORIES[i % 4];
    data.push({
      id: i + 1,
      message: messages[i % messages.length],
      category: category,
      read: Math.random() > 0.3, // 70% read
      createdDate: new Date(2026, i % 6, ((i * 3) % 28) + 1, 10 + (i % 8), i % 60),
    });
  }
  return data.sort((a,b) => b.createdDate - a.createdDate); // Newest first
};

const allNotifications = generateNotifications();

const NotificationListingPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredRow, setHoveredRow] = useState(null);
  const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [fromMonth, setFromMonth] = useState('');
  const [toMonth, setToMonth] = useState('');

  const perPage = 10;

  const filteredNotifications = useMemo(() => {
    let result = allNotifications.filter(n => {
      if (searchQuery) {
        if (!n.message.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      }
      if (fromMonth) {
        if (n.createdDate.getMonth() < MONTHS.indexOf(fromMonth)) return false;
      }
      if (toMonth) {
        if (n.createdDate.getMonth() > MONTHS.indexOf(toMonth)) return false;
      }
      return true;
    });

    if (sortField === 'date') {
      result = [...result].sort((a, b) => sortDir === 'asc' ? a.createdDate - b.createdDate : b.createdDate - a.createdDate);
    } else if (sortField === 'status') {
      result = [...result].sort((a, b) => {
        const valA = a.read ? 1 : 0;
        const valB = b.read ? 1 : 0;
        return sortDir === 'asc' ? valA - valB : valB - valA;
      });
    }
    return result;
  }, [searchQuery, fromMonth, toMonth, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredNotifications.length / perPage));
  const paginatedNotifications = filteredNotifications.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleSort = (field) => {
    if (sortField === field) {
      if (sortDir === 'asc') setSortDir('desc');
      else { setSortField(null); setSortDir('asc'); }
    } else {
      setSortField(field); setSortDir('asc');
    }
    setCurrentPage(1);
  };

  const clearFilters = () => { setFromMonth(''); setToMonth(''); setSearchQuery(''); setCurrentPage(1); };
  const hasFilters = fromMonth || toMonth || searchQuery;

  const formatDate = (date) => {
    return `${MONTHS[date.getMonth()]} ${date.getDate().toString().padStart(2, '0')}, ${date.getFullYear()} at ${date.getHours().toString().padStart(2, '0')}:${date.getMinutes().toString().padStart(2, '0')}`;
  };

  const [stats, setStats] = useState([
    { label: 'Total Notifications', value: allNotifications.length, icon: '🔔' },
    { label: 'Unread', value: allNotifications.filter(n => !n.read).length, icon: '🔴' },
    { label: 'System Alerts', value: allNotifications.filter(n => n.category === 'System').length, icon: '⚠️' },
    { label: 'Account Updates', value: allNotifications.filter(n => n.category === 'Account').length, icon: '👤' },
  ]);

  const handleStatChange = (index, newLabel) => {
    const newStats = [...stats];
    const mockValues = { 
      'Total Notifications': allNotifications.length, 
      'Unread': allNotifications.filter(n => !n.read).length, 
      'System Alerts': allNotifications.filter(n => n.category === 'System').length, 
      'Account Updates': allNotifications.filter(n => n.category === 'Account').length 
    };
    const mockIcons = { 'Total Notifications': '🔔', 'Unread': '🔴', 'System Alerts': '⚠️', 'Account Updates': '👤' };
    newStats[index] = { label: newLabel, value: mockValues[newLabel] || 0, icon: mockIcons[newLabel] || '🔔' };
    setStats(newStats);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>
      
      {/* Page Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '16px 24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #3E63DD, #5E81F4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(62,99,221,0.25)'
          }}>
            <Bell size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1.2' }}>
              Notifications Center
            </h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px' }}>
              View and manage all your system alerts, account updates, and ticket notifications.
            </p>
          </div>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
          backgroundColor: 'white', color: 'var(--text-main)', borderRadius: '10px',
          fontWeight: '600', fontSize: 'var(--body-md)', border: '1px solid var(--border-medium)',
          transition: 'all 0.2s', cursor: 'pointer', boxShadow: 'var(--shadow-sm)'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'white'}
        >
          <Check size={16} /> Mark all as read
        </button>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexShrink: 0 }}>
        {stats.map((stat, idx) => (
          <StatCard 
            key={idx} label={stat.label} value={stat.value} icon={stat.icon} 
            onChangeLabel={(newLabel) => handleStatChange(idx, newLabel)} 
            activeStats={stats.map(s => s.label)}
          />
        ))}
      </div>

      {/* Main Content Island */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}>
        
        {/* Filter Bar */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Filter size={16} color="var(--text-muted)" />
            <MonthPicker label="From" value={fromMonth} onChange={(v) => { setFromMonth(v); setCurrentPage(1); }} />
            <MonthPicker label="To" value={toMonth} onChange={(v) => { setToMonth(v); setCurrentPage(1); }} />
            <button 
              onClick={clearFilters}
              style={{
                padding: '8px 16px', borderRadius: '8px', border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                fontSize: 'var(--body-sm)', fontWeight: '500', color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)',
                backgroundColor: hasFilters ? 'var(--primary-light)' : 'white', cursor: 'pointer', transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', gap: '6px'
              }}
            >
              {hasFilters && <X size={14} />} Clear All
            </button>
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 16px', borderRadius: '10px',
            border: searchQuery ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
            backgroundColor: searchQuery ? 'var(--primary-light)' : 'white', width: '320px', transition: 'all 0.2s'
          }}>
            <Search size={16} color={searchQuery ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
            <input 
              placeholder="Search notifications by message..."
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              style={{ border: 'none', outline: 'none', fontSize: 'var(--body-md)', color: 'var(--text-main)', width: '100%', backgroundColor: 'transparent' }}
            />
          </div>
        </div>

        {/* Table Header */}
        <div style={{
          display: 'grid', gridTemplateColumns: '1fr 3fr 1.5fr 1fr',
          padding: '16px 24px', borderBottom: '2px solid var(--border-light)', backgroundColor: '#fcfcfd'
        }}>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category</span>
          <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Message</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }} onClick={() => handleSort('date')}>
            <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date & Time</span>
            {sortField === 'date' ? (sortDir === 'asc' ? <ArrowUp size={14} color="var(--primary-blue)"/> : <ArrowDown size={14} color="var(--primary-blue)"/>) : <ArrowUpDown size={14} color="var(--text-lighter)"/>}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }} onClick={() => handleSort('status')}>
            <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</span>
            {sortField === 'status' ? (sortDir === 'asc' ? <ArrowUp size={14} color="var(--primary-blue)"/> : <ArrowDown size={14} color="var(--primary-blue)"/>) : <ArrowUpDown size={14} color="var(--text-lighter)"/>}
          </div>
        </div>

        {/* Table Body */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {paginatedNotifications.map((notif) => (
            <div 
              key={notif.id}
              onMouseEnter={() => setHoveredRow(notif.id)}
              onMouseLeave={() => setHoveredRow(null)}
              style={{
                display: 'grid', gridTemplateColumns: '1fr 3fr 1.5fr 1fr',
                padding: '20px 24px', borderBottom: '1px solid var(--border-light)',
                backgroundColor: hoveredRow === notif.id ? '#f8fafc' : (notif.read ? 'transparent' : '#f0fdf4'),
                transition: 'background-color 0.15s', cursor: 'default', position: 'relative'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '16px' }}>{CATEGORY_ICONS[notif.category]}</span>
                <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', fontWeight: '500' }}>{notif.category}</span>
              </div>
              <span style={{ fontSize: 'var(--body-md)', color: notif.read ? 'var(--text-main)' : 'var(--text-main)', fontWeight: notif.read ? '400' : '600', display: 'flex', alignItems: 'center', paddingRight: '12px' }}>
                {notif.message}
              </span>
              <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                {formatDate(notif.createdDate)}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {!notif.read && <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)' }} />}
                <span style={{ fontSize: 'var(--body-md)', color: notif.read ? 'var(--text-muted)' : 'var(--primary-blue)', fontWeight: notif.read ? '400' : '600' }}>
                  {notif.read ? 'Read' : 'Unread'}
                </span>
              </div>

              {/* Hover Actions */}
              {hoveredRow === notif.id && (
                <div style={{
                  position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)',
                  display: 'flex', gap: '8px', backgroundColor: hoveredRow === notif.id ? '#f8fafc' : 'transparent',
                  paddingLeft: '12px'
                }}>
                  {!notif.read && (
                    <button style={{
                      padding: '8px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                      backgroundColor: 'white', color: 'var(--text-main)', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)'
                    }} title="Mark as read">
                      <Check size={16} />
                    </button>
                  )}
                  <button style={{
                    padding: '8px', borderRadius: '8px', border: '1px solid #fecaca',
                    backgroundColor: '#fef2f2', color: '#ef4444', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)'
                  }} title="Delete notification">
                    <Trash2 size={16} />
                  </button>
                </div>
              )}
            </div>
          ))}
          {paginatedNotifications.length === 0 && (
            <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
              No notifications found matching your filters.
            </div>
          )}
        </div>

        {/* Pagination */}
        <div style={{
          padding: '16px 24px', borderTop: '1px solid var(--border-light)',
          display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '16px',
          backgroundColor: 'white'
        }}>
          <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)' }}>
            Page {currentPage} of {totalPages}
          </span>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              style={{
                width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--border-medium)', borderRadius: '10px',
                backgroundColor: currentPage === 1 ? '#f8fafc' : 'white',
                color: currentPage === 1 ? 'var(--text-lighter)' : 'var(--text-main)',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer', transition: 'all 0.2s'
              }}
            >
              <ChevronLeft size={16} />
            </button>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              style={{
                width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                border: '1px solid var(--border-medium)', borderRadius: '10px',
                backgroundColor: currentPage === totalPages ? '#f8fafc' : 'white',
                color: currentPage === totalPages ? 'var(--text-lighter)' : 'var(--text-main)',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', transition: 'all 0.2s'
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

/* -------- Sub Components -------- */

const MonthPicker = ({ label, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '10px',
          border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
          fontSize: 'var(--body-sm)', fontWeight: value ? '600' : '500',
          color: value ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: value ? 'var(--primary-light)' : 'white',
          cursor: 'pointer', transition: 'all 0.2s', minWidth: '100px', justifyContent: 'space-between'
        }}
      >
        {value || label} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '44px', left: 0, zIndex: 20, width: '160px',
          backgroundColor: 'white', border: '1px solid var(--border-medium)', borderRadius: '12px',
          boxShadow: 'var(--shadow-md)', padding: '6px', maxHeight: '240px', overflowY: 'auto'
        }}>
          {MONTHS.map(m => (
            <button
              key={m}
              onClick={() => { onChange(m); setIsOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
                fontWeight: m === value ? '600' : '400', color: m === value ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: m === value ? 'var(--primary-light)' : 'transparent', borderRadius: '8px',
                cursor: 'pointer', transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { if (m !== value) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
              onMouseOut={(e) => { if (m !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {m} 2026
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value, icon, onChangeLabel, activeStats = [] }) => {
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

  return (
    <div 
      ref={dropdownRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '16px 20px', boxShadow: 'var(--shadow-sm)',
        border: isHovered ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        position: 'relative', transition: 'all 0.2s', cursor: 'default'
      }}
    >
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        style={{
          position: 'absolute', top: '10px', right: '10px', width: '26px', height: '26px', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f9',
          border: '1px solid var(--border-light)', color: 'var(--text-lighter)', cursor: 'pointer',
          opacity: isHovered ? 1 : 0, transition: 'opacity 0.15s, background-color 0.15s', zIndex: 2
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
      >
        <Pencil size={11} />
      </button>

      {isDropdownOpen && (
        <div style={{
          position: 'absolute', top: '40px', right: '10px', width: '200px', backgroundColor: 'white',
          border: '1px solid var(--border-medium)', borderRadius: '10px', boxShadow: 'var(--shadow-md)',
          zIndex: 20, padding: '4px'
        }}>
          {STAT_OPTIONS.filter(opt => !activeStats.includes(opt)).map(opt => (
            <button
              key={opt}
              onClick={() => { onChangeLabel(opt); setIsDropdownOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
                fontWeight: opt === label ? '600' : '400', color: opt === label ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: opt === label ? 'var(--primary-light)' : 'transparent', borderRadius: '6px',
                cursor: 'pointer', transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { if (opt !== label) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
              onMouseOut={(e) => { if (opt !== label) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
        <span style={{ fontSize: '14px' }}>{icon}</span>
        <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', fontWeight: '400' }}>{label}</span>
      </div>
      <span style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--primary-blue)' }}>{value}</span>
    </div>
  );
};

export default NotificationListingPage;
