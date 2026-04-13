import React from 'react';
import { Filter, Search, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

export const ListingTableLayout = ({ filters, pagination, children }) => {
  return (
    <div style={{
      backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
      boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
      display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
    }}>
      {filters && (
        <div style={{ 
          padding: '16px 20px', display: 'flex', gap: '16px', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-light)', flexShrink: 0
        }}>
          {filters}
        </div>
      )}

      <div style={{ flex: 1, overflow: 'auto', padding: '0 24px' }}>
        {children}
      </div>

      {pagination && (
        <div style={{ 
          padding: '16px 24px', borderTop: '1px solid var(--border-medium)', 
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 
        }}>
          {pagination}
        </div>
      )}
    </div>
  );
};

export const TopFilterBar = ({ children, resultCount, searchQuery, onSearchChange, searchPlaceholder = "Search..." }) => {
  return (
    <>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', flex: 1 }}>
        <Filter size={16} style={{ color: 'var(--text-lighter)', marginRight: '4px' }} />
        {children}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        {resultCount !== undefined && (
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic', whiteSpace: 'nowrap' }}>
            {resultCount} results
          </span>
        )}
        {onSearchChange !== undefined && (
          <div style={{ position: 'relative', width: '260px' }}>
            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-lighter)' }} />
            <input
              type="text"
              placeholder={searchPlaceholder}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              style={{
                width: '100%', padding: '8px 12px 8px 36px', fontSize: '13px',
                backgroundColor: 'transparent', border: '1px solid var(--border-medium)',
                borderRadius: '8px', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.target.style.borderColor = 'var(--primary-blue)'}
              onBlur={(e) => e.target.style.borderColor = 'var(--border-medium)'}
            />
          </div>
        )}
      </div>
    </>
  );
};

export const PaginationStrip = ({ currentPage, totalResults, resultsPerPage = 10, onPageChange }) => {
  const totalPages = Math.ceil(totalResults / resultsPerPage) || 1;
  const startResult = totalResults === 0 ? 0 : (currentPage - 1) * resultsPerPage + 1;
  const endResult = Math.min(currentPage * resultsPerPage, totalResults);

  const renderPageButtons = () => {
    let pages = [];
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) pages = [1, 2, 3, 4, '...', totalPages];
      else if (currentPage >= totalPages - 2) pages = [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
      else pages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
    }

    return pages.map((page, index) => {
      if (page === '...') {
        return <span key={`dots-${index}`} style={{ padding: '0 4px', color: 'var(--text-lighter)', fontSize: '14px', alignSelf: 'flex-end', marginBottom: '4px' }}>...</span>;
      }
      const isActive = page === currentPage;
      return (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={{
            width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '13px', fontWeight: isActive ? '600' : '500', borderRadius: '8px',
            backgroundColor: isActive ? 'var(--primary-blue)' : 'transparent',
            color: isActive ? '#ffffff' : 'var(--text-muted)',
            border: isActive ? 'none' : '1px solid var(--border-medium)',
            cursor: 'pointer', transition: 'all 0.2s', padding: 0
          }}
          onMouseOver={(e) => { if (!isActive) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)'; } }}
          onMouseOut={(e) => { if (!isActive) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; } }}
        >
          {page}
        </button>
      );
    });
  };

  return (
    <>
      <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
        Showing {startResult}-{endResult} of {totalResults}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          style={{
            width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: 'transparent', border: '1px solid var(--border-medium)', borderRadius: '8px',
            color: currentPage === 1 ? 'var(--text-lighter)' : 'var(--text-muted)',
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer', transition: 'all 0.2s', padding: 0, opacity: currentPage === 1 ? 0.5 : 1
          }}
          onMouseOver={(e) => { if (currentPage !== 1) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; } }}
          onMouseOut={(e) => { if (currentPage !== 1) { e.currentTarget.style.backgroundColor = 'transparent'; } }}
        >
          <ChevronLeft size={16} />
        </button>
        
        {renderPageButtons()}

        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          style={{
            width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: 'transparent', border: '1px solid var(--border-medium)', borderRadius: '8px',
            color: currentPage === totalPages ? 'var(--text-lighter)' : 'var(--text-muted)',
            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer', transition: 'all 0.2s', padding: 0, opacity: currentPage === totalPages ? 0.5 : 1
          }}
          onMouseOver={(e) => { if (currentPage !== totalPages) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; } }}
          onMouseOut={(e) => { if (currentPage !== totalPages) { e.currentTarget.style.backgroundColor = 'transparent'; } }}
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </>
  );
};

export const StandardTable = ({ children, minWidth = '1000px' }) => (
  <table style={{ width: '100%', borderCollapse: 'collapse', minWidth }}>
    {children}
  </table>
);

export const StandardThead = ({ children }) => (
  <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 10 }}>
    {children}
  </thead>
);

export const StandardTh = ({ children, style = {} }) => (
  <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)', textTransform: 'uppercase', letterSpacing: '0.05em', fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '600', ...style }}>
    {children}
  </th>
);

export const SortableHeader = ({ label, field, sortField, sortDir, onSort }) => (
  <th 
    onClick={() => onSort(field)}
    style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)', textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer', transition: 'color 0.2s' }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '11px', fontWeight: '600', color: sortField === field ? 'var(--primary-blue)' : 'var(--text-lighter)' }}
      onMouseOver={(e) => { if (sortField !== field) e.currentTarget.style.color = 'var(--text-main)' }}
      onMouseOut={(e) => { if (sortField !== field) e.currentTarget.style.color = 'var(--text-lighter)' }}
    >
      {label}
      {sortField === field ? (
        sortDir === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />
      ) : (
        <ArrowUpDown size={12} style={{ opacity: 0.5 }} />
      )}
    </div>
  </th>
);

export const StandardTr = React.memo(({ children, onClick, style = {} }) => (
  <tr 
    onClick={onClick}
    className="hoverable-row"
    style={{
      borderBottom: '1px solid var(--border-light)',
      ...style
    }}
  >
    {children}
  </tr>
));

export const StandardTd = ({ children, style = {} }) => (
  <td style={{ padding: '16px 12px', ...style }}>
    {children}
  </td>
);
