import React, { useState } from 'react';
import { Users, UserCircle2, ChevronDown, Check, Search, Headphones, DollarSign, Shield, Truck, Scale, X, ArrowRight } from 'lucide-react';
import { DetailCard } from './TicketDetailCards';

const DEPARTMENTS = [
  { id: 'support', name: 'Support', icon: Headphones, color: '#3b82f6', bg: '#eff6ff',
    agents: [
      { id: 1, name: 'Rahul Sharma', initials: 'RS', role: 'Support Executive', status: 'online', ticketsInQueue: 2 },
      { id: 2, name: 'Sneha Iyer', initials: 'SI', role: 'Support Executive', status: 'online', ticketsInQueue: 0 },
      { id: 3, name: 'Amit Joshi', initials: 'AJ', role: 'Senior Support Lead', status: 'away', ticketsInQueue: 1 },
    ]
  },
  { id: 'finance', name: 'Finance', icon: DollarSign, color: '#10b981', bg: '#ecfdf5',
    agents: [
      { id: 4, name: 'Priya Patel', initials: 'PP', role: 'Finance Executive', status: 'online', ticketsInQueue: 0 },
      { id: 5, name: 'Vikram Reddy', initials: 'VR', role: 'Finance Analyst', status: 'online', ticketsInQueue: 3 },
      { id: 6, name: 'Meera Nair', initials: 'MN', role: 'Finance Manager', status: 'offline', ticketsInQueue: 0 },
    ]
  },
  { id: 'kyc', name: 'KYC / Compliance', icon: Shield, color: '#8b5cf6', bg: '#ede9fe',
    agents: [
      { id: 7, name: 'John Doe', initials: 'JD', role: 'KYC Analyst', status: 'online', ticketsInQueue: 1 },
      { id: 8, name: 'Anita Rao', initials: 'AR', role: 'Compliance Officer', status: 'online', ticketsInQueue: 0 },
      { id: 9, name: 'Suresh Kumar', initials: 'SK', role: 'KYC Agent', status: 'away', ticketsInQueue: 2 },
    ]
  },
  { id: 'operations', name: 'Operations', icon: Truck, color: '#f59e0b', bg: '#fffbeb',
    agents: [
      { id: 10, name: 'Karan Malhotra', initials: 'KM', role: 'Ops Coordinator', status: 'online', ticketsInQueue: 1 },
      { id: 11, name: 'Divya Menon', initials: 'DM', role: 'Ops Executive', status: 'online', ticketsInQueue: 0 },
    ]
  },
  { id: 'legal', name: 'Legal', icon: Scale, color: '#ef4444', bg: '#fef2f2',
    agents: [
      { id: 12, name: 'Adv. Rohan Saxena', initials: 'RS', role: 'Legal Advisor', status: 'online', ticketsInQueue: 0 },
      { id: 13, name: 'Adv. Neha Gupta', initials: 'NG', role: 'Legal Counsel', status: 'away', ticketsInQueue: 1 },
    ]
  },
];

const statusColors = { online: '#10b981', away: '#f59e0b', offline: '#94a3b8' };

const autoAssign = (dept) => {
  const online = dept.agents.filter(a => a.status === 'online').sort((a, b) => a.ticketsInQueue - b.ticketsInQueue);
  return online.length > 0 ? online[0] : dept.agents[0];
};

const dispatchAudit = (message, tag, tagColor = '#3b82f6') => {
  window.dispatchEvent(new CustomEvent('addTicketAudit', {
    detail: { message, tag, tagColor, user: 'Admin', color: tagColor, bg: tagColor + '15' }
  }));
};

/* Shared overlay backdrop */
const Overlay = ({ children, onClose }) => (
  <div
    onClick={onClose}
    style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.5)', backdropFilter: 'blur(4px)',
      zIndex: 9998, display: 'flex', alignItems: 'center', justifyContent: 'center',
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
    const agent = autoAssign(dept);
    setAssignee(agent);
    setShowDeptPicker(false);
    dispatchAudit(`Routed from ${previousDept} → ${dept.name} Department`, 'Routed', '#8b5cf6');
    dispatchAudit(`Auto-assigned to ${agent.name} (${dept.name})`, 'Assigned', '#3b82f6');
  };

  const handleReassign = (agent) => {
    const prev = assignee.name;
    setAssignee(agent);
    setShowAgentPicker(false);
    setSearchAgent('');
    dispatchAudit(`Reassigned from ${prev} → ${agent.name}`, 'Reassigned', '#f59e0b');
  };

  const DeptIcon = department.icon;
  const onlineCount = department.agents.filter(a => a.status === 'online').length;

  const filteredAgents = department.agents.filter(
    a => a.name.toLowerCase().includes(searchAgent.toLowerCase()) || a.role.toLowerCase().includes(searchAgent.toLowerCase())
  );

  return (
    <>
      <DetailCard icon={Users} iconBg="#ede9fe" iconColor="#7c3aed" title="Assignee">
        <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Department / Group */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>DEPARTMENT</span>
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
                  <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                    {department.agents.length} agents · <span style={{ color: '#10b981' }}>{onlineCount} online</span>
                  </span>
                </div>
              </div>
              <button 
                onClick={() => { setShowDeptPicker(true); setShowAgentPicker(false); }}
                style={{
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
                <div style={{ position: 'relative' }}>
                  <div style={{ 
                    width: '36px', height: '36px', borderRadius: '50%', 
                    backgroundColor: '#dbeafe', 
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '13px', fontWeight: '700', color: '#3b82f6'
                  }}>
                    {assignee.initials}
                  </div>
                  <div style={{
                    position: 'absolute', bottom: '-1px', right: '-1px',
                    width: '10px', height: '10px', borderRadius: '50%',
                    backgroundColor: statusColors[assignee.status],
                    border: '2px solid white'
                  }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{assignee.name}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '12px', color: '#94a3b8' }}>{assignee.role}</span>
                    {assignee.ticketsInQueue > 0 && (
                      <span style={{
                        fontSize: '10px', fontWeight: '600', color: '#f59e0b',
                        backgroundColor: '#fffbeb', padding: '1px 6px', borderRadius: '8px', border: '1px solid #fde68a'
                      }}>
                        {assignee.ticketsInQueue} in queue
                      </span>
                    )}
                  </div>
                </div>
              </div>
              <button 
                onClick={() => { setShowAgentPicker(true); setShowDeptPicker(false); setSearchAgent(''); }}
                style={{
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

      {/* ===== CENTERED Department Picker Modal ===== */}
      {showDeptPicker && (
        <Overlay onClose={() => setShowDeptPicker(false)}>
          <div style={{
            backgroundColor: 'white', borderRadius: '16px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.25)', overflow: 'hidden'
          }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Route to Department</h3>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>Select the department to handle this ticket</p>
              </div>
              <button onClick={() => setShowDeptPicker(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '4px', display: 'flex', borderRadius: '6px' }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; }}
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
                    onClick={() => !isActive && handleChangeDept(dept)}
                    style={{
                      padding: '14px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      cursor: isActive ? 'default' : 'pointer',
                      backgroundColor: isActive ? '#fafbfe' : 'white',
                      borderBottom: '1px solid var(--border-light)',
                      transition: 'background-color 0.15s'
                    }}
                    onMouseOver={(e) => { if (!isActive) e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = isActive ? '#fafbfe' : 'white'; }}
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
                        <span style={{ fontSize: '12px', color: '#94a3b8' }}>
                          {dept.agents.length} agents · {deptOnline} online
                        </span>
                      </div>
                    </div>
                    {isActive ? (
                      <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981', backgroundColor: '#ecfdf5', padding: '4px 10px', borderRadius: '6px' }}>
                        <Check size={14} />
                        <span style={{ fontSize: '12px', fontWeight: '600' }}>Current</span>
                      </div>
                    ) : (
                      <ArrowRight size={16} color="#cbd5e1" />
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
            backgroundColor: 'white', borderRadius: '16px',
            boxShadow: '0 25px 60px rgba(0,0,0,0.25)', overflow: 'hidden'
          }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Reassign Agent</h3>
                <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>Select an agent from the {department.name} team</p>
              </div>
              <button onClick={() => { setShowAgentPicker(false); setSearchAgent(''); }} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: '4px', display: 'flex', borderRadius: '6px' }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f1f5f9'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Search */}
            <div style={{ padding: '12px 24px', borderBottom: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: '#f8fafc', borderRadius: '10px', padding: '10px 14px', border: '1px solid #e2e8f0' }}>
                <Search size={15} color="#94a3b8" />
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
                const isCurrent = agent.id === assignee.id;
                return (
                  <div
                    key={agent.id}
                    onClick={() => !isCurrent && agent.status !== 'offline' && handleReassign(agent)}
                    style={{
                      padding: '12px 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                      cursor: isCurrent || agent.status === 'offline' ? 'default' : 'pointer',
                      backgroundColor: isCurrent ? '#fafbfe' : 'white',
                      borderBottom: '1px solid var(--border-light)',
                      transition: 'background-color 0.15s',
                      opacity: agent.status === 'offline' ? 0.5 : 1,
                    }}
                    onMouseOver={(e) => { if (!isCurrent && agent.status !== 'offline') e.currentTarget.style.backgroundColor = '#f8fafc'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = isCurrent ? '#fafbfe' : 'white'; }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ position: 'relative' }}>
                        <div style={{
                          width: '36px', height: '36px', borderRadius: '50%',
                          backgroundColor: '#dbeafe', display: 'flex', alignItems: 'center', justifyContent: 'center',
                          fontSize: '12px', fontWeight: '700', color: '#3b82f6'
                        }}>
                          {agent.initials}
                        </div>
                        <div style={{
                          position: 'absolute', bottom: '-1px', right: '-1px',
                          width: '10px', height: '10px', borderRadius: '50%',
                          backgroundColor: statusColors[agent.status],
                          border: '2px solid white'
                        }} />
                      </div>
                      <div>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>{agent.name}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '12px', color: '#94a3b8' }}>{agent.role}</span>
                          {agent.ticketsInQueue > 0 && (
                            <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8' }}>· {agent.ticketsInQueue} tickets</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div>
                      {isCurrent ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#10b981', backgroundColor: '#ecfdf5', padding: '4px 10px', borderRadius: '6px' }}>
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
                <div style={{ padding: '32px', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }}>No agents found</div>
              )}
            </div>
          </div>
        </Overlay>
      )}
    </>
  );
};

export default AssigneeCard;
