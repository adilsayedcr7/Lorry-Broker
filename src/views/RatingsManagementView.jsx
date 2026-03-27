import React, { useState, useMemo } from 'react';
import { Search, Star, MessageCircle, Navigation, Truck, Building, User, Filter, ArrowUpRight, ArrowDownRight } from 'lucide-react';

const TABS = [
  { id: 'CompanyToDriver', label: 'Company → Driver', icon: Building, targetIcon: User },
  { id: 'DriverToCompany', label: 'Driver → Company', icon: User, targetIcon: Building },
  { id: 'Transporter', label: 'Transporter Ratings', icon: Truck, targetIcon: Truck },
];

const mockReviews = [
  { id: 'REV-001', type: 'CompanyToDriver', from: 'Alpha Logistics', to: 'Ramesh Patel', rating: 5, comment: 'Excellent driver, reached destination 2 hours early and handled all docs properly.', date: '25 Mar 2026', tripId: 'TRP-9001' },
  { id: 'REV-002', type: 'CompanyToDriver', from: 'Reliance Retail', to: 'Vijay Nair', rating: 2, comment: 'Vehicle was unkempt, arrived late to pickup. Need better communication.', date: '24 Mar 2026', tripId: 'TRP-9012' },
  { id: 'REV-003', type: 'DriverToCompany', from: 'Suresh Kumar', to: 'Delhivery Hub', rating: 4, comment: 'Fast loading process, but paperwork took a while to clear at gate.', date: '25 Mar 2026', tripId: 'TRP-8804' },
  { id: 'REV-004', type: 'DriverToCompany', from: 'Amit Singh', to: 'Karan Freight', rating: 1, comment: 'Refused to pay advance detaining vehicle for 14 hours. Terrible behavior from staff.', date: '21 Mar 2026', tripId: 'TRP-8899' },
  { id: 'REV-005', type: 'Transporter', from: 'BlueDart Auth', to: 'TCI Supply', rating: 5, comment: 'Seamless handover at the transit hub. Vehicle condition was optimal.', date: '26 Mar 2026', tripId: 'TRP-7741' },
];

const StarRating = ({ rating }) => {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '2px' }}>
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={14} fill={i < rating ? 'var(--semantic-warning-text)' : 'transparent'} color={i < rating ? 'var(--semantic-warning-text)' : 'var(--border-dark)'} />
      ))}
    </div>
  );
};

const RatingsManagementView = () => {
  const [activeTab, setActiveTab] = useState('CompanyToDriver');
  const [searchQuery, setSearchQuery] = useState('');
  const [ratingFilter, setRatingFilter] = useState('All'); // 'All', 'Positive (4-5)', 'Negative (1-2)'

  const filteredReviews = useMemo(() => {
    return mockReviews.filter(rev => {
      if (rev.type !== activeTab) return false;
      
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return rev.from.toLowerCase().includes(q) || rev.to.toLowerCase().includes(q) || rev.tripId.toLowerCase().includes(q);
      }

      if (ratingFilter === 'Positive (4-5)') return rev.rating >= 4;
      if (ratingFilter === 'Negative (1-2)') return rev.rating <= 2;

      return true;
    });
  }, [activeTab, searchQuery, ratingFilter]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Star size={28} color="var(--semantic-warning-text)" fill="var(--semantic-warning-text)" /> Ratings Management
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Monitor trust and reliability across network participants based on post-trip reviews.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '16px' }}>
           <div style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', minWidth: '120px' }}>
             <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', margin: '0 0 4px 0' }}>Network Avg</p>
             <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>4.2</span>
                <span style={{ fontSize: '13px', color: 'var(--semantic-success-text)', display: 'flex', alignItems: 'center' }}><ArrowUpRight size={14}/> 0.1</span>
             </div>
           </div>
           
           <div style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: 'var(--semantic-error-bg)', border: '1px solid var(--semantic-error-bg)', minWidth: '120px' }}>
             <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)', textTransform: 'uppercase', margin: '0 0 4px 0' }}>Low Ratings (This Wk)</p>
             <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px' }}>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--semantic-error-text)' }}>14</span>
                <span style={{ fontSize: '13px', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'center' }}><ArrowUpRight size={14}/> 3</span>
             </div>
           </div>
        </div>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Tabs */}
        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const FromIcon = tab.icon;
            const ToIcon = tab.targetIcon;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 16px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: isActive ? '600' : '500',
                  color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)',
                  borderBottom: isActive ? `2px solid var(--primary-blue)` : '2px solid transparent',
                  transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '2px', opacity: isActive ? 1 : 0.6 }}>
                  <FromIcon size={14} />
                  <span style={{ margin: '0 2px' }}>→</span>
                  <ToIcon size={14} />
                </div>
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Filters */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ 
            position: 'relative', width: '300px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px',
            padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder="Search Entity, Trip ID..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={14}/> Rating:
            </span>
            {['All', 'Positive (4-5)', 'Negative (1-2)'].map(filter => (
              <button 
                key={filter} onClick={() => setRatingFilter(filter)}
                style={{
                  padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: ratingFilter === filter ? '600' : '500',
                  border: ratingFilter === filter ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                  backgroundColor: ratingFilter === filter ? 'var(--primary-light)' : 'var(--card-bg)',
                  color: ratingFilter === filter ? 'var(--primary-blue)' : 'var(--text-muted)',
                  cursor: 'pointer', transition: 'all 0.15s'
                }}
              >
                {filter}
              </button>
            ))}
          </div>

        </div>

        {/* Table */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
             <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', position: 'sticky', top: 0 }}>
               <tr>
                 <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', width: '25%' }}>Trip / Scope</th>
                 <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', width: '30%' }}>Participants (From → To)</th>
                 <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase', width: '45%' }}>Rating & Feedback</th>
               </tr>
             </thead>
             <tbody>
               {filteredReviews.map(rev => (
                 <tr key={rev.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                   
                   <td style={{ padding: '16px 24px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                       <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <Navigation size={14}/> {rev.tripId}
                       </span>
                       <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rev.date}</span>
                     </div>
                   </td>

                   <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                         <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reviewer</span>
                            <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>{rev.from}</span>
                         </div>
                         <div style={{ color: 'var(--text-lighter)' }}>→</div>
                         <div style={{ display: 'flex', flexDirection: 'column' }}>
                            <span style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Recipient</span>
                            <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{rev.to}</span>
                         </div>
                      </div>
                   </td>

                   <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                         <StarRating rating={rev.rating} />
                         <div style={{ backgroundColor: 'var(--bg-color)', padding: '10px 12px', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                            <MessageCircle size={14} color="var(--text-muted)" style={{ marginTop: '2px', flexShrink: 0 }} />
                            <span style={{ fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.4' }}>"{rev.comment}"</span>
                         </div>
                      </div>
                   </td>

                 </tr>
               ))}
               {filteredReviews.length === 0 && (
                 <tr>
                   <td colSpan={3} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                     No reviews found matching the current filters.
                   </td>
                 </tr>
               )}
             </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default RatingsManagementView;
