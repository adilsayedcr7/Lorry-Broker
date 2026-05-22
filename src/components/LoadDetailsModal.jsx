import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, MapPin, Navigation, Package, Clock, ShieldCheck, Star } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Polyline } from 'react-leaflet';
import L from 'leaflet';

const createPinIcon = (color, label) => {
  return new L.divIcon({
    html: `<div style="width: 28px; height: 28px; background-color: ${color}; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 8px rgba(0,0,0,0.3); border: 2px solid white; color: white; font-size: 12px; font-weight: bold;">
             ${label}
           </div>`,
    className: 'custom-pin',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
};

const FROM_ICON = createPinIcon('#3B82F6', 'P');
const TO_ICON = createPinIcon('#10B981', 'D');

const LoadDetailsModal = ({ isOpen, onClose, load, onAccept, isRequested }) => {
  if (!isOpen || !load) return null;

  // Mock coordinates for demo
  const fromCoord = [19.0760, 72.8777]; // Mumbai
  const toCoord = [18.5204, 73.8567];   // Pune
  const bounds = L.latLngBounds([fromCoord, toCoord]);

  // Theme Detection for Map
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  const modalContent = (
    <>
      <div 
        onClick={onClose}
        style={{ 
          position: 'fixed', inset: 0, 
          backgroundColor: 'rgba(15, 23, 42, 0.65)', 
          backdropFilter: 'blur(12px)', 
          zIndex: 10000, 
          transition: 'opacity 0.3s' 
        }}
      />
      <div 
        style={{ 
          position: 'fixed', top: 0, right: 0, bottom: 0, width: '100%', maxWidth: '500px', 
          backgroundColor: 'var(--bg-color)', zIndex: 10001, boxShadow: '-4px 0 24px rgba(0,0,0,0.1)',
          display: 'flex', flexDirection: 'column', transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
          animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        {/* Header */}
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--card-bg)' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
            {load.origin} <Navigation size={16} color="var(--text-lighter)" /> {load.destination}
          </h2>
          <button onClick={onClose} style={{ background: 'var(--bg-color)', border: 'none', padding: '8px', borderRadius: '50%', cursor: 'pointer', display: 'flex' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--border-light)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}>
            <X size={18} color="var(--text-muted)" />
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Mini Map Route */}
          <div style={{ height: '200px', borderRadius: '16px', overflow: 'hidden', backgroundColor: 'var(--disabled-bg)', position: 'relative' }}>
            <MapContainer bounds={bounds} boundsOptions={{ padding: [30, 30] }} style={{ width: '100%', height: '100%' }} zoomControl={false} dragging={false} scrollWheelZoom={false}>
              <TileLayer url={isDark ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"} />
              <Polyline positions={[fromCoord, toCoord]} color="#3B82F6" weight={3} dashArray="5, 10" />
              <Marker position={fromCoord} icon={FROM_ICON} />
              <Marker position={toCoord} icon={TO_ICON} />
            </MapContainer>
          </div>

          {/* Total Fare Card */}
          <div style={{ 
            background: isDark ? 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' : 'linear-gradient(135deg, #334155 0%, #1e293b 100%)', 
            borderRadius: '16px', 
            padding: '24px', 
            color: 'white', 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start', 
            boxShadow: '0 8px 32px rgba(0,0,0,0.15)',
            border: '1px solid rgba(255,255,255,0.08)'
          }}>
            <div>
              <div style={{ fontSize: '14px', opacity: 0.7, marginBottom: '4px', fontWeight: '500' }}>Total Fare</div>
              <div style={{ fontSize: '32px', fontWeight: '800', letterSpacing: '-0.5px' }}>₹{load.price.toLocaleString('en-IN')}</div>
              <div style={{ fontSize: '12px', opacity: 0.6, marginTop: '8px' }}>Fixed • No hidden charges</div>
            </div>
            <div style={{ backgroundColor: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(4px)', padding: '6px 12px', borderRadius: '20px', fontSize: '13px', fontWeight: '700', border: '1px solid rgba(255,255,255,0.1)' }}>
              148 km
            </div>
          </div>

          {/* Details Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', marginBottom: '4px' }}>Pickup</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.origin}</div>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', marginBottom: '4px' }}>Drop</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.destination}</div>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', marginBottom: '4px' }}>Pickup Time</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Today 11:00 AM</div>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', marginBottom: '4px' }}>ETA</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>~3 hrs</div>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', marginBottom: '4px' }}>Cargo Type</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.containerType} ({load.containerSize}ft)</div>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', marginBottom: '4px' }}>Weight</div>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.weight} Tons</div>
            </div>
          </div>

          {/* Posted By */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase' }}>Posted By</div>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px', fontWeight: '700' }}>
                RC
              </div>
              <div>
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>Reliance Ind.</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px', fontSize: '13px', color: 'var(--text-muted)' }}>
                  <ShieldCheck size={14} color="var(--semantic-success-text)" /> Verified
                  <span style={{ color: 'var(--border-medium)' }}>|</span>
                  <Star size={14} color="#F59E0B" fill="#F59E0B" /> 4.8
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Action */}
        <div style={{ padding: '24px', backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-light)' }}>
          <button 
            disabled={isRequested}
            onClick={() => { onAccept(load); onClose(); }}
            style={{ 
              width: '100%', padding: '16px', borderRadius: '12px', border: 'none', 
              backgroundColor: isRequested ? 'var(--border-medium)' : 'var(--primary-blue)', 
              color: isRequested ? 'var(--text-muted)' : 'white', fontSize: '16px', fontWeight: '700', 
              cursor: isRequested ? 'not-allowed' : 'pointer', 
              transition: 'transform 0.2s', 
              boxShadow: isRequested ? 'none' : '0 4px 12px rgba(62,99,221,0.2)' 
            }}
            onMouseOver={e=> !isRequested && (e.currentTarget.style.transform='translateY(-2px)')} 
            onMouseOut={e=> !isRequested && (e.currentTarget.style.transform='none')}
          >
            {isRequested ? 'Request Pending Approval' : 'Request This Load'}
          </button>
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

export default LoadDetailsModal;
