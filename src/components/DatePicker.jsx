import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, ChevronDown, Check, Calendar as CalendarIcon } from 'lucide-react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

// Generates years from current_year - 10 to current_year + 10
const generateYears = () => {
  const currentYear = new Date().getFullYear();
  const years = [];
  for (let i = currentYear - 10; i <= currentYear + 10; i++) {
    years.push(i);
  }
  return years;
};

const CustomDropdown = ({ value, options, onChange, type }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={(e) => { e.preventDefault(); setIsOpen(!isOpen); }}
        style={{
          display: 'flex', alignItems: 'center', gap: '4px',
          padding: '6px 10px', borderRadius: '8px',
          border: '1px solid var(--border-medium)',
          backgroundColor: 'var(--card-bg)', cursor: 'pointer',
          fontSize: '14px', fontWeight: '500', color: 'var(--text-main)',
          transition: 'border-color 0.2s, box-shadow 0.2s',
          outline: 'none',
          boxShadow: isOpen ? '0 0 0 2px rgba(59, 130, 246, 0.1)' : 'none',
          borderColor: isOpen ? 'var(--primary-blue)' : 'var(--border-medium)'
        }}
      >
        <span>{value}</span>
        <ChevronDown size={14} color="var(--text-muted)" style={{ transition: 'transform 0.2s', transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
      </button>

      {isOpen && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 4px)', left: '50%', transform: 'translateX(-50%)',
          zIndex: 60, minWidth: '100px', maxHeight: '200px', overflowY: 'auto',
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
          borderRadius: '12px', padding: '6px', boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)'
        }}>
          {options.map((opt) => (
            <button
              key={opt}
              onClick={(e) => { e.preventDefault(); onChange(opt); setIsOpen(false); }}
              style={{
                width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 12px', fontSize: '14px',
                fontWeight: opt === value ? '500' : '400',
                color: opt === value ? 'var(--text-main)' : 'var(--text-main)',
                backgroundColor: 'transparent',
                borderRadius: '6px', cursor: 'pointer', border: 'none',
                transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
              onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              <span>{opt}</span>
              {opt === value && <Check size={14} color="var(--text-main)" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const DatePicker = ({ value, onChange, placeholder = "dd/mm/yyyy", style = {}, triggerStyle = {} }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Initialize view state based on selected value or current date
  const initialDate = value ? new Date(value) : new Date();
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [years, setYears] = useState([]);

  useEffect(() => {
    setYears(generateYears());
  }, []);

  // Update view state when value changes externally
  useEffect(() => {
    if (value) {
      const d = new Date(value);
      if (!isNaN(d.getTime())) {
        setViewMonth(d.getMonth());
        setViewYear(d.getFullYear());
      }
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const getDaysInMonth = (month, year) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month, year) => {
    return new Date(year, month, 1).getDay();
  };

  const handlePrevMonth = (e) => {
    e.preventDefault();
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear(viewYear - 1);
    } else {
      setViewMonth(viewMonth - 1);
    }
  };

  const handleNextMonth = (e) => {
    e.preventDefault();
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear(viewYear + 1);
    } else {
      setViewMonth(viewMonth + 1);
    }
  };

  const handleDaySelect = (day, isCurrentMonth, e) => {
    e.preventDefault();
    if (!isCurrentMonth) return; // Prevent selecting days from prev/next month in this simple implementation

    const selectedDate = new Date(viewYear, viewMonth, day);
    // Format to YYYY-MM-DD for standard handling
    const formatted = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, '0')}-${String(selectedDate.getDate()).padStart(2, '0')}`;
    onChange(formatted);
    setIsOpen(false);
  };

  const renderCalendarDays = () => {
    const daysInMonth = getDaysInMonth(viewMonth, viewYear);
    const firstDay = getFirstDayOfMonth(viewMonth, viewYear);
    const daysInPrevMonth = getDaysInMonth(viewMonth === 0 ? 11 : viewMonth - 1, viewMonth === 0 ? viewYear - 1 : viewYear);

    const days = [];
    const today = new Date();
    
    let selectedDateObj = null;
    if (value) {
      const d = new Date(value);
      if (!isNaN(d.getTime())) {
        selectedDateObj = d;
      }
    }

    // Previous month's days
    for (let i = 0; i < firstDay; i++) {
      const dayNum = daysInPrevMonth - firstDay + i + 1;
      days.push(
        <button
          key={`prev-${i}`}
          disabled
          style={{
            width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', color: 'var(--text-lighter)', 
            backgroundColor: 'transparent', border: 'none', cursor: 'default'
          }}
        >
          {dayNum}
        </button>
      );
    }

    // Current month's days
    for (let day = 1; day <= daysInMonth; day++) {
      const isSelected = selectedDateObj && 
                         selectedDateObj.getDate() === day && 
                         selectedDateObj.getMonth() === viewMonth && 
                         selectedDateObj.getFullYear() === viewYear;
      
      const isToday = today.getDate() === day && 
                      today.getMonth() === viewMonth && 
                      today.getFullYear() === viewYear;

      days.push(
        <button
          key={`current-${day}`}
          onClick={(e) => handleDaySelect(day, true, e)}
          style={{
            width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', borderRadius: '8px', cursor: 'pointer', border: 'none',
            outline: 'none', transition: 'all 0.1s ease',
            backgroundColor: isSelected ? '#2563EB' : 'transparent',
            color: isSelected ? 'white' : 'var(--text-main)',
            fontWeight: isSelected ? '500' : '400'
          }}
          onMouseOver={(e) => {
            if (!isSelected) e.currentTarget.style.backgroundColor = 'var(--bg-color)';
          }}
          onMouseOut={(e) => {
            if (!isSelected) e.currentTarget.style.backgroundColor = 'transparent';
          }}
        >
          {day}
        </button>
      );
    }

    // Next month's days (fill up the last row)
    const remainingDays = 42 - days.length; // 6 rows * 7 days
    for (let i = 1; i <= remainingDays; i++) {
        // Only fill if it doesn't create an entirely empty 6th row
        if (remainingDays === 7 && i === 1) break; 
        
      days.push(
        <button
          key={`next-${i}`}
          disabled
          style={{
            width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '14px', color: 'var(--text-lighter)', 
            backgroundColor: 'transparent', border: 'none', cursor: 'default'
          }}
        >
          {i}
        </button>
      );
    }

    return days;
  };

  const getDisplayValue = () => {
    if (!value) return '';
    const d = new Date(value);
    if (isNaN(d.getTime())) return '';
    return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
  };

  return (
    <div style={{ position: 'relative', display: 'inline-block', ...style }} ref={dropdownRef}>
      {/* Trigger Input */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '8px 14px', borderRadius: '10px',
          border: isOpen ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
          backgroundColor: 'var(--card-bg)',
          cursor: 'pointer', transition: 'all 0.2s', minWidth: '150px',
          ...triggerStyle
        }}
        onMouseOver={(e) => { if (!isOpen) e.currentTarget.style.borderColor = 'var(--text-lighter)'; }}
        onMouseOut={(e) => { if (!isOpen) e.currentTarget.style.borderColor = 'var(--border-medium)'; }}
      >
        <span style={{ 
            fontSize: '13px', 
            fontWeight: '400',
            color: value ? 'var(--text-main)' : 'var(--text-muted)'
        }}>
          {getDisplayValue() || placeholder}
        </span>
        <CalendarIcon size={16} color="var(--text-main)" strokeWidth={1.5} style={{ marginLeft: '12px' }} />
      </div>

      {/* Calendar Popover */}
      {isOpen && (
        <div style={{
          position: 'absolute', top: 'calc(100% + 8px)', left: 0, zIndex: 50,
          backgroundColor: 'var(--card-bg)', borderRadius: '14px',
          border: '1px solid var(--border-medium)', padding: '16px',
          boxShadow: '0 10px 40px -10px rgba(0,0,0,0.1)',
          width: 'max-content'
        }}>
          {/* Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px' }}>
            <button
              onClick={handlePrevMonth}
              style={{
                width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: 'transparent', border: 'none', cursor: 'pointer', borderRadius: '6px', color: 'var(--text-main)'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <ChevronLeft size={16} />
            </button>

            <div style={{ display: 'flex', gap: '8px' }}>
              <CustomDropdown
                value={MONTHS[viewMonth]}
                options={MONTHS}
                onChange={(m) => setViewMonth(MONTHS.indexOf(m))}
                type="month"
              />
              <CustomDropdown
                value={viewYear}
                options={years}
                onChange={setViewYear}
                type="year"
              />
            </div>

            <button
              onClick={handleNextMonth}
              style={{
                width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: 'transparent', border: 'none', cursor: 'pointer', borderRadius: '6px', color: 'var(--text-main)'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          {/* Weekdays */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 32px)', gap: '4px', marginBottom: '12px' }}>
            {WEEKDAYS.map(day => (
              <div key={day} style={{
                textAlign: 'center', fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)'
              }}>
                {day}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 32px)', gap: '4px' }}>
            {renderCalendarDays()}
          </div>
        </div>
      )}
    </div>
  );
};

export default DatePicker;
