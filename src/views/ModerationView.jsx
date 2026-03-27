import React, { useState, useMemo } from 'react';
import { Search, ShieldAlert, AlertOctagon, History, EyeOff, Edit3, CheckCircle, Flag, MessageSquare } from 'lucide-react';

const mockFlagged = [
  { id: 'FLG-1021', reviewId: 'REV-088', reporter: 'Vijay Nair (Driver)', text: 'The company staff at the dock demanded bribes before unloading. Complete garbage behavior from everyone involved.', reason: 'Defamation / Unverified Accusations', date: '26 Mar 2026', status: 'Pending' },
  { id: 'FLG-1022', reviewId: 'REV-094', reporter: 'Amit Singh (Driver)', text: 'Very bad. Very bad. Very bad. Give me 500 rupees extra. My number is 9876543210 call me.', reason: 'Spam / Personal Information', date: '25 Mar 2026', status: 'Pending' },
  { id: 'FLG-1023', reviewId: 'REV-101', reporter: 'System (Auto-filter)', text: 'What the f*** is wrong with these guys. Terrible service.', reason: 'Profanity Detected', date: '25 Mar 2026', status: 'Pending' },
];

const mockResolved = [
  { id: 'FLG-0990', reviewId: 'REV-011', reporter: 'Delhivery Hub', text: '[Hidden due to policy violation]', reason: 'Hate Speech', date: '20 Mar 2026', status: 'Hidden', actionBy: 'Admin (Priya)' },
  { id: 'FLG-0991', reviewId: 'REV-014', reporter: 'System (Auto-filter)', text: 'They are very bad. [Redacted phone number]', reason: 'Personal Information', date: '19 Mar 2026', status: 'Edited', actionBy: 'Admin (Ramesh)' },
  { id: 'FLG-0992', reviewId: 'REV-022', reporter: 'Karan Freight', text: 'Vehicle was delayed by 3 hours due to traffic.', reason: 'False Flag / Spam Flagging', date: '18 Mar 2026', status: 'Ignored', actionBy: 'Admin (Priya)' },
];

const ModerationView = () => {
  const [activeTab, setActiveTab] = useState('Flagged');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFlag, setSelectedFlag] = useState(null);

  const listData = activeTab === 'Flagged' ? mockFlagged : mockResolved;

  const filteredData = useMemo(() => {
    return listData.filter(item => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return item.reviewId.toLowerCase().includes(q) || item.reporter.toLowerCase().includes(q);
      }
      return true;
    });
  }, [listData, searchQuery]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldAlert size={28} color="var(--semantic-error-text)" /> Review Moderation
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Audit flagged feedback, enforce community guidelines, and edit or hide offending content.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <div style={{ padding: '10px 16px', borderRadius: '10px', backgroundColor: 'var(--semantic-error-bg)', border: '1px solid var(--semantic-error-bg)', display: 'flex', alignItems: 'center', gap: '12px' }}>
             <AlertOctagon size={20} color="var(--semantic-error-text)" />
             <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)', textTransform: 'uppercase' }}>Action Required</span>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--semantic-error-text)', lineHeight: 1 }}>{mockFlagged.length}</span>
             </div>
          </div>
        </div>
      </div>

      {/* Main Split Interface */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>
        
        {/* Left Pane - List */}
        <div style={{
          width: '400px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
          boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden', flexShrink: 0
        }}>
          {/* Tabs */}
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)' }}>
             <button
               onClick={() => { setActiveTab('Flagged'); setSelectedFlag(null); }}
               style={{
                 flex: 1, padding: '16px', border: 'none', background: 'none', cursor: 'pointer',
                 fontSize: '13px', fontWeight: activeTab === 'Flagged' ? '600' : '500',
                 color: activeTab === 'Flagged' ? 'var(--semantic-error-text)' : 'var(--text-muted)',
                 borderBottom: activeTab === 'Flagged' ? `2px solid var(--semantic-error-text)` : '2px solid transparent',
                 display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px'
               }}
             >
               <Flag size={14}/> Flagged Queue
             </button>
             <button
               onClick={() => { setActiveTab('Resolved'); setSelectedFlag(null); }}
               style={{
                 flex: 1, padding: '16px', border: 'none', background: 'none', cursor: 'pointer',
                 fontSize: '13px', fontWeight: activeTab === 'Resolved' ? '600' : '500',
                 color: activeTab === 'Resolved' ? 'var(--primary-blue)' : 'var(--text-muted)',
                 borderBottom: activeTab === 'Resolved' ? `2px solid var(--primary-blue)` : '2px solid transparent',
                 display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '6px'
               }}
             >
               <History size={14}/> Resolution Logs
             </button>
          </div>

          {/* Search */}
          <div style={{ padding: '12px', borderBottom: '1px solid var(--border-light)' }}>
            <div style={{ 
              position: 'relative', display: 'flex', alignItems: 'center',
              backgroundColor: 'var(--bg-color)', borderRadius: '8px', padding: '8px 12px'
            }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" placeholder="Search Reporter or ID..."
                value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
              />
            </div>
          </div>

          {/* List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {filteredData.map(item => (
              <div 
                key={item.id}
                onClick={() => setSelectedFlag(item)}
                style={{
                  padding: '16px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.15s',
                  backgroundColor: selectedFlag?.id === item.id ? (activeTab==='Flagged'?'var(--semantic-error-bg)':'var(--semantic-info-bg)') : 'var(--card-bg)',
                  border: selectedFlag?.id === item.id ? `1px solid ${activeTab==='Flagged'?'var(--semantic-error-text)':'var(--primary-blue)'}` : '1px solid var(--border-medium)',
                  boxShadow: selectedFlag?.id === item.id ? 'var(--shadow-sm)' : 'none'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    {activeTab === 'Flagged' ? <AlertOctagon size={14} color="var(--semantic-error-text)"/> : <CheckCircle size={14} color="var(--primary-blue)"/>} {item.id}
                  </span>
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{item.date}</span>
                </div>
                
                <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>
                  Reported: <span style={{ color: '#8b5cf6' }}>{item.reason}</span>
                </div>
                
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {item.text}
                </p>
              </div>
            ))}
            {filteredData.length === 0 && (
              <div style={{ textAlign: 'center', padding: '24px 12px', color: 'var(--text-muted)', fontSize: '13px' }}>
                No flagged reviews found.
              </div>
            )}
          </div>
        </div>

        {/* Right Pane - Detail View */}
        <div style={{
          flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
          boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          {selectedFlag ? (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              
              <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                    <div>
                      <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Review {selectedFlag.reviewId}</h2>
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Reported by: <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{selectedFlag.reporter}</span> on {selectedFlag.date}</p>
                    </div>
                    {activeTab === 'Resolved' && (
                      <span style={{ padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-medium)' }}>
                        Status: <span style={{ color: selectedFlag.status === 'Hidden' ? 'var(--semantic-error-text)' : 'var(--primary-blue)' }}>{selectedFlag.status}</span>
                      </span>
                    )}
                 </div>

                 <div style={{ padding: '12px 16px', backgroundColor: 'var(--semantic-error-bg)', borderLeft: '4px solid var(--semantic-error-text)', borderRadius: '4px 8px 8px 4px' }}>
                    <p style={{ fontSize: '11px', fontWeight: '700', color: 'var(--semantic-error-text)', textTransform: 'uppercase', margin: '0 0 4px 0' }}>Flag Reason</p>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--semantic-error-text)', margin: 0 }}>{selectedFlag.reason}</p>
                 </div>
              </div>

              <div style={{ padding: '24px', flex: 1, overflowY: 'auto' }}>
                 <p style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', margin: '0 0 12px 0' }}>Review Content</p>
                 <div style={{ padding: '20px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-medium)', position: 'relative' }}>
                    <MessageSquare size={24} color='var(--border-medium)' style={{ position: 'absolute', top: '16px', right: '16px' }} />
                    <p style={{ fontSize: '15px', color: 'var(--text-main)', margin: 0, lineHeight: 1.6 }}>"{selectedFlag.text}"</p>
                 </div>
                 
                 {activeTab === 'Resolved' && (
                   <div style={{ marginTop: '24px', paddingTop: '24px', borderTop: '1px solid var(--border-light)' }}>
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Action taken by: <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{selectedFlag.actionBy}</span></p>
                   </div>
                 )}
              </div>

              {activeTab === 'Flagged' && (
                <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                   <button style={{ padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}>
                     <CheckCircle size={16} /> Ignore (Safe)
                   </button>
                   <button style={{ padding: '10px 16px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}>
                     <Edit3 size={16} /> Edit / Redact
                   </button>
                   <button style={{ padding: '10px 16px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--semantic-error-text)', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '6px' }}>
                     <EyeOff size={16} /> Hide Review
                   </button>
                </div>
              )}

            </div>
          ) : (
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              <ShieldAlert size={48} color="var(--border-medium)" style={{ marginBottom: '16px' }} />
              <p style={{ fontSize: '14px', fontWeight: '500' }}>Select a review from the sidebar to view details and take action.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ModerationView;
