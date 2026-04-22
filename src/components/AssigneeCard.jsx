import React, { useState } from 'react';
import { Users, UserCircle2, ChevronDown, Check, Search, Headphones, DollarSign, Shield, Truck, Scale, X, ArrowRight } from 'lucide-react';
import { DetailCard } from './TicketDetailCards';

const DEPARTMENTS = [
  { id: 'support', name: 'Support', icon: Headphones, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)',
    agents: [
      { id: 1, name: 'Rahul Sharma', initials: 'RS', role: 'Support Executive', status: 'online', ticketsInQueue: 2 },
      { id: 2, name: 'Sneha Iyer', initials: 'SI', role: 'Support Executive', status: 'online', ticketsInQueue: 0 },
      { id: 3, name: 'Amit Joshi', initials: 'AJ', role: 'Senior Support Lead', status: 'away', ticketsInQueue: 1 },
    ]
  },
  { id: 'finance', name: 'Finance', icon: DollarSign, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)',
    agents: [
      { id: 4, name: 'Priya Patel', initials: 'PP', role: 'Finance Executive', status: 'online', ticketsInQueue: 0 },
      { id: 5, name: 'Vikram Reddy', initials: 'VR', role: 'Finance Analyst', status: 'online', ticketsInQueue: 3 },
      { id: 6, name: 'Meera Nair', initials: 'MN', role: 'Finance Manager', status: 'offline', ticketsInQueue: 0 },
    ]
  },
  { id: 'kyc', name: 'KYC / Compliance', icon: Shield, color: 'var(--primary-blue)', bg: 'var(--primary-light)',
    agents: [
      { id: 7, name: 'John Doe', initials: 'JD', role: 'KYC Analyst', status: 'online', ticketsInQueue: 1 },
      { id: 8, name: 'Anita Rao', initials: 'AR', role: 'Compliance Officer', status: 'online', ticketsInQueue: 0 },
      { id: 9, name: 'Suresh Kumar', initials: 'SK', role: 'KYC Agent', status: 'away', ticketsInQueue: 2 },
    ]
  },
  { id: 'operations', name: 'Operations', icon: Truck, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)',
    agents: [
      { id: 10, name: 'Karan Malhotra', initials: 'KM', role: 'Ops Coordinator', status: 'online', ticketsInQueue: 1 },
      { id: 11, name: 'Divya Menon', initials: 'DM', role: 'Ops Executive', status: 'online', ticketsInQueue: 0 },
    ]
  },
  { id: 'legal', name: 'Legal', icon: Scale, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)',
    agents: [
      { id: 12, name: 'Adv. Rohan Saxena', initials: 'RS', role: 'Legal Advisor', status: 'online', ticketsInQueue: 0 },
      { id: 13, name: 'Adv. Neha Gupta', initials: 'NG', role: 'Legal Counsel', status: 'away', ticketsInQueue: 1 },
    ]
  },
];

const statusColors = { online: 'var(--semantic-success-text)', away: 'var(--semantic-warning-text)', offline: 'var(--text-lighter)' };

const autoAssign = (dept) => {
  const online = dept.agents.filter(a => a.status === 'online').sort((a, b) => a.ticketsInQueue - b.ticketsInQueue);
  return online.length > 0 ? online[0] : dept.agents[0];
};

const dispatchAudit = (message, tag, tagColor = 'var(--semantic-info-text)') => {
  window.dispatchEvent(new CustomEvent('addTicketAudit', {
    detail: { message, tag, tagColor, user: 'Adil', color: tagColor, bg: tagColor + '15' }
  }));
};

/* Shared overlay backdrop */
const Overlay = ({ children, onClose }) => (
  <div
    onClick={onClose}
    style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)',
      zIndex: 10000, display: 'flex', alignItems: 'center', justifyContent: 'center',
      animation: 'modalFadeIn 0.2s ease-out'
    }}
  >
    <div onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '480px', margin: '0 24px' }}>
      {children}
    </div>
  </div>
);

const AssigneeCard = () => {
  const [department, setDepartment] = useState(DEPARTMENTS[0]);
  const [assignee, setAssignee] = useState(autoAssign(DEPARTMENTS[0]));
  const [showDeptPicker, setShowDeptPicker] = useState(false);
  const [showAgentPicker, setShowAgentPicker] = useState(false);
  const [searchAgent, setSearchAgent] = useState('');

  const handleChangeDept = (dept) => {
    const previousDept = department.name;
    setDepartment(dept);
    setAssignee(null); // Ticket becomes unassigned when department changes
    setShowDeptPicker(false);
    if (dept.id !== department.id) {
      dispatchAudit(`Routed from ${previousDept} → ${dept.name} Department`, 'Routed', 'var(--primary-blue)');
      dispatchAudit(`Ticket is now unassigned in ${dept.name}`, 'Unassigned', 'var(--text-lighter)');
    }
  };

  const handleReassign = (agent) => {
    const prev = assignee ? assignee.name : 'Unassigned';
    setAssignee(agent);
    setShowAgentPicker(false);
    setSearchAgent('');
    dispatchAudit(`Reassigned from ${prev} → ${agent.name}`, 'Reassigned', 'var(--semantic-warning-text)');
  };

  const DeptIcon = department.icon;
  const onlineCount = department.agents.filter(a => a.status === 'online').length;

  const filteredAgents = department.agents.filter(
    a => a.name.toLowerCase().includes(searchAgent.toLowerCase()) || a.role.toLowerCase().includes(searchAgent.toLowerCase())
  );

  return (
    <>
      <DetailCard icon={Users} iconBg="var(--primary-light)" iconColor="var(--primary-blue)" title="Assignee">
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Department / Group */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>DEPARTMENT</span>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ 
                  width: '36px', height: '36px', borderRadius: '50%', 
                  backgroundColor: department.bg, border: `1px solid ${department.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <DeptIcon size={16} color={department.color} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{department.name}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>
                    {department.agents.length} agents · <span style={{ color: 'var(--semantic-success-text)' }}>{onlineCount} online</span>
                  </span>
                </div>
              </div>
              <button 
                onClick={() => { setShowDeptPicker(true); setShowAgentPicker(false); }}
                style={{
                  padding: '4px 12px', borderRadius: '6px',
                  border: '1px solid var(--semantic-info-text)', backgroundColor: 'var(--card-bg)',
                  color: 'var(--semantic-info-text)', fontSize: '12px', fontWeight: '600',
                  cursor: 'pointer', transition: 'all 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--semantic-info-bg)'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-bg)'; }}
              >
                Change
              </button>
            </div>
          </div>

          <div style={{ height: '1px', backgroundColor: 'var(--border-light)' }} />

          {/* Assigned To */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>ASSIGNED TO</span>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                {assignee ? (
                  <>
                    <div style={{ position: 'relative' }}>
                      <div style={{ 
                        width: '36px', height: '36px', borderRadius: '50%', 
                        backgroundColor: 'var(--semantic-info-bg)', 
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontSize: '13px', fontWeight: '700', color: 'var(--semantic-info-text)'
                      }}>
                        {assignee.initials}
                      </div>
                      <div style={{
                        position: 'absolute', bottom: '-1px', right: '-1px',
                        width: '10px', height: '10px', borderRadius: '50%',
                        backgroundColor: statusColors[assignee.status],
                        border: '2px solid var(--border-medium)'
                      }} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{assignee.name}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{assignee.role}</span>
                        {assignee.ticketsInQueue > 0 && (
                          <span style={{
                            fontSize: '10px', fontWeight: '600', color: 'var(--semantic-warning-text)',
                            backgroundColor: 'var(--semantic-warning-bg)', padding: '1px 6px', borderRadius: '8px', border: '1px solid var(--semantic-warning-bg)'
                          }}>
                            {assignee.ticketsInQueue} in queue
                          </span>
                        )}
                      </div>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ 
                      width: '36px', height: '36px', borderRadius: '50%', 
                      backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center'
                    }}>
                      <UserCircle2 size={18} color='var(--text-lighter)' />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-muted)' }}>Unassigned</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>No agent assigned</span>
                    </div>
                  </>
                )}
              </div>
              <button 
                onClick={() => { setShowAgentPicker(true); setShowDeptPicker(false); setSearchAgent(''); }}
                style={{
                  padding: '4px 12px', borderRadius: '6px',
                  border: assignee ? '1px solid var(--border-medium)' : '1px solid var(--semantic-info-text)',
                  backgroundColor: assignee ? 'var(--card-bg)' : 'var(--semantic-info-bg)',
                  color: assignee ? 'var(--text-muted)' : 'var(--semantic-info-text)',
                  fontSize: '12px', fontWeight: '600',
                  cursor: 'pointer', transition: 'all 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = assignee ? 'var(--bg-color)' : 'var(--semantic-info-bg)'; e.currentTarget.style.borderColor = assignee ? 'var(--text-lighter)' : 'var(--semantic-info-text)'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = assignee ? 'var(--card-bg)' : 'var(--semantic-info-bg)'; e.currentTarget.style.borderColor = assignee ? 'var(--border-medium)' : 'var(--semantic-info-text)'; }}
              >
                {assignee ? 'Reassign' : 'Assign'}
              </button>
            </div>
          </div>

        </div>
      </DetailCard>

      {/* ===== CENTERED Department Picker Modal (department only) ===== */}
      {showDeptPicker && (
        <Overlay onClose={() => setShowDeptPicker(false)}>
          <div style={{
            backgroundColor: 'var(--card-bg)', borderRadius: '16px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.25)', overflow: 'hidden'
          }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Route to Department</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-lighter)', marginTop: '4px' }}>Ticket will become unassigned in the new department</p>
              </div>
              <button onClick={() => setShowDeptPicker(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)', padding: '4px', display: 'flex', borderRadius: '6px' }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <X size={18} />
              </button>
            </div>
            <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {DEPARTMENTS.map(dept => {
                const Icon = dept.icon;
                const isActive = dept.id === department.id;
                const deptOnline = dept.agents.filter(a => a.status === 'online').length;
                return (
                  <div
                    key={dept.id}
                    onClick={() => {
                      if (dept.id !== department.id) {
                        handleChangeDept(dept);
                      } else {
                        setShowDeptPicker(false);
                      }
                    }}
                    style={{
                      padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      cursor: 'pointer',
                      backgroundColor: isActive ? 'var(--bg-color)' : 'var(--card-bg)',
                      borderBottom: '1px solid var(--border-light)',
                      transition: 'background-color 0.15s'
                    }}
                    onMouseOver={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = isActive ? 'var(--bg-color)' : 'var(--card-bg)'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <div style={{
                        width: '38px', height: '38px', borderRadius: '10px',
                        backgroundColor: dept.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <Icon size={18} color={dept.color} />
                      </div>
                      <div>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>{dept.name}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>
                          {dept.agents.length} agents · {deptOnline} online
                        </span>
                      </div>
                    </div>
                    {isActive ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--semantic-success-text)', backgroundColor: 'var(--semantic-success-bg)', padding: '4px 10px', borderRadius: '6px' }}>
                        <Check size={14} />
                        <span style={{ fontSize: '12px', fontWeight: '600' }}>Current</span>
                      </div>
                    ) : (
                      <ArrowRight size={16} color='var(--border-dark)' />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </Overlay>
      )}

      {/* ===== CENTERED Agent Picker Modal ===== */}
      {showAgentPicker && (
        <Overlay onClose={() => { setShowAgentPicker(false); setSearchAgent(''); }}>
          <div style={{
            backgroundColor: 'var(--card-bg)', borderRadius: '16px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.25)', overflow: 'hidden'
          }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{assignee ? 'Reassign Agent' : 'Assign Agent'}</h3>
                <p style={{ fontSize: '12px', color: 'var(--text-lighter)', marginTop: '4px' }}>Select an agent from the {department.name} team</p>
              </div>
              <button onClick={() => { setShowAgentPicker(false); setSearchAgent(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)', padding: '4px', display: 'flex', borderRadius: '6px' }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Search */}
            <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', borderRadius: '10px', padding: '10px 14px', border: '1px solid var(--border-medium)' }}>
                <Search size={15} color='var(--text-lighter)' />
                <input
                  value={searchAgent} onChange={(e) => setSearchAgent(e.target.value)}
                  placeholder="Search agents..."
                  style={{ border: 'none', background: 'none', outline: 'none', fontSize: '13px', color: 'var(--text-main)', width: '100%' }}
                  autoFocus
                />
              </div>
            </div>

            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              {filteredAgents.map(agent => {
                const isCurrent = assignee && agent.id === assignee.id;
                return (
                  <div
                    key={agent.id}
                    onClick={() => !isCurrent && agent.status !== 'offline' && handleReassign(agent)}
                    style={{
                      padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      cursor: isCurrent || agent.status === 'offline' ? 'default' : 'pointer',
                      backgroundColor: isCurrent ? 'var(--bg-color)' : 'var(--card-bg)',
                      borderBottom: '1px solid var(--border-light)',
                      transition: 'background-color 0.15s',
                      opacity: agent.status === 'offline' ? 0.5 : 1,
                    }}
                    onMouseOver={(e) => { if (!isCurrent && agent.status !== 'offline') e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = isCurrent ? 'var(--bg-color)' : 'var(--card-bg)'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ position: 'relative' }}>
                        <div style={{
                          width: '36px', height: '36px', borderRadius: '50%',
                          backgroundColor: 'var(--semantic-info-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '12px', fontWeight: '700', color: 'var(--semantic-info-text)'
                        }}>
                          {agent.initials}
                        </div>
                        <div style={{
                          position: 'absolute', bottom: '-1px', right: '-1px',
                          width: '10px', height: '10px', borderRadius: '50%',
                          backgroundColor: statusColors[agent.status],
                          border: '2px solid var(--border-medium)'
                        }} />
                      </div>
                      <div>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>{agent.name}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{agent.role}</span>
                          {agent.ticketsInQueue > 0 && (
                            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)' }}>· {agent.ticketsInQueue} tickets</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div>
                      {isCurrent ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--semantic-success-text)', backgroundColor: 'var(--semantic-success-bg)', padding: '4px 10px', borderRadius: '6px' }}>
                          <Check size={14} /><span style={{ fontSize: '12px', fontWeight: '600' }}>Current</span>
                        </div>
                      ) : (
                        <span style={{ fontSize: '12px', color: statusColors[agent.status], fontWeight: '500', textTransform: 'capitalize' }}>{agent.status}</span>
                      )}
                    </div>
                  </div>
                );
              })}
              {filteredAgents.length === 0 && (
                <div style={{ padding: '32px', textAlign: 'center', color: 'var(--text-lighter)', fontSize: '13px' }}>No agents found</div>
              )}
            </div>
          </div>
        </Overlay>
      )}
    </>
  );
};

export default AssigneeCard;
