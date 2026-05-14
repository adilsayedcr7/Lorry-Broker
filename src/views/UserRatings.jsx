import React, { useState } from 'react';
import { Star, MessageSquare, Clock, MapPin, Search } from 'lucide-react';

const INITIAL_REVIEWS = [
  { id: 'REV-01', tripId: 'TRP-9021', target: 'Express Logistics', rating: 5, date: 'Oct 14, 2025', comment: 'Excellent service, delivered on time without any hassle.', route: 'Mumbai → Delhi' },
  { id: 'REV-02', tripId: 'TRP-8842', target: 'Southern Freight', rating: 4, date: 'Oct 01, 2025', comment: 'Good overall, slight delay at pickup point.', route: 'Bangalore → Chennai' }
];

const UserRatings = ({ userRole }) => {
  const isCompany = userRole === 'company';
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ backgroundColor: 'var(--card-bg)', padding: '24px 32px', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>Ratings & Reviews</h1>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Review past trips and rate your {isCompany ? 'transporters and drivers' : 'companies'}.</p>
      </div>

      <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', gap: '16px' }}>
            <button style={{ padding: '8px 16px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600' }}>Past Reviews</button>
            <button style={{ padding: '8px 16px', backgroundColor: 'transparent', color: 'var(--text-muted)', border: 'none', borderRadius: '8px', fontSize: '13px', fontWeight: '600' }}>Pending (0)</button>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 12px', width: '260px' }}>
            <Search size={16} color="var(--text-lighter)" />
            <input type="text" placeholder="Search trips or names..." style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px', color: 'var(--text-main)' }} />
          </div>
        </div>

        <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '20px' }}>
            {reviews.map(rev => (
              <div key={rev.id} style={{ padding: '24px', border: '1px solid var(--border-medium)', borderRadius: '16px', backgroundColor: 'var(--card-bg)', boxShadow: 'var(--shadow-sm)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>{rev.target}</div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                      {[1,2,3,4,5].map(star => (
                        <Star key={star} size={16} fill={star <= rev.rating ? '#F59E0B' : 'none'} color={star <= rev.rating ? '#F59E0B' : 'var(--text-lighter)'} />
                      ))}
                    </div>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{rev.date}</div>
                </div>

                <div style={{ padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-light)', marginBottom: '16px' }}>
                  <div style={{ fontSize: '14px', color: 'var(--text-main)', fontStyle: 'italic', display: 'flex', gap: '10px' }}>
                    <MessageSquare size={16} color="var(--primary-blue)" style={{ flexShrink: 0, marginTop: '2px' }} />
                    "{rev.comment}"
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>
                  <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>{rev.tripId}</span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={14}/> {rev.route}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserRatings;
