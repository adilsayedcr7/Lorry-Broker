import React from 'react';
import TicketHeader from './TicketHeader';
import { CompanyDetailsCard, ActivityLogCard } from './TicketDetailCards';
import AssigneeCard from './AssigneeCard';
import NotesSection from './NotesSection';
import ActionPane from './ActionPane';

const TicketLayout = ({ children, ticketData, allVerified = false, onBack }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0, overflow: 'hidden' }}>
      {/* Sticky Header */}
      <TicketHeader ticket={ticketData} onBack={onBack} />
      
      {/* Scrollable Content Area */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        gap: 'var(--island-gap)', 
        minHeight: 0,
        overflow: 'hidden'
      }}>
        {/* Left main content column — scrolls independently */}
        <div style={{ 
          flex: 1,
          display: 'flex', 
          flexDirection: 'column', 
          gap: 'var(--island-gap)', 
          minWidth: 0, 
          overflowY: 'auto',
          paddingBottom: '8px',
          paddingRight: '4px',
        }}>
          <div style={{ flexShrink: 0 }}><CompanyDetailsCard /></div>
          <div style={{ flexShrink: 0 }}>{children}</div>
          <div style={{ flexShrink: 0 }}><NotesSection /></div>
        </div>
        
        {/* Right side panel — fixed height, Activity Log fills remaining space */}
        <div style={{ 
          width: '340px', 
          flexShrink: 0, 
          display: 'flex', 
          flexDirection: 'column', 
          gap: 'var(--island-gap)',
          minHeight: 0,
          overflow: 'hidden',
        }}>
          <AssigneeCard />
          <ActivityLogCard />
          <ActionPane allVerified={allVerified} />
        </div>
      </div>
    </div>
  );
};

export default TicketLayout;
