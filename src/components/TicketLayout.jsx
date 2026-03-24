import React from 'react';
import TicketHeader from './TicketHeader';
import { CompanyDetailsCard, ActivityLogCard } from './TicketDetailCards';
import AssigneeCard from './AssigneeCard';
import NotesSection from './NotesSection';
import ActionPane from './ActionPane';

const TicketLayout = ({ children, ticketData, allVerified = false, onBack }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>
      <TicketHeader ticket={ticketData} onBack={onBack} />
      
      <div style={{ display: 'flex', gap: 'var(--island-gap)', alignItems: 'stretch', flex: 1, minHeight: 0 }}>
        {/* Left main content column */}
        <div style={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 'var(--island-gap)', 
          minWidth: 0, 
          overflowY: 'auto',
          paddingBottom: '4px',
        }}>
          <CompanyDetailsCard />
          {children}
          <NotesSection />
        </div>
        
        {/* Right side panel */}
        <div style={{ width: '340px', flexShrink: 0, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', overflowY: 'auto' }}>
          <AssigneeCard />
          <ActivityLogCard />
          <ActionPane allVerified={allVerified} />
        </div>
      </div>
    </div>
  );
};

export default TicketLayout;
