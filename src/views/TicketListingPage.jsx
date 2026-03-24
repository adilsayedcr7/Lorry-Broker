import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Plus, Filter, Search, ChevronLeft, ChevronRight, ChevronDown, Pencil, Edit3, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X, PieChart as PieChartIcon, BarChart2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import AddTicketModal from '../components/AddTicketModal';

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
const ROLE_GROUPS = ['Operations', 'Support', 'Finance', 'Compliance', 'Admin'];

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Generate realistic mock ticket data
const generateTickets = () => {
  const names = ['Dinesh Kumar', 'Ramesh Patel', 'Suresh Gupta', 'Priya Sharma', 'Anil Verma', 'Kavita Singh', 'Rajesh Nair', 'Meena Das', 'Vikram Rao', 'Sunita Devi', 'Mohan Lal', 'Geeta Kumari', 'Prakash Jha', 'Neha Mishra', 'Sanjay Thakur', 'Deepika Yadav'];
  const roles = ['Company', 'Transporter', 'Driver'];
  const groups = ['Operations', 'Support', 'Finance', 'Compliance', 'Admin'];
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
      role: roles[i % roles.length],
      assignedGroup: groups[i % groups.length]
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
  const [ticketsList, setTicketsList] = useState(allTickets);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [groupFilter, setGroupFilter] = useState('');
  const [hoveredRow, setHoveredRow] = useState(null);
  const [sortField, setSortField] = useState(null); // 'id' | 'status'
  const [sortDir, setSortDir] = useState('asc');
  const [fromMonth, setFromMonth] = useState('');
  const [toMonth, setToMonth] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [stats, setStats] = useState([
    { label: 'Total Tickets', value: 84, icon: '📋' },
    { label: 'Open Tickets', value: 12, icon: '📂' },
    { label: 'Closed Tickets', value: 52, icon: '✅' },
    { label: 'On Hold', value: 5, icon: '⏸️' },
  ]);

  const tabs = ['All', 'Company', 'Transporter', 'Driver'];
  const perPage = 10;

  // Filtering logic
  const filteredTickets = useMemo(() => {
    let result = ticketsList.filter(t => {
      if (activeTab !== 'All' && t.role !== activeTab) return false;
      if (typeFilter && t.type !== typeFilter) return false;
      if (statusFilter && t.status !== statusFilter) return false;
      if (groupFilter && t.assignedGroup !== groupFilter) return false;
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
  }, [ticketsList, activeTab, searchQuery, fromMonth, toMonth, sortField, sortDir, typeFilter, statusFilter, groupFilter]);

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
    setTypeFilter('');
    setStatusFilter('');
    setGroupFilter('');
    setSearchQuery('');
    setCurrentPage(1);
  };

  const hasFilters = fromMonth || toMonth || typeFilter || statusFilter || groupFilter || searchQuery;

  const handleStatChange = (index, newLabel) => {
    const newStats = [...stats];
    const mockValues = { 'Total Tickets': 84, 'Open Tickets': 12, 'Closed Tickets': 52, 'Pending Tickets': 20, 'On Hold': 5, 'Rejected Tickets': 8, 'Approved Tickets': 44 };
    
    if (newLabel.startsWith('Assigned to ')) {
      const groupName = newLabel.replace('Assigned to ', '');
      mockValues[newLabel] = ticketsList.filter(t => t.assignedGroup === groupName).length;
    }
    
    const mockIcons = { 'Total Tickets': '📋', 'Open Tickets': '📂', 'Closed Tickets': '✅', 'Pending Tickets': '⏳', 'On Hold': '⏸️', 'Rejected Tickets': '❌', 'Approved Tickets': '✔️' };
    
    let icon = mockIcons[newLabel] || '📋';
    if (newLabel.startsWith('Assigned to ')) icon = '👥';

    newStats[index] = { label: newLabel, value: mockValues[newLabel] || 0, icon };
    setStats(newStats);
  };

  // Tab counts
  const tabCounts = useMemo(() => ({
    All: ticketsList.length,
    Company: ticketsList.filter(t => t.role === 'Company').length,
    Transporter: ticketsList.filter(t => t.role === 'Transporter').length,
    Driver: ticketsList.filter(t => t.role === 'Driver').length,
  }), [ticketsList]);

  const handleAddTicket = (newTicket) => {
    // Determine month string for filtering
    const monthStrs = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const now = new Date();
    
    // Convert to internal shape
    const ticketToAdd = {
      ...newTicket,
      createdDate: now,
      createdMonth: monthStrs[now.getMonth()],
      createdOn: `${now.getHours() > 12 ? now.getHours() - 12 : now.getHours()}:${String(now.getMinutes()).padStart(2, '0')} ${now.getHours() >= 12 ? 'pm' : 'am'} | ${now.getDate()}${daySuffix(now.getDate())} ${monthStrs[now.getMonth()]} ${now.getFullYear()}`,
      role: 'Company' // default mapping for manual tickets
    };
    
    setTicketsList([ticketToAdd, ...ticketsList]);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      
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
        {/* Tabs moved to Top Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div style={{
            display: 'flex',
            backgroundColor: '#f1f5f9',
            padding: '4px',
            borderRadius: '12px',
            border: '1px solid var(--border-medium)'
          }}>
            {tabs.map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setCurrentPage(1); }}
                style={{
                  padding: '8px 16px',
                  fontSize: 'var(--body-md)',
                  fontWeight: activeTab === tab ? '600' : '500',
                  color: activeTab === tab ? 'var(--text-main)' : 'var(--text-muted)',
                  backgroundColor: activeTab === tab ? 'white' : 'transparent',
                  borderRadius: '8px',
                  boxShadow: activeTab === tab ? 'var(--shadow-sm)' : 'none',
                  border: 'none',
                  transition: 'all 0.2s',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
              >
                {tab}
                <span style={{
                  fontSize: '11px',
                  fontWeight: '600',
                  backgroundColor: activeTab === tab ? 'var(--primary-light)' : '#e2e8f0',
                  color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)',
                  padding: '2px 6px',
                  borderRadius: '10px',
                }}>
                  {tabCounts[tab]}
                </span>
              </button>
            ))}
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
          onClick={() => setIsAddModalOpen(true)}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}
          >
            Add Ticket <Plus size={16} />
          </button>
        </div>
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
            activeStats={stats.map(s => s.label)}
          />
        ))}
      </div>

      {/* Analytics Charts */}
      <TicketCharts 
        activeTab={activeTab} 
        tickets={allTickets} 
        onFilterStatus={(s) => { setStatusFilter(s); setCurrentPage(1); }} 
        onFilterType={(t) => { setTypeFilter(t); setCurrentPage(1); }} 
      />

      {/* Main Table Island */}
      <div style={{
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Tabs block removed from here */}

        {/* Filters */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '16px 24px',
          borderBottom: '1px solid var(--border-light)',
          flexShrink: 0,
          backgroundColor: '#fafbfc'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Filter size={15} color="var(--text-lighter)" />
            <MonthPicker label="From" value={fromMonth} onChange={(v) => { setFromMonth(v); setCurrentPage(1); }} />
            <MonthPicker label="To" value={toMonth} onChange={(v) => { setToMonth(v); setCurrentPage(1); }} />
            
            <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-medium)', margin: '0 4px' }} />
            
            <FilterDropdown label="Ticket Type" options={Array.from(new Set(allTickets.map(t => t.type)))} value={typeFilter} onChange={(v) => { setTypeFilter(v); setCurrentPage(1); }} />
            <FilterDropdown label="Assigned Group" options={['Operations', 'Support', 'Finance', 'Compliance', 'Admin']} value={groupFilter} onChange={(v) => { setGroupFilter(v); setCurrentPage(1); }} />
            <FilterDropdown label="Status" options={STATUSES} value={statusFilter} onChange={(v) => { setStatusFilter(v); setCurrentPage(1); }} />

            <button 
              onClick={clearFilters}
              style={{
                padding: '8px 14px',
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
          gridTemplateColumns: '12% 16% 12% 12% 23% 15% 10%',
          padding: '10px 24px',
          borderBottom: '2px solid var(--border-medium)',
          flexShrink: 0
        }}>
          <SortableHeader label="Ticket ID" field="id" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
          <TableHeaderCell label="Caller Name" />
          <TableHeaderCell label="Type" />
          <TableHeaderCell label="Group" />
          <TableHeaderCell label="Created on" />
          <SortableHeader label="Status" field="status" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
          <span />
        </div>

        {/* Table Body */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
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
                  gridTemplateColumns: '12% 16% 12% 12% 23% 15% 10%',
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
                <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>
                  {ticket.assignedGroup}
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
      <AddTicketModal 
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddTicket={handleAddTicket}
      />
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
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '8px 14px', borderRadius: '8px',
          border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
          fontSize: 'var(--body-sm)', fontWeight: value ? '600' : '500',
          color: value ? 'var(--primary-blue)' : 'var(--text-muted)',
          backgroundColor: value ? 'var(--primary-light)' : 'white',
          cursor: 'pointer', transition: 'all 0.2s'
        }}
      >
        {value || label} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '40px', left: 0, zIndex: 30,
          width: 'max-content', minWidth: '160px',
          backgroundColor: 'white', border: '1px solid var(--border-medium)',
          borderRadius: '10px', boxShadow: 'var(--shadow-lg)', padding: '6px',
          maxHeight: '300px', overflowY: 'auto'
        }}>
          <button
            onClick={() => { onChange(''); setIsOpen(false); }}
            style={{
              width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
              fontWeight: '400', color: 'var(--text-lighter)',
              borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            Clear Filter
          </button>
          <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '4px 0' }} />
          {options.map(opt => (
            <button
              key={opt}
              onClick={() => { onChange(opt); setIsOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
                fontWeight: opt === value ? '600' : '500',
                color: opt === value ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: opt === value ? 'var(--primary-light)' : 'transparent',
                borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { if (opt !== value) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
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

/* ======== CHART OPTIONS ======== */

const GRAPH_OPTIONS = [
  { key: 'created_over_time', label: 'Tickets Created Over Time', group: 'Activity Based' },
  { key: 'closed_over_time', label: 'Tickets Closed Over Time', group: 'Activity Based' },
  { key: 'pending_trend', label: 'Pending Tickets Trend', group: 'Activity Based' },
  { key: 'status_over_time', label: 'Status-wise Tickets Over Time', group: 'Status-Based' },
  { key: 'approve_reject_trend', label: 'Approval vs Rejection Trend', group: 'Status-Based' },
  { key: 'type_over_time', label: 'Tickets by Type Over Time', group: 'Operational' },
  { key: 'role_over_time', label: 'Tickets by User Role Over Time', group: 'Operational' },
  { key: 'assigned_group_time', label: 'Tickets by Assignment Group', group: 'Operational' },
  { key: 'closed_per_admin', label: 'Tickets Closed per Admin', group: 'Operational' },
];

const PIE_OPTIONS = [
  { key: 'status_dist', label: 'Status Distribution', group: 'Status' },
  { key: 'type_dist', label: 'Ticket Type Distribution', group: 'Category-Based' },
  { key: 'role_dist', label: 'User Role Distribution', group: 'Category-Based' },
  { key: 'approve_reject_split', label: 'Approval Outcome Split', group: 'Operational' },
  { key: 'pending_closed_split', label: 'Pending vs Closed Split', group: 'Operational' },
  { key: 'admin_dist', label: 'Tickets by Assigned Admin', group: 'Operational' },
  { key: 'group_dist', label: 'Tickets by Assignment Groups', group: 'Operational' },
];

const ALL_CHART_OPTIONS = [
  ...GRAPH_OPTIONS.map(o => ({ ...o, type: 'graph' })),
  ...PIE_OPTIONS.map(o => ({ ...o, type: 'pie' })),
];

const MONTHS_6 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
const PALETTE = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316'];
const STATUS_CHART_COLORS = { Approved: '#10b981', Pending: '#6366f1', Hold: '#f59e0b', Rejected: '#ef4444' };
const ADMIN_NAMES = ['Larry R.', 'Priya S.', 'Anil K.', 'Sara M.', 'Raj D.'];

const renderLegendText = (value, entry) => (
  <span style={{ color: entry.color, fontWeight: 500, fontSize: '10px' }}>{value}</span>
);

const TicketCharts = ({ activeTab, tickets, onFilterStatus, onFilterType }) => {
  const [cards, setCards] = useState([
    { key: 'created_over_time', type: 'graph' },
    { key: 'status_dist', type: 'pie' },
    { key: 'status_over_time', type: 'graph' },
    { key: 'type_dist', type: 'pie' },
  ]);

  const setCard = (idx, key, type) => {
    const next = [...cards];
    next[idx] = { key, type };
    setCards(next);
  };

  const fd = useMemo(() => activeTab === 'All' ? tickets : tickets.filter(t => t.role === activeTab), [activeTab, tickets]);

  /* ---------- Graph datasets ---------- */
  const graphData = useMemo(() => {
    const byMonth = (fn) => MONTHS_6.map(m => {
      const inMonth = fd.filter(t => t.createdMonth === m);
      return { name: m, ...fn(inMonth) };
    });

    const typeKeys = [...new Set(fd.map(t => t.id.substring(0, 3)))];
    const typeLabels = { CON: 'CON', TON: 'TON', DON: 'DON', DIS: 'DIS', REF: 'REF', INC: 'INC', REL: 'REL' };

    return {
      created_over_time: byMonth(d => ({ tickets: d.length })),
      closed_over_time: byMonth(d => ({ tickets: d.filter(t => t.status === 'Approved' || t.status === 'Rejected').length })),
      pending_trend: byMonth(d => ({ tickets: d.filter(t => t.status === 'Pending' || t.status === 'Hold').length })),
      status_over_time: byMonth(d => ({
        Approved: d.filter(t => t.status === 'Approved').length,
        Pending: d.filter(t => t.status === 'Pending').length,
        Rejected: d.filter(t => t.status === 'Rejected').length,
        Hold: d.filter(t => t.status === 'Hold').length,
      })),
      approve_reject_trend: byMonth(d => ({
        Approved: d.filter(t => t.status === 'Approved').length,
        Rejected: d.filter(t => t.status === 'Rejected').length,
      })),
      type_over_time: byMonth(d => {
        const obj = {};
        typeKeys.forEach(k => { obj[typeLabels[k] || k] = d.filter(t => t.id.startsWith(k)).length; });
        return obj;
      }),
      role_over_time: byMonth(d => ({
        Company: d.filter(t => t.role === 'Company').length,
        Transporter: d.filter(t => t.role === 'Transporter').length,
        Driver: d.filter(t => t.role === 'Driver').length,
      })),
      assigned_group_time: byMonth(d => {
        const obj = {};
        ['Operations', 'Support', 'Finance', 'Compliance', 'Admin'].forEach(g => {
          obj[g] = d.filter(t => t.assignedGroup === g).length;
        });
        return obj;
      }),
      closed_per_admin: ADMIN_NAMES.map((a, i) => ({
        name: a,
        tickets: Math.max(1, Math.floor(fd.filter(t => t.status === 'Approved' || t.status === 'Rejected').length / ADMIN_NAMES.length) + (i % 3)),
      })),
    };
  }, [fd]);

  /* ---------- Pie datasets ---------- */
  const pieData = useMemo(() => {
    const statusMap = fd.reduce((acc, t) => {
      const mapped = t.status === 'Approved' ? 'Closed' : t.status === 'Pending' ? 'Pending User' : t.status === 'Hold' ? 'Pending Internal' : 'In Progress';
      acc[mapped] = (acc[mapped] || 0) + 1;
      return acc;
    }, {});

    const typeMap = fd.reduce((acc, t) => {
      const prefix = t.id.substring(0, 3);
      const labels = { CON: 'CON', TON: 'TON', DON: 'DON', DIS: 'DIS', REF: 'REF', INC: 'INC', REL: 'REL' };
      const key = labels[prefix] || prefix;
      acc[key] = (acc[key] || 0) + 1;
      return acc;
    }, {});

    const roleMap = fd.reduce((acc, t) => { acc[t.role] = (acc[t.role] || 0) + 1; return acc; }, {});
    const groupMap = fd.reduce((acc, t) => { acc[t.assignedGroup] = (acc[t.assignedGroup] || 0) + 1; return acc; }, {});

    const approvedCount = fd.filter(t => t.status === 'Approved').length;
    const rejectedCount = fd.filter(t => t.status === 'Rejected').length;
    const openCount = fd.filter(t => t.status === 'Pending' || t.status === 'Hold').length;
    const closedCount = fd.filter(t => t.status === 'Approved' || t.status === 'Rejected').length;

    const toArr = (map) => Object.entries(map).map(([name, value]) => ({ name, value })).filter(d => d.value > 0);

    return {
      status_dist: toArr(statusMap),
      type_dist: toArr(typeMap),
      role_dist: toArr(roleMap),
      approve_reject_split: [{ name: 'Approved', value: approvedCount }, { name: 'Rejected', value: rejectedCount }].filter(d => d.value > 0),
      pending_closed_split: [{ name: 'Open', value: openCount }, { name: 'Completed', value: closedCount }].filter(d => d.value > 0),
      admin_dist: ADMIN_NAMES.map((a, i) => ({ name: a, value: Math.max(1, Math.floor(fd.length / ADMIN_NAMES.length) + (i % 4)) })),
      group_dist: toArr(groupMap),
    };
  }, [fd]);

  /* ---------- Renderers ---------- */
  const renderGraph = (chartKey) => {
    const data = graphData[chartKey];
    if (!data || data.length === 0) return null;

    // Determine bar keys from data
    const sampleRow = data[0];
    const keys = Object.keys(sampleRow).filter(k => k !== 'name');
    const isMultiKey = keys.length > 1;
    const isLineChart = chartKey === 'pending_trend';

    if (isLineChart) {
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} dy={8} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <RechartsTooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontSize: '12px' }} />
            <Bar dataKey="tickets" fill="#f59e0b" radius={[4, 4, 0, 0]} maxBarSize={32} />
          </BarChart>
        </ResponsiveContainer>
      );
    }

    if (isMultiKey) {
      const isStacked = ['status_over_time', 'type_over_time', 'assigned_group_time'].includes(chartKey);
      return (
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} dy={8} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
            <RechartsTooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontSize: '12px' }} />
            <Legend iconType="circle" iconSize={4} formatter={renderLegendText} wrapperStyle={{ fontSize: '10px', display: 'flex', justifyContent: 'center' }} />
            {keys.map((k, i) => (
              <Bar key={k} dataKey={k} stackId={isStacked ? 'a' : undefined} fill={STATUS_CHART_COLORS[k] || PALETTE[i % PALETTE.length]} radius={isStacked ? [0, 0, 0, 0] : [3, 3, 0, 0]} maxBarSize={isStacked ? 28 : 20} />
            ))}
          </BarChart>
        </ResponsiveContainer>
      );
    }

    return (
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border-light)" />
          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} dy={8} />
          <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#94a3b8' }} />
          <RechartsTooltip cursor={{ fill: 'var(--primary-light)', opacity: 0.4 }} contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontSize: '12px' }} />
          <Bar dataKey="tickets" fill="var(--primary-blue)" radius={[4, 4, 0, 0]} maxBarSize={32} />
        </BarChart>
      </ResponsiveContainer>
    );
  };

  const renderPie = (chartKey) => {
    const data = pieData[chartKey];
    if (!data || data.length === 0) return null;

    const colors = chartKey === 'approve_reject_split' 
      ? ['#10b981', '#ef4444']
      : chartKey === 'pending_closed_split'
      ? ['#f59e0b', '#10b981']
      : PALETTE;

    return (
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={data} cx="38%" cy="50%" innerRadius={40} outerRadius={62} paddingAngle={3} dataKey="value" stroke="none" style={{ outline: 'none' }}>
            {data.map((_, i) => <Cell key={i} fill={colors[i % colors.length]} style={{ outline: 'none' }} />)}
          </Pie>
          <RechartsTooltip contentStyle={{ borderRadius: '10px', border: '1px solid #e2e8f0', boxShadow: '0 4px 16px rgba(0,0,0,0.08)', fontSize: '12px' }} />
          <Legend layout="vertical" verticalAlign="middle" align="right" iconType="circle" iconSize={6} formatter={renderLegendText} wrapperStyle={{ fontSize: '10px', lineHeight: '16px', left: '65%', width: 'auto' }} />
        </PieChart>
      </ResponsiveContainer>
    );
  };

  return (
    <div style={{ display: 'flex', gap: 'var(--island-gap)', flexShrink: 0 }}>
      {cards.map((card, idx) => {
        const opt = ALL_CHART_OPTIONS.find(o => o.key === card.key);
        const isGraph = card.type === 'graph';
        return (
          <ChartCard
            key={idx}
            title={opt?.label || ''}
            subtitle={`Filtered by ${activeTab}`}
            icon={isGraph ? <BarChart2 size={16} color="var(--primary-blue)" /> : <PieChartIcon size={16} color="var(--primary-blue)" />}
            allOptions={ALL_CHART_OPTIONS}
            activeKey={card.key}
            currentType={card.type}
            onSelect={(key, type) => setCard(idx, key, type)}
          >
            <div style={{ height: '200px', width: '100%' }}>
              {isGraph ? renderGraph(card.key) : renderPie(card.key)}
            </div>
          </ChartCard>
        );
      })}
    </div>
  );
};

const ChartCard = ({ title, subtitle, icon, allOptions, activeKey, currentType, onSelect, children }) => {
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

  // Group options
  const graphGroups = {};
  const pieGroups = {};
  allOptions.forEach(o => {
    if (o.type === 'graph') { (graphGroups[o.group] = graphGroups[o.group] || []).push(o); }
    else { (pieGroups[o.group] = pieGroups[o.group] || []).push(o); }
  });

  return (
    <div 
      ref={dropdownRef}
      onMouseEnter={() => setIsHovered(true)} onMouseLeave={() => setIsHovered(false)}
      style={{
        flex: '1 1 0', minWidth: 0, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '16px 18px', boxShadow: 'var(--shadow-sm)',
        border: isHovered ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', position: 'relative', transition: 'border-color 0.2s'
      }}
    >
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        style={{
          position: 'absolute', top: '14px', right: '14px', width: '26px', height: '26px', borderRadius: '6px',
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
          position: 'absolute', top: '44px', right: '14px', width: '260px', backgroundColor: 'white',
          border: '1px solid var(--border-medium)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          zIndex: 30, padding: '6px', maxHeight: '380px', overflowY: 'auto',
        }}>
          {/* Graphs section — only show if current card is a graph */}
          {currentType === 'graph' && (
            <>
              <div style={{ padding: '6px 10px 4px', fontSize: '10px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <BarChart2 size={11} /> Graphs
              </div>
              {Object.entries(graphGroups).map(([group, items]) => (
                <React.Fragment key={group}>
                  <div style={{ padding: '4px 10px 2px', fontSize: '10px', fontWeight: '600', color: '#cbd5e1', letterSpacing: '0.3px' }}>{group}</div>
                  {items.map(o => (
                    <button
                      key={o.key}
                      onClick={() => { onSelect(o.key, 'graph'); setIsDropdownOpen(false); }}
                      style={{
                        width: '100%', textAlign: 'left', padding: '7px 12px', fontSize: '12px',
                        fontWeight: o.key === activeKey ? '600' : '400',
                        color: o.key === activeKey ? 'var(--primary-blue)' : 'var(--text-main)',
                        backgroundColor: o.key === activeKey ? 'var(--primary-light)' : 'transparent',
                        borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s',
                      }}
                      onMouseOver={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                      onMouseOut={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      {o.label}
                    </button>
                  ))}
                </React.Fragment>
              ))}
            </>
          )}

          {/* Pies section — only show if current card is a pie */}
          {currentType === 'pie' && (
            <>
              <div style={{ padding: '6px 10px 4px', fontSize: '10px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <PieChartIcon size={11} /> Pie Charts
              </div>
              {Object.entries(pieGroups).map(([group, items]) => (
                <React.Fragment key={group}>
                  <div style={{ padding: '4px 10px 2px', fontSize: '10px', fontWeight: '600', color: '#cbd5e1', letterSpacing: '0.3px' }}>{group}</div>
                  {items.map(o => (
                    <button
                      key={o.key}
                      onClick={() => { onSelect(o.key, 'pie'); setIsDropdownOpen(false); }}
                      style={{
                        width: '100%', textAlign: 'left', padding: '7px 12px', fontSize: '12px',
                        fontWeight: o.key === activeKey ? '600' : '400',
                        color: o.key === activeKey ? 'var(--primary-blue)' : 'var(--text-main)',
                        backgroundColor: o.key === activeKey ? 'var(--primary-light)' : 'transparent',
                        borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s',
                      }}
                      onMouseOver={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                      onMouseOut={(e) => { if (o.key !== activeKey) e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      {o.label}
                    </button>
                  ))}
                </React.Fragment>
              ))}
            </>
          )}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
        <div style={{ padding: '6px', backgroundColor: 'var(--primary-light)', borderRadius: '8px', flexShrink: 0 }}>
          {icon}
        </div>
        <div style={{ minWidth: 0 }}>
          <h3 style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</h3>
          <span style={{ fontSize: '10px', color: 'var(--text-lighter)' }}>{subtitle}</span>
        </div>
      </div>
      {children}
    </div>
  );
};

const StatCard = ({ label, value, icon, onChangeLabel, activeStats = [] }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState(false);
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
          
          <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '4px 0' }} />
          
          <button
              onClick={(e) => { e.stopPropagation(); setExpandedGroups(!expandedGroups); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
                fontWeight: '500', color: 'var(--text-main)',
                backgroundColor: 'transparent', borderRadius: '6px',
                cursor: 'pointer', transition: 'background-color 0.1s',
                display: 'flex', justifyContent: 'space-between', alignItems: 'center'
              }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              Assigned Group <ChevronRight size={14} style={{ transform: expandedGroups ? 'rotate(90deg)' : 'none', transition: 'transform 0.2s', color: 'var(--text-lighter)' }} />
          </button>
          
          {expandedGroups && ROLE_GROUPS.map(grp => {
             const grpLabel = `Assigned to ${grp}`;
             if (activeStats.includes(grpLabel)) return null;
             return (
               <button
                 key={grp}
                 onClick={() => { onChangeLabel(grpLabel); setIsDropdownOpen(false); }}
                 style={{
                   width: '100%', textAlign: 'left', padding: '8px 12px 8px 24px', fontSize: 'var(--body-sm)',
                   fontWeight: grpLabel === label ? '600' : '400', color: grpLabel === label ? 'var(--primary-blue)' : 'var(--text-main)',
                   backgroundColor: grpLabel === label ? 'var(--primary-light)' : 'transparent', borderRadius: '6px',
                   cursor: 'pointer', transition: 'background-color 0.1s',
                   position: 'relative'
                 }}
                 onMouseOver={(e) => { if (grpLabel !== label) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                 onMouseOut={(e) => { if (grpLabel !== label) e.currentTarget.style.backgroundColor = 'transparent'; }}
               >
                 <div style={{ position: 'absolute', left: '12px', top: '16px', width: '4px', height: '4px', backgroundColor: 'var(--border-medium)', borderRadius: '50%' }} />
                 {grp}
               </button>
             )
          })}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
        <span style={{ fontSize: '14px' }}>{icon}</span>
        <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', fontWeight: '400' }}>{label}</span>
      </div>
      <span style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)' }}>{value}</span>
    </div>
  );
};

export default TicketListingPage;
