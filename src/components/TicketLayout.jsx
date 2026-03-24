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
        <div style={{ 
          display: 'flex', 
          gap: 'var(--island-gap)', 
          alignItems: 'stretch',
        }}>
          {/* Left main content column */}
          <div style={{ 
            flex: 1,
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--island-gap)', 
            minWidth: 0, 
          }}>
            <CompanyDetailsCard />
            {children}
            <NotesSection />
          </div>
          
          {/* Right side panel — stretches to match left column height */}
          <div style={{ 
            width: '340px', 
            flexShrink: 0, 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--island-gap)',
          }}>
            <AssigneeCard />
            <ActivityLogCard />
            <ActionPane allVerified={allVerified} hasAnyRejected={hasAnyRejected} isKYC={isKYC} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketLayout;
