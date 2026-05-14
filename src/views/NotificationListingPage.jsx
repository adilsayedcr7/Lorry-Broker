import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ListingTableLayout, TopFilterBar, PaginationStrip, StandardTable, StandardThead, StandardTh, StandardTr, StandardTd } from '../components/StandardTableLayout';
import { Filter, Search, ChevronLeft, ChevronRight, ChevronDown, Bell, Check, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X, Pencil } from 'lucide-react';
import EditableStatCard from '../components/EditableStatCard';

const STAT_OPTIONS = ['Total Notifications', 'Unread', 'System Alerts', 'Account Updates'];

const CATEGORIES = ['System', 'Account', 'Ticket', 'KYC'];
const STATUSES = ['All', 'Read', 'Unread'];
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
    const [sortField, setSortField] = useState('date');
  const [sortDir, setSortDir] = useState('desc');
  const [fromMonth, setFromMonth] = useState('');
  const [toMonth, setToMonth] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateFilter, setDateFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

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
      if (categoryFilter !== 'All') {
        if (n.category !== categoryFilter) return false;
      }
      if (statusFilter !== 'All') {
        const isRead = n.read;
        if (statusFilter === 'Read' && !isRead) return false;
        if (statusFilter === 'Unread' && isRead) return false;
      }
      // Date filter logic (Today, Yesterday, etc.) - simple mock implementation for now
      if (dateFilter !== 'All' && dateFilter !== 'Custom Range') {
        const now = new Date();
        const diffDays = Math.floor((now - n.createdDate) / (1000 * 60 * 60 * 24));
        if (dateFilter === 'Today' && diffDays !== 0) return false;
        if (dateFilter === 'Yesterday' && diffDays !== 1) return false;
        if (dateFilter === 'Last 7 Days' && diffDays > 7) return false;
        if (dateFilter === 'Last 30 Days' && diffDays > 30) return false;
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

  const clearFilters = () => { 
    setFromMonth(''); 
    setToMonth(''); 
    setSearchQuery(''); 
    setCategoryFilter('All');
    setDateFilter('All');
    setStatusFilter('All');
    setCurrentPage(1); 
  };
  const hasFilters = fromMonth || toMonth || searchQuery || categoryFilter !== 'All' || dateFilter !== 'All' || statusFilter !== 'All';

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
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      
      {/* Page Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '16px 24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '10px',
            background: 'var(--primary-blue)',
            backgroundImage: 'linear-gradient(135deg, var(--primary-blue), var(--primary-hover))',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 4px 12px rgba(62,99,221,0.25)'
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
          backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', borderRadius: '10px',
          fontWeight: '600', fontSize: 'var(--body-md)', border: '1px solid var(--border-medium)',
          transition: 'all 0.2s', cursor: 'pointer', boxShadow: 'var(--shadow-sm)'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}
        >
          <Check size={16} /> Mark all as read
        </button>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexShrink: 0 }}>
        {stats.map((stat, idx) => (
          <EditableStatCard 
            key={idx} 
            label={stat.label} 
            value={stat.value} 
            icon={stat.icon} 
            options={STAT_OPTIONS}
            onChangeLabel={(newLabel) => handleStatChange(idx, newLabel)} 
            activeStats={stats.map(s => s.label)}
          />
        ))}
      </div>

      {/* Main Content Island */}
        <ListingTableLayout
          filters={
            <TopFilterBar 
            resultCount={filteredNotifications.length}
            searchQuery={searchQuery}
            onSearchChange={(q) => { setSearchQuery(q); setCurrentPage(1); }}
            searchPlaceholder="Search notifications by message..."
          >
            <FilterDropdown label="Category" options={['All', ...CATEGORIES]} value={categoryFilter} onChange={(v) => { setCategoryFilter(v); setCurrentPage(1); }} />
            <FilterDropdown label="Date Range" options={['All', 'Today', 'Yesterday', 'Last 7 Days', 'Last 30 Days', 'Custom Range']} value={dateFilter} onChange={(v) => { setDateFilter(v); setCurrentPage(1); }} />
            <FilterDropdown label="Status" options={STATUSES} value={statusFilter} onChange={(v) => { setStatusFilter(v); setCurrentPage(1); }} />

            <button 
              onClick={clearFilters}
              style={{
                padding: '6px 14px', borderRadius: '8px', border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                fontSize: '13px', fontWeight: '500', color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)',
                backgroundColor: hasFilters ? 'var(--primary-light)' : 'transparent', cursor: 'pointer', transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', gap: '4px'
              }}
            >
              {hasFilters && <X size={12} />} Clear All
            </button>
          </TopFilterBar>
          }
          pagination={
          <PaginationStrip
            currentPage={currentPage}
            totalResults={filteredNotifications.length}
            resultsPerPage={perPage}
            onPageChange={setCurrentPage}
          />
          }
        >
          <StandardTable>
            <StandardThead>
              <tr>
                <StandardTh>
                  <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category</span>
                </StandardTh>
                <StandardTh>
                  <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Message</span>
                </StandardTh>
                <StandardTh>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }} onClick={() => handleSort('date')}>
                    <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date & Time</span>
                    {sortField === 'date' ? (sortDir === 'asc' ? <ArrowUp size={14} color="var(--primary-blue)"/> : <ArrowDown size={14} color="var(--primary-blue)"/>) : <ArrowUpDown size={14} color="var(--text-lighter)"/>}
                  </div>
                </StandardTh>
                <StandardTh>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }} onClick={() => handleSort('status')}>
                    <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</span>
                    {sortField === 'status' ? (sortDir === 'asc' ? <ArrowUp size={14} color="var(--primary-blue)"/> : <ArrowDown size={14} color="var(--primary-blue)"/>) : <ArrowUpDown size={14} color="var(--text-lighter)"/>}
                  </div>
                </StandardTh>
              </tr>
            </StandardThead>
            <tbody>
              {paginatedNotifications.map((notif) => (
                <StandardTr 
                  key={notif.id}
                  
                  
                  style={{
                    backgroundColor: notif.read ? 'var(--card-bg)' : 'var(--primary-light)',
                    position: 'relative'
                  }}
                >
                  <StandardTd style={{ verticalAlign: 'middle', padding: '20px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '16px' }}>{CATEGORY_ICONS[notif.category]}</span>
                      <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', fontWeight: '500' }}>{notif.category}</span>
                    </div>
                  </StandardTd>
                  <StandardTd style={{ verticalAlign: 'middle', padding: '20px 24px' }}>
                    <span style={{ fontSize: 'var(--body-md)', color: notif.read ? 'var(--text-main)' : 'var(--text-main)', fontWeight: notif.read ? '400' : '600', display: 'flex', alignItems: 'center', paddingRight: '12px' }}>
                      {notif.message}
                    </span>
                  </StandardTd>
                  <StandardTd style={{ verticalAlign: 'middle', padding: '20px 24px' }}>
                    <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center' }}>
                      {formatDate(notif.createdDate)}
                    </span>
                  </StandardTd>
                  <StandardTd style={{ verticalAlign: 'middle', padding: '20px 24px' }}>
                    <span style={{
                      padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', display: 'inline-flex', alignItems: 'center',
                      backgroundColor: notif.read ? 'var(--bg-color)' : 'var(--semantic-success-bg)',
                      color: notif.read ? 'var(--text-muted)' : 'var(--semantic-success-text)'
                    }}>
                      {notif.read ? 'Read' : 'New'}
                    </span>
                  </StandardTd>
                </StandardTr>
              ))}

              {paginatedNotifications.length === 0 && (
                <tr>
                  <td colSpan={4} style={{ padding: '60px 24px', textAlign: 'center' }}>
                    <p style={{ fontSize: 'var(--heading-md)', color: 'var(--text-lighter)', fontWeight: '500', marginBottom: '8px' }}>No notifications found</p>
                    <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)' }}>Try adjusting your filters or search query</p>
                  </td>
                </tr>
              )}
            </tbody>
          </StandardTable>
        </ListingTableLayout>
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
          color: value ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)',
          cursor: 'pointer', transition: 'all 0.2s', minWidth: '100px', justifyContent: 'space-between'
        }}
      >
        {value || label} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '44px', left: 0, zIndex: 20, width: '160px',
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px',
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
              onMouseOver={(e) => { if (m !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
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

const FilterDropdown = ({ label, options, value, onChange }) => {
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
          border: value && value !== 'All' ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
          fontSize: 'var(--body-sm)', fontWeight: value && value !== 'All' ? '600' : '500',
          color: value && value !== 'All' ? 'var(--primary-blue)' : 'var(--text-muted)', 
          backgroundColor: value && value !== 'All' ? 'var(--primary-light)' : 'var(--card-bg)',
          cursor: 'pointer', transition: 'all 0.2s', minWidth: '100px', justifyContent: 'space-between'
        }}
      >
        {value || label} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '44px', left: 0, zIndex: 20, width: '180px',
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px',
          boxShadow: 'var(--shadow-md)', padding: '6px'
        }}>
          {options.map(opt => (
            <button
              key={opt}
              onClick={() => { onChange(opt); setIsOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
                fontWeight: opt === value ? '600' : '400', color: opt === value ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: opt === value ? 'var(--primary-light)' : 'transparent', borderRadius: '8px',
                cursor: 'pointer', transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { if (opt !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
              onMouseOut={(e) => { if (opt !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default NotificationListingPage;
