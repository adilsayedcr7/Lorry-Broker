import React from 'react';
import TicketHeader from './TicketHeader';
import { CompanyDetailsCard, ActivityLogCard } from './TicketDetailCards';
import AssigneeCard from './AssigneeCard';
import NotesSection from './NotesSection';
import ActionPane from './ActionPane';

const TicketLayout = ({ children, ticketData, allVerified = false, hasAnyRejected = false, isKYC = true, onBack }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0, overflow: 'hidden' }}>
      {/* Sticky Header */}
      <TicketHeader ticket={ticketData} onBack={onBack} />
      
      {/* Single scroll container for both columns */}
      <div style={{ 
        flex: 1, 
        overflowY: 'auto', 
        minHeight: 0,
        paddingBottom: '8px',
      }}>

        {/* ── Row 1: Company + Docs | Assignee + Audit Log ── */}
        <div style={{ 
          display: 'flex', 
          gap: 'var(--island-gap)', 
          alignItems: 'stretch',
          marginBottom: 'var(--island-gap)',
        }}>
          {/* Left Column: DETERMINES THE HEIGHT of this row */}
          <div style={{ 
            flex: 1,
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--island-gap)', 
            minWidth: 0, 
          }}>
            <CompanyDetailsCard />
            {children}
          </div>
          
          {/* Right Column: MATCHES height of left column, handles internal scrolling */}
          <div style={{ 
            width: '340px', 
            flexShrink: 0, 
            position: 'relative', // Context for absolute child
          }}>
            <div style={{
              position: 'absolute',
              top: 0, bottom: 0, left: 0, right: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: 'var(--island-gap)',
              overflow: 'hidden'
            }}>
              <AssigneeCard />
              <ActivityLogCard />
            </div>
          </div>
        </div>

        {/* ── Row 2: Notes | Action Pane (same height) ── */}
        <div style={{ 
          display: 'flex', 
          gap: 'var(--island-gap)', 
          alignItems: 'stretch',
        }}>
          {/* Left: Notes */}
          <div style={{ 
            flex: 1,
            display: 'flex', 
            minWidth: 0, 
          }}>
            <NotesSection style={{ flex: 1 }} />
          </div>
          
          {/* Right: Action Pane — matches Notes height */}
          <div style={{ 
            width: '340px', 
            flexShrink: 0, 
            display: 'flex',
          }}>
            <ActionPane allVerified={allVerified} hasAnyRejected={hasAnyRejected} isKYC={isKYC} style={{ flex: 1 }} />
          </div>
        </div>

      </div>
    </div>
  );
};

export default TicketLayout;
