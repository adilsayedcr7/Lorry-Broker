import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Plus, Filter, Search, ChevronLeft, ChevronRight, ChevronDown, Pencil, Edit3, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X } from 'lucide-react';

const TICKET_TYPES = [
  { prefix: 'CON', type: 'Company Onboarding', label: 'Offline Doc' },
  { prefix: 'TON', type: 'Transporter Onboarding', label: 'KYC Approval' },
  { prefix: 'DON', type: 'Driver Onboarding', label: 'KYC Approval' },
  { prefix: 'DIS', type: 'Dispute', label: 'Dispute' },
  { prefix: 'REF', type: 'Refund', label: 'Refund' },
  { prefix: 'INC', type: 'Support', label: 'Ticket' },
  { prefix: 'REL', type: 'Fund Release', label: 'Fund Release' },
];

const STATUSES = ['Approved', 'Pending', 'Hold', 'Rejected'];
const STATUS_COLORS = {
  Approved: { dot: '#10b981', bg: '#ecfdf5', text: '#059669' },
  Pending: { dot: '#6366f1', bg: '#eef2ff', text: '#4f46e5' },
  Hold: { dot: '#f59e0b', bg: '#fffbeb', text: '#d97706' },
  Rejected: { dot: '#ef4444', bg: '#fef2f2', text: '#dc2626' },
};

const STAT_OPTIONS = ['Total Tickets', 'Open Tickets', 'Closed Tickets', 'Pending Tickets', 'On Hold', 'Rejected Tickets', 'Approved Tickets'];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Generate realistic mock ticket data
const generateTickets = () => {
  const names = ['Dinesh Kumar', 'Ramesh Patel', 'Suresh Gupta', 'Priya Sharma', 'Anil Verma', 'Kavita Singh', 'Rajesh Nair', 'Meena Das', 'Vikram Rao', 'Sunita Devi', 'Mohan Lal', 'Geeta Kumari', 'Prakash Jha', 'Neha Mishra', 'Sanjay Thakur', 'Deepika Yadav'];
  const roles = ['Company', 'Transporter', 'Driver'];
  const tickets = [];
  for (let i = 0; i < 84; i++) {
    const ticketType = TICKET_TYPES[i % TICKET_TYPES.length];
    const id = `${ticketType.prefix}${String(100001 + i).padStart(7, '0')}`;
    const day = ((i * 3 + 7) % 28) + 1;
    const monthIdx = (i % 6); // Jan through Jun
    const dateObj = new Date(2026, monthIdx, day);
    const hours = 9 + (i % 12);
    const mins = (i * 7) % 60;
    const ampm = hours >= 12 ? 'pm' : 'am';
    const h12 = hours > 12 ? hours - 12 : hours;
    tickets.push({
      id,
      callerName: names[i % names.length],
      type: ticketType.label,
      typeKey: ticketType.type,
      createdOn: `${h12}:${String(mins).padStart(2, '0')} ${ampm} | ${day}${daySuffix(day)} ${MONTHS[monthIdx]} 2026`,
      createdDate: dateObj,
      createdMonth: MONTHS[monthIdx],
      status: STATUSES[i % STATUSES.length],
      role: roles[i % roles.length]
    });
  }
  return tickets;
};

const daySuffix = (d) => {
  if (d > 3 && d < 21) return 'th';
  switch (d % 10) { case 1: return 'st'; case 2: return 'nd'; case 3: return 'rd'; default: return 'th'; }
};

const allTickets = generateTickets();

const TicketListingPage = ({ onOpenTicket }) => {
  const [activeTab, setActiveTab] = useState('Company');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredRow, setHoveredRow] = useState(null);
  const [sortField, setSortField] = useState(null); // 'id' | 'status'
  const [sortDir, setSortDir] = useState('asc');
  const [fromMonth, setFromMonth] = useState('');
  const [toMonth, setToMonth] = useState('');
  const [stats, setStats] = useState([
    { label: 'Total Tickets', value: 84, icon: '📋' },
    { label: 'Open Tickets', value: 12, icon: '📂' },
    { label: 'Closed Tickets', value: 52, icon: '✅' },
    { label: 'On Hold', value: 5, icon: '⏸️' },
  ]);

  const tabs = ['Company', 'Transporter', 'Driver'];
  const perPage = 10;

  // Filtering logic
  const filteredTickets = useMemo(() => {
    let result = allTickets.filter(t => {
      if (t.role !== activeTab) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!t.id.toLowerCase().includes(q) && !t.callerName.toLowerCase().includes(q) && !t.type.toLowerCase().includes(q)) return false;
      }
      if (fromMonth) {
        const fromIdx = MONTHS.indexOf(fromMonth);
        if (t.createdDate.getMonth() < fromIdx) return false;
      }
      if (toMonth) {
        const toIdx = MONTHS.indexOf(toMonth);
        if (t.createdDate.getMonth() > toIdx) return false;
      }
      return true;
    });

    // Sorting logic
    if (sortField === 'id') {
      result.sort((a, b) => sortDir === 'asc' ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id));
    } else if (sortField === 'status') {
      const order = { Approved: 0, Pending: 1, Hold: 2, Rejected: 3 };
      result.sort((a, b) => sortDir === 'asc' ? order[a.status] - order[b.status] : order[b.status] - order[a.status]);
    }
    return result;
  }, [activeTab, searchQuery, fromMonth, toMonth, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredTickets.length / perPage));
  const paginatedTickets = filteredTickets.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleSort = (field) => {
    if (sortField === field) {
      if (sortDir === 'asc') {
        setSortDir('desc');
      } else {
        // Third click: reset to no sort
        setSortField(null);
        setSortDir('asc');
      }
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFromMonth('');
    setToMonth('');
    setSearchQuery('');
    setCurrentPage(1);
  };

  const hasFilters = fromMonth || toMonth || searchQuery;

  const handleStatChange = (index, newLabel) => {
    const newStats = [...stats];
    const mockValues = { 'Total Tickets': 84, 'Open Tickets': 12, 'Closed Tickets': 52, 'Pending Tickets': 20, 'On Hold': 5, 'Rejected Tickets': 8, 'Approved Tickets': 44 };
    const mockIcons = { 'Total Tickets': '📋', 'Open Tickets': '📂', 'Closed Tickets': '✅', 'Pending Tickets': '⏳', 'On Hold': '⏸️', 'Rejected Tickets': '❌', 'Approved Tickets': '✔️' };
    newStats[index] = { label: newLabel, value: mockValues[newLabel] || 0, icon: mockIcons[newLabel] || '📋' };
    setStats(newStats);
  };

  // Tab counts
  const tabCounts = useMemo(() => ({
    Company: allTickets.filter(t => t.role === 'Company').length,
    Transporter: allTickets.filter(t => t.role === 'Transporter').length,
    Driver: allTickets.filter(t => t.role === 'Driver').length,
  }), []);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>
      
      {/* Page Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--card-radius)',
        padding: '16px 24px',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1.2' }}>
            Ticket Management
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px' }}>
            Manage and resolve all incoming requests
          </p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '10px 20px',
          backgroundColor: 'var(--primary-blue)',
          color: 'white',
          borderRadius: '10px',
          fontWeight: '600',
          fontSize: 'var(--body-md)',
          boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
          transition: 'all 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}
        >
          Add new Ticket <Plus size={16} />
        </button>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexShrink: 0 }}>
        {stats.map((stat, idx) => (
          <StatCard 
            key={idx} 
            label={stat.label} 
            value={stat.value}
            icon={stat.icon}
            onChangeLabel={(newLabel) => handleStatChange(idx, newLabel)}
          />
        ))}
      </div>

      {/* Main Table Island */}
      <div style={{
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        minHeight: 0,
        overflow: 'hidden'
      }}>
        {/* Tabs */}
        <div style={{
          display: 'flex',
          borderBottom: '1px solid var(--border-medium)',
          padding: '0 24px',
          flexShrink: 0
        }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setCurrentPage(1); }}
              style={{
                padding: '14px 20px',
                fontSize: 'var(--body-md)',
                fontWeight: activeTab === tab ? '600' : '400',
                color: activeTab === tab ? 'var(--text-main)' : 'var(--text-muted)',
                borderBottom: activeTab === tab ? '2px solid var(--primary-blue)' : '2px solid transparent',
                transition: 'all 0.2s',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}
              onMouseOver={(e) => { if (activeTab !== tab) e.currentTarget.style.color = 'var(--text-main)'; }}
              onMouseOut={(e) => { if (activeTab !== tab) e.currentTarget.style.color = 'var(--text-muted)'; }}
            >
              {tab}
              <span style={{
                fontSize: '11px',
                fontWeight: '600',
                backgroundColor: activeTab === tab ? 'var(--primary-light)' : '#f1f5f9',
                color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-lighter)',
                padding: '2px 8px',
                borderRadius: '10px',
                transition: 'all 0.2s'
              }}>
                {tabCounts[tab]}
              </span>
            </button>
          ))}
        </div>

        {/* Filters */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 24px',
          borderBottom: '1px solid var(--border-light)',
          flexShrink: 0,
          backgroundColor: '#fafbfc'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Filter size={15} color="var(--text-lighter)" />
            <MonthPicker label="From" value={fromMonth} onChange={(v) => { setFromMonth(v); setCurrentPage(1); }} />
            <MonthPicker label="To" value={toMonth} onChange={(v) => { setToMonth(v); setCurrentPage(1); }} />
            <button 
              onClick={clearFilters}
              style={{
                padding: '6px 14px',
                borderRadius: '6px',
                border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                fontSize: 'var(--body-sm)',
                fontWeight: '500',
                color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)',
                backgroundColor: hasFilters ? 'var(--primary-light)' : 'white',
                cursor: 'pointer',
                transition: 'all 0.2s',
                display: 'flex',
                alignItems: 'center',
                gap: '4px'
              }}
            >
              {hasFilters && <X size={12} />}
              Clear All
            </button>
            {filteredTickets.length !== allTickets.filter(t => t.role === activeTab).length && (
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', fontStyle: 'italic' }}>
                {filteredTickets.length} result{filteredTickets.length !== 1 ? 's' : ''}
              </span>
            )}
          </div>

          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '6px 14px',
            borderRadius: '8px',
            border: searchQuery ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
            backgroundColor: searchQuery ? 'var(--primary-light)' : 'white',
            transition: 'all 0.2s'
          }}>
            <Search size={14} color={searchQuery ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
            <input 
              placeholder="Search by ID, name, or type…"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
              style={{
                border: 'none', outline: 'none',
                fontSize: 'var(--body-sm)',
                color: 'var(--text-main)',
                width: '180px',
                backgroundColor: 'transparent'
              }}
            />
            {searchQuery && (
              <button onClick={() => { setSearchQuery(''); setCurrentPage(1); }} style={{ display: 'flex', padding: '2px', color: 'var(--text-lighter)', cursor: 'pointer' }}>
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        {/* Table Header */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '16% 18% 15% 26% 15% 10%',
          padding: '10px 24px',
          borderBottom: '2px solid var(--border-medium)',
          flexShrink: 0
        }}>
          <SortableHeader label="Ticket ID" field="id" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
          <TableHeaderCell label="Caller Name" />
          <TableHeaderCell label="Type" />
          <TableHeaderCell label="Created on" />
          <SortableHeader label="Status" field="status" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
          <span />
        </div>

        {/* Table Body */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          {paginatedTickets.length === 0 ? (
            <div style={{ padding: '60px 24px', textAlign: 'center' }}>
              <p style={{ fontSize: 'var(--heading-md)', color: 'var(--text-lighter)', fontWeight: '500', marginBottom: '8px' }}>
                No tickets found
              </p>
              <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)' }}>
                Try adjusting your filters or search query
              </p>
            </div>
          ) : (
            paginatedTickets.map((ticket, idx) => (
              <div 
                key={ticket.id + idx}
                onClick={() => onOpenTicket && onOpenTicket(ticket)}
                onMouseEnter={() => setHoveredRow(idx)}
                onMouseLeave={() => setHoveredRow(null)}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '16% 18% 15% 26% 15% 10%',
                  padding: '16px 24px',
                  borderBottom: '1px solid var(--border-light)',
                  alignItems: 'center',
                  cursor: 'pointer',
                  backgroundColor: hoveredRow === idx ? '#f8fafc' : 'white',
                  transition: 'background-color 0.1s'
                }}
              >
                <span style={{ fontSize: 'var(--body-md)', color: 'var(--primary-blue)', fontWeight: '500', fontFamily: '"Space Mono", monospace' }}>
                  #{ticket.id}
                </span>
                <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '400' }}>
                  {ticket.callerName}
                </span>
                <span style={{ 
                  fontSize: 'var(--body-sm)', 
                  color: 'var(--text-muted)', 
                  fontWeight: '500',
                  backgroundColor: '#f1f5f9',
                  padding: '3px 10px',
                  borderRadius: '6px',
                  display: 'inline-block',
                  width: 'fit-content'
                }}>
                  {ticket.type}
                </span>
                <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', fontWeight: '400' }}>
                  {ticket.createdOn}
                </span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ 
                    width: '7px', height: '7px', borderRadius: '50%', 
                    backgroundColor: STATUS_COLORS[ticket.status]?.dot || '#94a3b8',
                    flexShrink: 0
                  }} />
                  <span style={{ 
                    fontSize: 'var(--body-md)', 
                    color: STATUS_COLORS[ticket.status]?.text || 'var(--text-muted)', 
                    fontWeight: '500' 
                  }}>
                    {ticket.status}
                  </span>
                </div>
                <div style={{ 
                  display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end', 
                  opacity: hoveredRow === idx ? 1 : 0, 
                  transition: 'opacity 0.1s' 
                }}>
                  <ActionIconBtn 
                    icon={<Edit3 size={13} />} 
                    hoverBg="var(--primary-light)" 
                    hoverColor="var(--primary-blue)"
                    onClick={(e) => { e.stopPropagation(); }}
                  />
                  <ActionIconBtn 
                    icon={<Trash2 size={13} />}
                    hoverBg="var(--accent-red-bg)" 
                    hoverColor="var(--accent-red-text)"
                    onClick={(e) => { e.stopPropagation(); }}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '10px 24px',
          borderTop: '1px solid var(--border-medium)',
          flexShrink: 0,
          backgroundColor: '#fafbfc'
        }}>
          <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)' }}>
            Showing {Math.min((currentPage - 1) * perPage + 1, filteredTickets.length)}–{Math.min(currentPage * perPage, filteredTickets.length)} of {filteredTickets.length} tickets
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <PaginationBtn 
              disabled={currentPage === 1} 
              onClick={() => setCurrentPage(p => p - 1)}
            >
              <ChevronLeft size={15} />
            </PaginationBtn>
            {getPageNumbers(currentPage, totalPages).map((p, i) => (
              p === '...' ? (
                <span key={`dots-${i}`} style={{ padding: '0 4px', color: 'var(--text-lighter)', fontSize: 'var(--body-sm)' }}>…</span>
              ) : (
                <PaginationBtn 
                  key={p}
                  active={currentPage === p}
                  onClick={() => setCurrentPage(p)}
                >
                  {p}
                </PaginationBtn>
              )
            ))}
            <PaginationBtn 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
            >
              <ChevronRight size={15} />
            </PaginationBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------- Sub Components -------- */

const StatCard = ({ label, value, icon, onChangeLabel }) => {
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
        flex: 1,
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--card-radius)',
        padding: '16px 20px',
        boxShadow: 'var(--shadow-sm)',
        border: isHovered ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        position: 'relative',
        transition: 'all 0.2s',
        cursor: 'default'
      }}
    >
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        style={{
          position: 'absolute',
          top: '10px', right: '10px',
          width: '26px', height: '26px', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backgroundColor: '#f1f5f9',
          border: '1px solid var(--border-light)',
          color: 'var(--text-lighter)',
          cursor: 'pointer',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.15s, background-color 0.15s',
          zIndex: 2
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
      >
        <Pencil size={11} />
      </button>

      {isDropdownOpen && (
        <div style={{
          position: 'absolute',
          top: '40px', right: '10px',
          width: '180px',
          backgroundColor: 'white',
          border: '1px solid var(--border-medium)',
          borderRadius: '10px',
          boxShadow: 'var(--shadow-md)',
          zIndex: 20,
          padding: '4px',
        }}>
          {STAT_OPTIONS.map(opt => (
            <button
              key={opt}
              onClick={() => { onChangeLabel(opt); setIsDropdownOpen(false); }}
              style={{
                width: '100%', textAlign: 'left',
                padding: '8px 12px',
                fontSize: 'var(--body-sm)',
                fontWeight: opt === label ? '600' : '400',
                color: opt === label ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: opt === label ? 'var(--primary-light)' : 'transparent',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'background-color 0.1s'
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
        <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', fontWeight: '400' }}>
          {label}
        </span>
      </div>
      <span style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--primary-blue)' }}>
        {value}
      </span>
    </div>
  );
};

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
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '6px 12px',
          borderRadius: '6px',
          border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
          fontSize: 'var(--body-sm)',
          fontWeight: value ? '500' : '400',
          color: value ? 'var(--primary-blue)' : 'var(--text-muted)',
          backgroundColor: value ? 'var(--primary-light)' : 'white',
          cursor: 'pointer',
          transition: 'all 0.2s',
          minWidth: '90px'
        }}
      >
        {value || label} <ChevronDown size={13} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '36px', left: 0, zIndex: 20,
          width: '140px',
          backgroundColor: 'white',
          border: '1px solid var(--border-medium)',
          borderRadius: '10px',
          boxShadow: 'var(--shadow-md)',
          padding: '4px',
          maxHeight: '200px',
          overflowY: 'auto'
        }}>
          {MONTHS.map(m => (
            <button
              key={m}
              onClick={() => { onChange(m); setIsOpen(false); }}
              style={{
                width: '100%', textAlign: 'left',
                padding: '7px 12px',
                fontSize: 'var(--body-sm)',
                fontWeight: m === value ? '600' : '400',
                color: m === value ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: m === value ? 'var(--primary-light)' : 'transparent',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'background-color 0.1s'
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

const SortableHeader = ({ label, field, sortField, sortDir, onSort }) => (
  <button 
    onClick={() => onSort(field)}
    style={{ 
      display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer',
      fontSize: 'var(--body-sm)', fontWeight: '600', color: sortField === field ? 'var(--primary-blue)' : 'var(--text-muted)',
      textTransform: 'uppercase', letterSpacing: '0.3px',
      transition: 'color 0.2s'
    }}
    onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-main)'}
    onMouseOut={(e) => e.currentTarget.style.color = sortField === field ? 'var(--primary-blue)' : 'var(--text-muted)'}
  >
    {label}
    {sortField === field ? (
      sortDir === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />
    ) : (
      <ArrowUpDown size={12} style={{ opacity: 0.4 }} />
    )}
  </button>
);

const TableHeaderCell = ({ label }) => (
  <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>
    {label}
  </span>
);

const ActionIconBtn = ({ icon, hoverBg, hoverColor, onClick }) => (
  <button 
    style={{
      padding: '5px', borderRadius: '6px', backgroundColor: '#f1f5f9',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      color: 'var(--text-lighter)', transition: 'all 0.15s', cursor: 'pointer'
    }}
    onMouseOver={(e) => { e.currentTarget.style.backgroundColor = hoverBg; e.currentTarget.style.color = hoverColor; }}
    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
    onClick={onClick}
  >
    {icon}
  </button>
);

const PaginationBtn = ({ children, active, disabled, onClick }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    style={{
      minWidth: '30px', height: '30px', 
      borderRadius: active ? '50%' : '8px',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      backgroundColor: active ? 'var(--primary-blue)' : 'transparent',
      color: active ? 'white' : disabled ? 'var(--disabled-text)' : 'var(--text-main)',
      fontSize: 'var(--body-sm)',
      fontWeight: active ? '600' : '500',
      cursor: disabled ? 'not-allowed' : 'pointer',
      border: active ? 'none' : disabled ? 'none' : '1px solid var(--border-light)',
      transition: 'all 0.15s'
    }}
    onMouseOver={(e) => { if (!active && !disabled) e.currentTarget.style.backgroundColor = '#f1f5f9'; }}
    onMouseOut={(e) => { if (!active && !disabled) e.currentTarget.style.backgroundColor = 'transparent'; }}
  >
    {children}
  </button>
);

// Smart pagination: show 1 ... 4 5 6 ... 10
const getPageNumbers = (current, total) => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [];
  pages.push(1);
  if (current > 3) pages.push('...');
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) {
    pages.push(i);
  }
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
};

export default TicketListingPage;
