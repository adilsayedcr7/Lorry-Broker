import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Star, ShieldCheck, Truck, MapPin, Clock, Phone, CheckCircle2, XCircle, Users, Navigation, ChevronRight } from 'lucide-react';

// Mock driver request data — keyed by load ID
const MOCK_REQUESTS = {
  'L-1001': [
    { id: 'R-001', driverName: 'Rajesh Kumar', company: 'KK Transport', avatar: 'RK', phone: '+91 98765 43210', rating: 4.8, trips: 142, verified: true, vehicleType: 'Tata 407', capacity: '4T', bidAmount: 12500, bidType: 'accepted_price', requestedAt: '25 min ago', status: 'pending' },
    { id: 'R-002', driverName: 'Mohammed Salim', company: 'Gulf Line Logistics', avatar: 'MS', phone: '+91 87654 32109', rating: 4.5, trips: 89, verified: true, vehicleType: 'Eicher Pro 1110', capacity: '5T', bidAmount: 11800, bidType: 'custom_bid', requestedAt: '1h ago', status: 'pending' },
    { id: 'R-003', driverName: 'Suresh Nair', company: 'Independent', avatar: 'SN', phone: '+91 76543 21098', rating: 4.2, trips: 54, verified: false, vehicleType: 'Ashok Leyland Dost', capacity: '3.5T', bidAmount: 12500, bidType: 'accepted_price', requestedAt: '2h ago', status: 'pending' },
  ],
  'L-1002': [
    { id: 'R-004', driverName: 'Vijay Menon', company: 'Bharat Carriers', avatar: 'VM', phone: '+91 65432 10987', rating: 4.9, trips: 210, verified: true, vehicleType: 'Tata Ultra T.7', capacity: '7T', bidAmount: 17200, bidType: 'custom_bid', requestedAt: '45 min ago', status: 'pending' },
    { id: 'R-005', driverName: 'Anil Prasad', company: 'Independent', avatar: 'AP', phone: '+91 54321 09876', rating: 3.9, trips: 32, verified: false, vehicleType: 'Mahindra Bolero Pickup', capacity: '1.5T', bidAmount: 18000, bidType: 'accepted_price', requestedAt: '3h ago', status: 'pending' },
  ],
  'L-1003': [
    { id: 'R-006', driverName: 'Thomas Chacko', company: 'Cold Chain Express', avatar: 'TC', phone: '+91 43210 98765', rating: 4.7, trips: 178, verified: true, vehicleType: 'Tata Ace Reefer', capacity: '1.5T', bidAmount: 9000, bidType: 'custom_bid', requestedAt: '10 min ago', status: 'pending' },
  ],
  'L-1004': [],
};

export const getRequestCount = (loadId) => {
  return (MOCK_REQUESTS[loadId] || []).filter(r => r.status === 'pending').length;
};

const LoadRequestsDrawer = ({ isOpen, onClose, load, onAcceptDriver }) => {
  const [requests, setRequests] = useState([]);
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => setIsDark(document.documentElement.classList.contains('dark')));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (load) {
      setRequests(MOCK_REQUESTS[load.id] || []);
    }
  }, [load]);

  if (!isOpen || !load) return null;

  const pendingRequests = requests.filter(r => r.status === 'pending');
  const handledRequests = requests.filter(r => r.status !== 'pending');

  const handleAccept = (requestId) => {
    setRequests(prev => prev.map(r => 
      r.id === requestId 
        ? { ...r, status: 'accepted' } 
        : r.status === 'pending' ? { ...r, status: 'rejected' } : r
    ));
    const acceptedReq = requests.find(r => r.id === requestId);
    if (onAcceptDriver && acceptedReq) {
      onAcceptDriver(load.id, acceptedReq.driverName, acceptedReq.vehicleType);
    }
  };

  const handleReject = (requestId) => {
    setRequests(prev => prev.map(r => r.id === requestId ? { ...r, status: 'rejected' } : r));
  };

  const StatusBadge = ({ status }) => {
    if (status === 'accepted') return <span style={{ fontSize: '11px', fontWeight: '700', padding: '4px 10px', borderRadius: '20px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={12} /> Accepted</span>;
    if (status === 'rejected') return <span style={{ fontSize: '11px', fontWeight: '700', padding: '4px 10px', borderRadius: '20px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'center', gap: '4px' }}><XCircle size={12} /> Declined</span>;
    return null;
  };

  const modalContent = (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)', zIndex: 10000, transition: 'opacity 0.3s' }} />

      {/* Drawer Panel */}
      <div style={{ 
        position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '520px',
        backgroundColor: 'var(--bg-color)', zIndex: 10001, boxShadow: '-4px 0 24px rgba(0,0,0,0.15)',
        display: 'flex', flexDirection: 'column',
        animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>

        {/* ─── Header ─── */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--card-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Load Requests</div>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {load.origin} <Navigation size={14} color="var(--text-lighter)" /> {load.destination}
            </h2>
            <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontWeight: '600' }}>{load.id}</span>
              <span>·</span>
              <span>₹{load.price?.toLocaleString('en-IN')}</span>
              <span>·</span>
              <span>{load.containerType} · {load.weight}T</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'var(--bg-color)', border: 'none', padding: '8px', borderRadius: '50%', cursor: 'pointer', display: 'flex', flexShrink: 0, marginTop: '4px' }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}>
            <X size={18} color="var(--text-muted)" />
          </button>
        </div>

        {/* ─── Summary Strip ─── */}
        <div style={{ padding: '12px 24px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', color: pendingRequests.length > 0 ? 'var(--primary-blue)' : 'var(--text-muted)' }}>
            <Users size={15} />
            {pendingRequests.length} pending
          </div>
          {handledRequests.filter(r => r.status === 'accepted').length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', color: 'var(--semantic-success-text)' }}>
              <CheckCircle2 size={15} />
              {handledRequests.filter(r => r.status === 'accepted').length} accepted
            </div>
          )}
          {handledRequests.filter(r => r.status === 'rejected').length > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', color: 'var(--text-lighter)' }}>
              <XCircle size={15} />
              {handledRequests.filter(r => r.status === 'rejected').length} declined
            </div>
          )}
        </div>

        {/* ─── Request Cards ─── */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
          {requests.length === 0 ? (
            /* Empty State */
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '40px 20px', gap: '16px' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: '2px dashed var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Users size={28} color="var(--text-lighter)" />
              </div>
              <div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>No requests yet</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>
                  Once drivers request this load, they'll appear here for your review.
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Pending Requests */}
              {pendingRequests.length > 0 && (
                <>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    Pending Review ({pendingRequests.length})
                  </div>
                  {pendingRequests.map(req => (
                    <div key={req.id} style={{ 
                      backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)',
                      overflow: 'hidden', transition: 'box-shadow 0.2s'
                    }}
                    onMouseOver={e => e.currentTarget.style.boxShadow = 'var(--shadow-md)'}
                    onMouseOut={e => e.currentTarget.style.boxShadow = 'none'}
                    >
                      {/* Driver Info */}
                      <div style={{ padding: '16px 20px', display: 'flex', gap: '14px' }}>
                        {/* Avatar */}
                        <div style={{ width: '44px', height: '44px', borderRadius: '12px', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '15px', fontWeight: '700', flexShrink: 0 }}>
                          {req.avatar}
                        </div>

                        {/* Details */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                            <div>
                              <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                                {req.driverName}
                                {req.verified && <ShieldCheck size={14} color="var(--semantic-success-text)" />}
                              </div>
                              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '1px' }}>{req.company}</div>
                            </div>
                            {/* Bid Price */}
                            <div style={{ textAlign: 'right', flexShrink: 0 }}>
                              <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)' }}>₹{req.bidAmount.toLocaleString('en-IN')}</div>
                              <div style={{ fontSize: '10px', color: req.bidType === 'custom_bid' ? 'var(--semantic-warning-text)' : 'var(--semantic-success-text)', fontWeight: '600' }}>
                                {req.bidType === 'custom_bid' ? 'Custom bid' : 'Posted price'}
                              </div>
                            </div>
                          </div>

                          {/* Meta row */}
                          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '8px' }}>
                            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--bg-color)', padding: '3px 8px', borderRadius: '6px' }}>
                              <Star size={11} color="#F59E0B" fill="#F59E0B" /> {req.rating} · {req.trips} trips
                            </span>
                            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--bg-color)', padding: '3px 8px', borderRadius: '6px' }}>
                              <Truck size={11} /> {req.vehicleType} · {req.capacity}
                            </span>
                            <span style={{ fontSize: '11px', color: 'var(--text-lighter)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                              <Clock size={11} /> {req.requestedAt}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Action Footer */}
                      <div style={{ padding: '12px 20px', backgroundColor: 'var(--bg-color)', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '8px' }}>
                        <button 
                          onClick={() => handleAccept(req.id)}
                          style={{ 
                            flex: 1, 
                            padding: '10px', 
                            borderRadius: '10px', 
                            border: isDark ? '1px solid rgba(16, 185, 129, 0.3)' : 'none', 
                            backgroundColor: isDark ? 'rgba(16, 185, 129, 0.15)' : '#10B981', 
                            color: isDark ? '#34d399' : 'white', 
                            fontSize: '13px', 
                            fontWeight: '700', 
                            cursor: 'pointer', 
                            display: 'flex', 
                            alignItems: 'center', 
                            justify: 'center', 
                            justifyContent: 'center', 
                            gap: '6px', 
                            transition: 'all 0.2s' 
                          }}
                          onMouseOver={e => e.currentTarget.style.opacity = '0.9'}
                          onMouseOut={e => e.currentTarget.style.opacity = '1'}
                        >
                          <CheckCircle2 size={15} /> Accept
                        </button>
                        <button 
                          onClick={() => handleReject(req.id)}
                          style={{ flex: 1, padding: '10px', borderRadius: '10px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', transition: 'all 0.2s' }}
                          onMouseOver={e => e.currentTarget.style.opacity = '0.85'}
                          onMouseOut={e => e.currentTarget.style.opacity = '1'}
                        >
                          <XCircle size={15} /> Decline
                        </button>
                        <button
                          style={{ padding: '10px 14px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-muted)', fontSize: '13px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', transition: 'all 0.2s' }}
                          onMouseOver={e => e.currentTarget.style.borderColor = 'var(--text-lighter)'}
                          onMouseOut={e => e.currentTarget.style.borderColor = 'var(--border-medium)'}
                        >
                          <Phone size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </>
              )}

              {/* Handled Requests */}
              {handledRequests.length > 0 && (
                <>
                  <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: pendingRequests.length > 0 ? '8px' : '0' }}>
                    Resolved ({handledRequests.length})
                  </div>
                  {handledRequests.map(req => (
                    <div key={req.id} style={{ 
                      backgroundColor: 'var(--card-bg)', borderRadius: '14px', border: '1px solid var(--border-light)',
                      padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '12px', opacity: 0.7
                    }}>
                      <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700', flexShrink: 0, border: '1px solid var(--border-light)' }}>
                        {req.avatar}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{req.driverName}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{req.company} · ₹{req.bidAmount.toLocaleString('en-IN')}</div>
                      </div>
                      <StatusBadge status={req.status} />
                    </div>
                  ))}
                </>
              )}
            </>
          )}
        </div>

        <style>{`
          @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}</style>
      </div>
    </>
  );

  return createPortal(modalContent, document.body);
};

export default LoadRequestsDrawer;
