import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Star, ShieldCheck, Truck, MapPin, Clock, MessageSquare, CheckCircle2, XCircle, Navigation, Award, AlertTriangle, FileText, Smartphone, Users } from 'lucide-react';

// Mock driver request data — keyed by load ID
const MOCK_REQUESTS = {
  'L-1001': [
    { id: 'R-001', driverName: 'Rajesh Kumar', role: 'Fleet Owner', company: 'KK Transport', avatar: 'RK', phone: '+91 98765 43210', rating: 4.8, trips: 142, kycVerified: true, insuranceValid: true, gpsEnabled: true, vehicleType: 'Tata 407', capacity: '4T', bidAmount: 12500, bidType: 'accepted_price', requestedAt: '25 min ago', status: 'pending' },
    { id: 'R-002', driverName: 'Mohammed Salim', role: 'Independent Driver', company: null, avatar: 'MS', phone: '+91 87654 32109', rating: 4.5, trips: 89, kycVerified: true, insuranceValid: false, gpsEnabled: true, vehicleType: 'Eicher Pro 1110', capacity: '5T', bidAmount: 11800, bidType: 'custom_bid', requestedAt: '1h ago', status: 'pending' },
    { id: 'R-003', driverName: 'Suresh Nair', role: 'Fleet Owner', company: 'Suresh Logistics', avatar: 'SN', phone: '+91 76543 21098', rating: 4.2, trips: 54, kycVerified: false, insuranceValid: true, gpsEnabled: false, vehicleType: 'Ashok Leyland Dost', capacity: '3.5T', bidAmount: 12500, bidType: 'accepted_price', requestedAt: '2h ago', status: 'pending' },
  ],
  'L-1002': [
    { id: 'R-004', driverName: 'Vijay Menon', role: 'Fleet Owner', company: 'Bharat Carriers', avatar: 'VM', phone: '+91 65432 10987', rating: 4.9, trips: 210, kycVerified: true, insuranceValid: true, gpsEnabled: true, vehicleType: 'Tata Ultra T.7', capacity: '7T', bidAmount: 17200, bidType: 'custom_bid', requestedAt: '45 min ago', status: 'pending' },
    { id: 'R-005', driverName: 'Anil Prasad', role: 'Independent Driver', company: null, avatar: 'AP', phone: '+91 54321 09876', rating: 3.9, trips: 32, kycVerified: true, insuranceValid: false, gpsEnabled: false, vehicleType: 'Mahindra Bolero Pickup', capacity: '1.5T', bidAmount: 18000, bidType: 'accepted_price', requestedAt: '3h ago', status: 'pending' },
  ],
  'L-1003': [
    { id: 'R-006', driverName: 'Thomas Chacko', role: 'Fleet Owner', company: 'Cold Chain Express', avatar: 'TC', phone: '+91 43210 98765', rating: 4.7, trips: 178, kycVerified: true, insuranceValid: true, gpsEnabled: true, vehicleType: 'Tata Ace Reefer', capacity: '1.5T', bidAmount: 9000, bidType: 'custom_bid', requestedAt: '10 min ago', status: 'pending' },
  ],
  'L-1004': [],
};

export const getRequestCount = (loadId) => {
  const mockCount = (MOCK_REQUESTS[loadId] || []).filter(r => r.status === 'pending').length;
  let dynamicCount = 0;
  const savedTrips = localStorage.getItem('lorry_trips');
  if (savedTrips) {
    const trips = JSON.parse(savedTrips);
    dynamicCount = trips.filter(t => t.id === loadId && t.status === 'Requested').length;
  }
  return mockCount + dynamicCount;
};

const LoadRequestsModal = ({ isOpen, onClose, load, onAcceptDriver }) => {
  const [requests, setRequests] = useState([]);
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  useEffect(() => {
    const observer = new MutationObserver(() => setIsDark(document.documentElement.classList.contains('dark')));
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (load) {
      const mockList = MOCK_REQUESTS[load.id] || [];
      const savedTrips = localStorage.getItem('lorry_trips');
      const dynamicReqs = [];
      if (savedTrips) {
        const trips = JSON.parse(savedTrips);
        trips.forEach(t => {
          if (t.id === load.id && t.status === 'Requested') {
            dynamicReqs.push({
              id: `R-dyn-${t.id}`,
              driverName: t.transporter || 'RoadKing Logistics',
              role: 'Transporter',
              company: t.transporter || 'RoadKing Logistics',
              avatar: (t.transporter || 'RoadKing').substring(0, 2).toUpperCase(),
              phone: '+91 98450 12345',
              rating: 4.8,
              trips: 320,
              kycVerified: true,
              insuranceValid: true,
              gpsEnabled: true,
              vehicleType: 'Tata 407 (Flatbed)',
              capacity: '4T',
              bidAmount: t.price || load.price,
              bidType: 'accepted_price',
              requestedAt: 'Just now',
              status: 'pending'
            });
          }
        });
      }
      const combined = [...mockList];
      dynamicReqs.forEach(dyn => {
        if (!combined.some(c => c.driverName === dyn.driverName)) {
          combined.push(dyn);
        }
      });
      setRequests(combined);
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

  const modalContent = (
    <>
      {/* Backdrop */}
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.75)', backdropFilter: 'blur(8px)', zIndex: 10000, transition: 'opacity 0.3s' }} />

      {/* Modal Panel */}
      <div style={{ 
        position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', 
        width: '95%', maxWidth: '1000px', maxHeight: '90vh',
        backgroundColor: 'var(--bg-color)', zIndex: 10001, borderRadius: '24px',
        boxShadow: '0 24px 48px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column',
        animation: 'fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)', overflow: 'hidden'
      }}>

        {/* ─── Header ─── */}
        <div style={{ padding: '24px 32px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--card-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <div style={{ fontSize: '12px', fontWeight: '800', color: 'var(--primary-blue)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Users size={14} /> Review Applicants
            </div>
            <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {load.origin} <Navigation size={16} color="var(--text-lighter)" /> {load.destination}
            </h2>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>ID: {load.id}</span>
              <span style={{ color: 'var(--border-medium)' }}>|</span>
              <span style={{ fontWeight: '700', color: 'var(--text-main)' }}>Load Fare: ₹{load.price?.toLocaleString('en-IN')}</span>
              <span style={{ color: 'var(--border-medium)' }}>|</span>
              <span>{load.containerType} ({load.weight}T)</span>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-light)', padding: '10px', borderRadius: '50%', cursor: 'pointer', display: 'flex', transition: 'all 0.2s' }}
            onMouseOver={e => { e.currentTarget.style.backgroundColor = 'var(--border-medium)'; e.currentTarget.style.transform = 'scale(1.05)' }}
            onMouseOut={e => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.transform = 'none' }}>
            <X size={20} color="var(--text-main)" />
          </button>
        </div>

        {/* ─── Body ─── */}
        <div style={{ padding: '32px', overflowY: 'auto', flex: 1, backgroundColor: 'var(--bg-color)' }}>
          
          {requests.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '60px 0', color: 'var(--text-lighter)', gap: '16px' }}>
              <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)' }}>
                <Users size={32} opacity={0.5} />
              </div>
              <div style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-muted)' }}>No applicants yet</div>
              <div style={{ fontSize: '14px' }}>When transporters or drivers apply for this load, they will appear here.</div>
            </div>
          ) : (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '24px' }}>
              
              {/* Active Requests */}
              {pendingRequests.map(req => (
                <div key={req.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
                  
                  {/* Top Header */}
                  <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: '16px' }}>
                      <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-primary)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '18px', fontWeight: '700', flexShrink: 0 }}>
                        {req.avatar}
                      </div>
                      <div>
                        <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          {req.driverName} 
                          {req.kycVerified && <ShieldCheck size={16} color="var(--semantic-success-text)" title="KYC Verified" />}
                        </div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                          {req.role} {req.company && `• ${req.company}`}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '8px', fontSize: '12px', fontWeight: '600' }}>
                          <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--semantic-warning-text)' }}><Star size={14} fill="currentColor" /> {req.rating}</span>
                          <span style={{ color: 'var(--text-lighter)' }}>|</span>
                          <span style={{ color: 'var(--text-muted)' }}>{req.trips} Trips</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Trust & Vehicle Details */}
                  <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
                    
                    {/* Compliance Badges */}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                      <div style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: req.insuranceValid ? 'var(--semantic-success-bg)' : 'var(--semantic-error-bg)', color: req.insuranceValid ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)', fontSize: '11px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <FileText size={12} /> {req.insuranceValid ? 'Insurance Valid' : 'Insurance Expired'}
                      </div>
                      <div style={{ padding: '6px 12px', borderRadius: '20px', backgroundColor: req.gpsEnabled ? 'var(--semantic-info-bg)' : 'var(--bg-color)', color: req.gpsEnabled ? 'var(--semantic-info-text)' : 'var(--text-muted)', border: req.gpsEnabled ? 'none' : '1px solid var(--border-medium)', fontSize: '11px', fontWeight: '700', display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Smartphone size={12} /> {req.gpsEnabled ? 'GPS Tracking Active' : 'No GPS Tracking'}
                      </div>
                    </div>

                    {/* Vehicle */}
                    <div style={{ backgroundColor: 'var(--bg-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--icon-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <Truck size={20} color="var(--text-main)" />
                      </div>
                      <div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px', fontWeight: '700' }}>Proposed Vehicle</div>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{req.vehicleType}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Capacity: {req.capacity}</div>
                      </div>
                    </div>
                  </div>

                  {/* Bid & Actions */}
                  <div style={{ padding: '20px', backgroundColor: req.bidType === 'custom_bid' ? 'var(--icon-bg-warning)' : 'var(--bg-color)', borderTop: '1px solid var(--border-light)' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                      <div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>
                          {req.bidType === 'custom_bid' ? 'Proposed Fare' : 'Standard Fare'}
                        </div>
                        <div style={{ fontSize: '24px', fontWeight: '800', color: req.bidType === 'custom_bid' ? 'var(--semantic-warning-text)' : 'var(--text-main)' }}>
                          ₹{req.bidAmount.toLocaleString('en-IN')}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', fontSize: '12px', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', gap: '4px', alignItems: 'flex-end' }}>
                         <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} /> Applied {req.requestedAt}</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '12px' }}>
                      <button onClick={() => handleAccept(req.id)} style={{ flex: 1, padding: '12px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s', boxShadow: '0 4px 12px rgba(59,130,246,0.3)' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'} onMouseOut={e=>e.currentTarget.style.transform='none'}>
                        <CheckCircle2 size={18} /> Accept Request
                      </button>
                      <button onClick={() => {}} style={{ padding: '12px', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--border-light)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--card-bg)'} title="Message Applicant">
                        <MessageSquare size={18} />
                      </button>
                      <button onClick={() => handleReject(req.id)} style={{ padding: '12px', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: '1px solid var(--semantic-error-border)', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='#fee2e2'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--semantic-error-bg)'} title="Decline Request">
                        <X size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Handled Requests */}
              {handledRequests.length > 0 && (
                <div style={{ gridColumn: '1 / -1', marginTop: '16px' }}>
                  <div style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px' }}>Previous Decisions</div>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
                    {handledRequests.map(req => (
                      <div key={req.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', opacity: 0.7 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          <div style={{ width: '36px', height: '36px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: '700', border: '1px solid var(--border-medium)' }}>
                            {req.avatar}
                          </div>
                          <div>
                            <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{req.driverName}</div>
                            <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>₹{req.bidAmount.toLocaleString('en-IN')}</div>
                          </div>
                        </div>
                        {req.status === 'accepted' ? (
                          <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--semantic-success-text)', display: 'flex', alignItems: 'center', gap: '4px' }}><CheckCircle2 size={14} /> Accepted</div>
                        ) : (
                          <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'center', gap: '4px' }}><XCircle size={14} /> Declined</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translate(-50%, -45%); }
          to { opacity: 1; transform: translate(-50%, -50%); }
        }
      `}</style>
    </>
  );

  return createPortal(modalContent, document.body);
};

export default LoadRequestsModal;
