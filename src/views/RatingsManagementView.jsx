import React, { useState, useMemo } from 'react';
import { Search, Star, MessageSquare, AlertCircle, EyeOff, CheckCircle2, TrendingUp, Filter, Download, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TABS = [
  { id: 'co_to_driver', label: 'Company → Driver' },
  { id: 'driver_to_co', label: 'Driver → Company' },
  { id: 'transporter', label: 'Transporter Ratings' },
  { id: 'all', label: 'All Ratings' },
];

const mockReviews = (() => {
  const data = [];
  const entitiesCo = ['Alpha Logistics', 'Karan Transport', 'Delhivery Hub', 'BlueDart Express'];
  const entitiesDr = ['Vijay Nair', 'Suresh Kumar', 'Amit Singh', 'Ramesh Patel'];
  const entitiesTr = ['Safe Express', 'Fast Movers Logistics'];
  
  const fbBad = ['Very rude driver, demanded extra cash.', 'Late by 6 hours.', 'Vehicle was in terrible condition.', 'Unprofessional behavior at loading site.'];
  const fbGood = ['Excellent service, on time.', 'Very professional.', 'Delivered safely without issues.'];

  for (let i = 0; i < 48; i++) {
    const isBad = i % 4 === 0;
    const tabState = i % 3; // 0: co->dr, 1: dr->co, 2: tr
    
    let reviewer = '', reviewed = '';
    let dir = '';

    if (tabState === 0) {
       reviewer = entitiesCo[i % entitiesCo.length];
       reviewed = entitiesDr[i % entitiesDr.length];
       dir = 'co_to_driver';
    } else if (tabState === 1) {
       reviewer = entitiesDr[i % entitiesDr.length];
       reviewed = entitiesCo[i % entitiesCo.length];
       dir = 'driver_to_co';
    } else {
       reviewer = entitiesCo[i % entitiesCo.length];
       reviewed = entitiesTr[i % entitiesTr.length];
       dir = 'transporter';
    }

    data.push({
      id: `REV-${1000 + i}`,
      direction: dir,
      reviewerName: reviewer,
      reviewedName: reviewed,
      rating: isBad ? (1 + (i%2)) : (4 + (i%2)), // 1-2 or 4-5
      feedback: isBad ? fbBad[i % fbBad.length] : fbGood[i % fbGood.length],
      tripId: `TRP-8${100+i}`,
      date: `1${4 + (i % 5)} Mar 2026`,
      status: isBad && i % 3 === 0 ? 'Flagged' : (isBad && i % 4 === 0 ? 'Hidden' : 'Active'),
      flagReason: isBad && i % 3 === 0 ? 'Offensive Language' : null
    });
  }
  return data;
})();

const renderStars = (rating) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={14} fill={i < rating ? 'var(--semantic-warning-text)' : 'transparent'} color={i < rating ? 'var(--semantic-warning-text)' : 'var(--border-medium)'} />
      ))}
      <span style={{ fontSize: '13px', fontWeight: '700', marginLeft: '6px', color: 'var(--text-main)' }}>{rating}.0</span>
    </div>
  );
};

const renderModerationBadge = (status) => {
  let bg = 'var(--bg-color)', color = 'var(--text-muted)';
  if (status === 'Active') { bg = 'var(--semantic-success-bg)'; color = 'var(--semantic-success-text)'; }
  if (status === 'Flagged') { bg = 'var(--semantic-warning-bg)'; color = 'var(--semantic-warning-text)'; }
  if (status === 'Hidden') { bg = 'var(--semantic-error-bg)'; color = 'var(--semantic-error-text)'; }

  return (
    <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: bg, color: color, display: 'inline-block' }}>
      {status}
    </span>
  );
};

const RatingsManagementView = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('co_to_driver');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = useMemo(() => {
    return mockReviews.filter(item => {
      if (activeTab !== 'all' && item.direction !== activeTab) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return item.reviewerName.toLowerCase().includes(q) || item.reviewedName.toLowerCase().includes(q) || item.id.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeTab, searchQuery]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header & Global KPIs */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', gap: '20px', flexShrink: 0
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
           <div>
             <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
               <Star size={28} color="var(--semantic-warning-text)" fill="var(--semantic-warning-text)" /> Ratings Management
             </h1>
             <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
               Monitor and moderate platform-wide reputation workflows.
             </p>
           </div>
           <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Download size={16}/> Export Report
           </button>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { label: 'Platform Average', val: '4.2', icon: Star, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
            { label: 'Total Reviews', val: '12,450', icon: MessageSquare, color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
            { label: 'New Reviews Today', val: '84', icon: TrendingUp, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
            { label: 'Negative (1-2★) This Month', val: '142', icon: AlertCircle, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
          ].map((k) => (
             <div key={k.label} style={{ padding: '16px', borderRadius: '12px', backgroundColor: k.bg, border: `1px solid ${k.bg}`, display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minWidth: '200px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <span style={{ fontSize: '12px', fontWeight: '600', color: k.color, textTransform: 'uppercase' }}>{k.label}</span>
                   <k.icon size={16} color={k.color} />
                </div>
                <span style={{ fontSize: '28px', fontWeight: '700', color: k.color }}>{k.val}</span>
             </div>
          ))}
        </div>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Navigation Tabs */}
        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id} onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 16px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: isActive ? '600' : '500',
                  color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)',
                  borderBottom: isActive ? `2px solid var(--primary-blue)` : '2px solid transparent',
                  transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', backgroundColor: 'var(--bg-color)' }}>
          <div style={{ 
            position: 'relative', width: '260px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder="Search Entity or ID..."
              value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
             <option>All Star Ratings</option>
             <option>★ 1-2 Stars (Negative)</option>
             <option>★ 4-5 Stars (Positive)</option>
          </select>
          <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
             <option>Moderation: All</option>
             <option>Flagged / Hidden Only</option>
          </select>
          <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
             <option>With Written Feedback Only</option>
          </select>
          
          <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--card-bg)', cursor: 'pointer' }}>
             <Filter size={14}/> Reset
          </button>
        </div>

        {/* Review Table */}
        <div style={{ flex: 1, overflow: 'auto' }}>
           <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
             <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', position: 'sticky', top: 0, zIndex: 10 }}>
               <tr>
                 <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Review ID</th>
                 <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', minWidth: '220px' }}>Direction</th>
                 <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Rating</th>
                 <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Feedback</th>
                 <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Trip Date Context</th>
                 <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</th>
                 <th style={{ padding: '16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action</th>
               </tr>
             </thead>
             <tbody>
               {filteredData.map((row) => (
                 <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                   <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{row.id}</td>
                   
                   <td style={{ padding: '16px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span onClick={() => navigate(`/admin/ratings-management/entity`)} style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>{row.reviewerName}</span>
                        <ArrowRight size={14} color="var(--text-muted)" />
                        <span onClick={() => navigate(`/admin/ratings-management/entity`)} style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>{row.reviewedName}</span>
                     </div>
                   </td>

                   <td style={{ padding: '16px' }}>{renderStars(row.rating)}</td>

                   <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)', maxWidth: '300px' }}>
                      <span style={{ display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden', fontStyle: row.status === 'Hidden' ? 'italic' : 'normal' }}>
                         {row.status === 'Hidden' ? '[ This review was hidden by Moderation ]' : `"${row.feedback}"`}
                      </span>
                   </td>

                   <td style={{ padding: '16px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--primary-blue)', cursor: 'pointer', fontWeight: '600', display: 'block' }}>{row.tripId}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{row.date}</span>
                   </td>

                   <td style={{ padding: '16px' }}>
                      {renderModerationBadge(row.status)}
                      {row.flagReason && <span style={{ fontSize: '10px', color: 'var(--semantic-warning-text)', display: 'block', marginTop: '4px', fontWeight: '600', textTransform: 'uppercase' }}>{row.flagReason}</span>}
                   </td>

                   <td style={{ padding: '16px', textAlign: 'center' }}>
                      <button onClick={() => navigate(`/admin/ratings-management/detail`)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>
                        Moderation View
                      </button>
                   </td>
                 </tr>
               ))}
             </tbody>
           </table>
        </div>

      </div>
    </div>
  );
};

export default RatingsManagementView;
