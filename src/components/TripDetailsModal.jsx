import React from 'react';
import { X, FileText, Download, Navigation } from 'lucide-react';
import { createPortal } from 'react-dom';

const TripDetailsModal = ({ isOpen, onClose, trip }) => {
  if (!isOpen || !trip) return null;

  const modalContent = (
    <>
      <div 
        onClick={onClose}
        style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)', zIndex: 1000, transition: 'opacity 0.3s' }}
      />
      <div 
        style={{ 
          position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '400px', 
          backgroundColor: 'var(--bg-color)', zIndex: 1001, boxShadow: '-4px 0 24px rgba(0,0,0,0.1)',
          display: 'flex', flexDirection: 'column', transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            {trip.route}
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '600', color: trip.status === 'Completed' ? '#10B981' : trip.status === 'Cancelled' ? '#EF4444' : trip.status === 'Active' ? '#3B82F6' : '#F59E0B' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }} /> {trip.status}
            </span>
            <button onClick={onClose} style={{ background: 'var(--bg-color)', border: 'none', padding: '8px', borderRadius: '50%', cursor: 'pointer', display: 'flex' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--border-light)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}>
              <X size={18} color="var(--text-muted)" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Trip ID</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{trip.id}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Fare</div>
              <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--semantic-success-text)' }}>₹{trip.price.toLocaleString('en-IN')}</div>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '16px', letterSpacing: '0.5px' }}>Request Timeline</h3>
            
            <div style={{ position: 'relative', paddingLeft: '24px' }}>
              {/* Vertical line connecting nodes */}
              <div style={{ position: 'absolute', left: '7px', top: '10px', bottom: '20px', width: '2px', backgroundColor: 'var(--border-medium)', zIndex: 0 }} />

              {/* Node 1: Requested */}
              <div style={{ position: 'relative', marginBottom: '32px', zIndex: 1 }}>
                <div style={{ position: 'absolute', left: '-24px', top: '4px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: '3px solid #F59E0B', zIndex: 2 }} />
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>Request Sent</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>You sent a request for this trip.</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px', padding: '10px', backgroundColor: 'var(--bg-color)', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
                  <div><strong>Requested Vehicle:</strong> {trip.type || 'Standard Flatbed (20ft)'}</div>
                  <div style={{ marginTop: '4px' }}><strong>Offered Fare:</strong> ₹{trip.price.toLocaleString('en-IN')}</div>
                </div>
              </div>

              {/* Node 2: Accepted */}
              <div style={{ position: 'relative', marginBottom: '32px', zIndex: 1, opacity: trip.status === 'Cancelled' ? 0.4 : 1 }}>
                <div style={{ position: 'absolute', left: '-24px', top: '4px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: `3px solid ${trip.status !== 'Requested' ? '#10B981' : 'var(--border-medium)'}`, zIndex: 2 }} />
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>Request Accepted</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {trip.status !== 'Requested' ? `Company ${trip.transporter || 'Southern Freight'} accepted your request.` : 'Waiting for company to accept.'}
                </div>
                {trip.status !== 'Requested' && (
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px', padding: '10px', backgroundColor: 'var(--bg-color)', borderRadius: '6px', border: '1px solid var(--border-light)' }}>
                    <div><strong>Driver:</strong> Ramesh Kumar (+91 9876543210)</div>
                    <div style={{ marginTop: '4px' }}><strong>Vehicle:</strong> KL 07 CD 5678</div>
                  </div>
                )}
              </div>

              {/* Node 3: Trip Starts */}
              <div style={{ position: 'relative', marginBottom: '32px', zIndex: 1, opacity: trip.status === 'Cancelled' ? 0.4 : 1 }}>
                <div style={{ position: 'absolute', left: '-24px', top: '4px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: `3px solid ${trip.status === 'Active' || trip.status === 'Completed' ? '#3B82F6' : 'var(--border-medium)'}`, zIndex: 2 }} />
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>Trip Starts</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                  {trip.status === 'Active' || trip.status === 'Completed' ? `Pickup completed at origin.` : 'Pending pickup.'}
                </div>
                {(trip.status === 'Active' || trip.status === 'Completed') && (
                  <>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '8px', marginBottom: '8px' }}>
                      <strong>Pickup:</strong> Warehouse A, {trip.route?.split('→')[0]?.trim() || 'Origin'}
                    </div>
                    {trip.status === 'Active' && (
                      <button style={{ 
                        padding: '6px 12px', backgroundColor: 'rgba(59, 130, 246, 0.1)', border: '1px solid rgba(59, 130, 246, 0.2)', 
                        borderRadius: '6px', fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                      }}>
                        <Navigation size={14} /> Live Tracking
                      </button>
                    )}
                  </>
                )}
              </div>

              {/* Node 4: Delivery */}
              <div style={{ position: 'relative', zIndex: 1, opacity: trip.status === 'Cancelled' ? 0.4 : 1 }}>
                <div style={{ position: 'absolute', left: '-24px', top: '4px', width: '16px', height: '16px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: `3px solid ${trip.status === 'Completed' ? '#10B981' : 'var(--border-medium)'}`, zIndex: 2 }} />
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>Delivery</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', marginBottom: trip.status === 'Completed' ? '12px' : '0' }}>
                  {trip.status === 'Completed' ? `Trip completed successfully.` : 'Pending delivery drop.'}
                </div>
                {trip.status === 'Completed' && (
                  <>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '12px' }}>
                      <strong>Dropoff:</strong> Warehouse B, {trip.route?.split('→')[1]?.trim() || 'Destination'}
                    </div>
                    <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '10px', padding: '12px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <FileText size={14} color="var(--primary-blue)" /> Proof of Delivery (POD)
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>Verified</span>
                      </div>
                      <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Signed by receiver at destination warehouse.</div>
                      <button style={{ 
                        marginTop: '4px', padding: '6px 12px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', 
                        borderRadius: '6px', fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px'
                      }}>
                        <Download size={14} /> Download POD
                      </button>
                    </div>
                  </>
                )}
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(modalContent, document.body);
};

export default TripDetailsModal;
