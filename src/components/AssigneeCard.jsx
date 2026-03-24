import React from 'react';
import { Users, UserCircle2 } from 'lucide-react';
import { DetailCard } from './TicketDetailCards';

const AssigneeCard = () => {
  return (
    <DetailCard icon={Users} iconBg="#ede9fe" iconColor="#7c3aed" title="Assignee">
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Group */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>GROUP</span>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ 
                width: '36px', height: '36px', borderRadius: '50%', 
                backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Users size={16} color="#64748b" />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>KYC Team - Mumbai</span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>6 agents · Online verification</span>
              </div>
            </div>
            <button style={{
              padding: '4px 12px', borderRadius: '6px',
              border: '1px solid #3b82f6', backgroundColor: 'white',
              color: '#3b82f6', fontSize: '12px', fontWeight: '600',
              cursor: 'pointer', transition: 'all 0.2s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#eff6ff'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'white'; }}
            >
              Change
            </button>
          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--border-light)' }} />

        {/* Assigned To */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>ASSIGNED TO</span>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ 
                width: '36px', height: '36px', borderRadius: '50%', 
                backgroundColor: '#dbeafe', 
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '13px', fontWeight: '700', color: '#3b82f6'
              }}>
                JD
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>John Doe</span>
                <span style={{ fontSize: '12px', color: '#94a3b8' }}>KYC Agent</span>
              </div>
            </div>
            <button style={{
              padding: '4px 12px', borderRadius: '6px',
              border: '1px solid #e2e8f0', backgroundColor: 'white',
              color: '#64748b', fontSize: '12px', fontWeight: '600',
              cursor: 'pointer', transition: 'all 0.2s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.borderColor = '#94a3b8'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.borderColor = '#e2e8f0'; }}
            >
              Reassign
            </button>
          </div>
        </div>

      </div>
    </DetailCard>
  );
};

export default AssigneeCard;
