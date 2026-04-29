import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Map, Truck, Package, Banknote, MapPin } from 'lucide-react';

const TripTemplatePanel = ({ isOpen, onClose, onSave, templateToEdit = null }) => {
  const [formData, setFormData] = useState({
    name: '',
    origin: '',
    destination: '',
    vehicleType: 'Container',
    cargoType: 'FMCG',
    estimatedCost: ''
  });

  useEffect(() => {
    if (templateToEdit) {
      // Parse route back into origin/destination if possible
      let origin = '';
      let destination = '';
      if (templateToEdit.route && templateToEdit.route.includes(' → ')) {
        const parts = templateToEdit.route.split(' → ');
        origin = parts[0];
        destination = parts[1];
      }

      setFormData({
        name: templateToEdit.name || '',
        origin: origin,
        destination: destination,
        vehicleType: templateToEdit.vehicleType || 'Container',
        cargoType: templateToEdit.cargoType || 'FMCG',
        estimatedCost: templateToEdit.estimatedCost ? templateToEdit.estimatedCost.replace(/[^0-9]/g, '') : ''
      });
    } else {
      setFormData({
        name: '',
        origin: '',
        destination: '',
        vehicleType: 'Container',
        cargoType: 'FMCG',
        estimatedCost: ''
      });
    }
  }, [templateToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Format the data before saving
    const formattedData = {
      ...formData,
      route: `${formData.origin} → ${formData.destination}`,
      estimatedCost: `₹${parseInt(formData.estimatedCost || 0).toLocaleString('en-IN')}`,
      createdDate: templateToEdit ? templateToEdit.createdDate : new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    
    // Clean up temporary fields not needed in the final object
    delete formattedData.origin;
    delete formattedData.destination;

    onSave(formattedData);
    onClose();
  };

  const panelContent = (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      backdropFilter: 'blur(12px)',
      display: 'flex',
      justifyContent: 'flex-end',
      zIndex: 10000,
      animation: 'modalFadeIn 0.25s ease-out'
    }}>
      {/* Background click to close */}
      <div 
        onClick={onClose}
        style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }}
      />

      <div style={{
        backgroundColor: 'var(--card-bg)',
        width: '100%',
        maxWidth: '480px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: '-10px 0 50px rgba(0,0,0,0.2)',
        borderLeft: '1px solid var(--border-medium)',
        animation: 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        {/* Header */}
        <div style={{
          padding: '32px',
          borderBottom: '1px solid var(--border-light)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'linear-gradient(to bottom right, var(--bg-color), var(--card-bg))'
        }}>
          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '800', color: 'var(--text-main)', margin: 0, letterSpacing: '-0.02em' }}>
              {templateToEdit ? 'Edit Trip Template' : 'Add Trip Template'}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-lighter)', margin: '8px 0 0 0' }}>
              Configure standardized routes and pricing.
            </p>
          </div>
          <button onClick={onClose} style={{
            background: 'rgba(0,0,0,0.04)', border: 'none', color: 'var(--text-lighter)', 
            cursor: 'pointer', padding: '12px', borderRadius: '14px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s'
          }} onMouseOver={e => {
            e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.08)';
            e.currentTarget.style.color = 'var(--text-main)';
            e.currentTarget.style.transform = 'rotate(90deg)';
          }}
             onMouseOut={e => {
               e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.04)';
               e.currentTarget.style.color = 'var(--text-lighter)';
               e.currentTarget.style.transform = 'rotate(0deg)';
             }}>
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
          <form id="trip-template-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <Map size={14} /> Template Name
              </label>
              <input 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="e.g. Mumbai-Delhi Express"
                style={{
                  padding: '16px 20px', borderRadius: '16px',
                  border: '1.5px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                  color: 'var(--text-main)', fontSize: '15px', outline: 'none',
                  transition: 'all 0.25s',
                }}
                onFocus={e => {
                  e.target.style.borderColor = 'var(--primary-blue)';
                  e.target.style.backgroundColor = 'var(--card-bg)';
                  e.target.style.boxShadow = '0 0 0 4px rgba(62, 99, 221, 0.08)';
                }}
                onBlur={e => {
                  e.target.style.borderColor = 'var(--border-medium)';
                  e.target.style.backgroundColor = 'var(--bg-color)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  <MapPin size={14} /> Origin City
                </label>
                <input 
                  required
                  value={formData.origin}
                  onChange={e => setFormData({...formData, origin: e.target.value})}
                  placeholder="e.g. Mumbai"
                  style={{
                    padding: '16px 20px', borderRadius: '16px',
                    border: '1.5px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-main)', fontSize: '15px', outline: 'none',
                    transition: 'all 0.25s',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-medium)'}
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                  <MapPin size={14} /> Destination
                </label>
                <input 
                  required
                  value={formData.destination}
                  onChange={e => setFormData({...formData, destination: e.target.value})}
                  placeholder="e.g. Delhi"
                  style={{
                    padding: '16px 20px', borderRadius: '16px',
                    border: '1.5px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                    color: 'var(--text-main)', fontSize: '15px', outline: 'none',
                    transition: 'all 0.25s',
                  }}
                  onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                  onBlur={e => e.target.style.borderColor = 'var(--border-medium)'}
                />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <Truck size={14} /> Vehicle Type
              </label>
              <select 
                value={formData.vehicleType}
                onChange={e => setFormData({...formData, vehicleType: e.target.value})}
                style={{
                  padding: '16px 20px', borderRadius: '16px',
                  border: '1.5px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                  color: 'var(--text-main)', fontSize: '15px', outline: 'none',
                  cursor: 'pointer', appearance: 'none',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 20px center'
                }}
              >
                <option value="Container">Container</option>
                <option value="Open Truck">Open Truck</option>
                <option value="Closed Body">Closed Body</option>
                <option value="Flatbed">Flatbed</option>
                <option value="Mini Truck">Mini Truck</option>
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <Package size={14} /> Cargo Type
              </label>
              <input 
                required
                value={formData.cargoType}
                onChange={e => setFormData({...formData, cargoType: e.target.value})}
                placeholder="e.g. FMCG, Electronics"
                style={{
                  padding: '16px 20px', borderRadius: '16px',
                  border: '1.5px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                  color: 'var(--text-main)', fontSize: '15px', outline: 'none',
                  transition: 'all 0.25s',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-medium)'}
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <Banknote size={14} /> Estimated Cost (₹)
              </label>
              <input 
                required
                type="number"
                min="0"
                value={formData.estimatedCost}
                onChange={e => setFormData({...formData, estimatedCost: e.target.value})}
                placeholder="e.g. 35000"
                style={{
                  padding: '16px 20px', borderRadius: '16px',
                  border: '1.5px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                  color: 'var(--text-main)', fontSize: '15px', outline: 'none',
                  transition: 'all 0.25s',
                }}
                onFocus={e => e.target.style.borderColor = 'var(--primary-blue)'}
                onBlur={e => e.target.style.borderColor = 'var(--border-medium)'}
              />
            </div>

          </form>
        </div>

        {/* Footer */}
        <div style={{
          padding: '32px',
          borderTop: '1px solid var(--border-light)',
          display: 'flex', gap: '16px',
          backgroundColor: 'var(--bg-color)'
        }}>
          <button 
            type="button"
            onClick={onClose}
            style={{
              flex: 1, padding: '16px', borderRadius: '16px',
              border: '1.5px solid var(--border-medium)', backgroundColor: 'var(--card-bg)',
              color: 'var(--text-muted)', fontSize: '15px', fontWeight: '700',
              cursor: 'pointer', transition: 'all 0.2s'
            }}
            onMouseOver={e => {
              e.currentTarget.style.backgroundColor = 'var(--border-light)';
              e.currentTarget.style.color = 'var(--text-main)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.backgroundColor = 'var(--card-bg)';
              e.currentTarget.style.color = 'var(--text-muted)';
            }}
          >
            Cancel
          </button>
          <button 
            type="submit"
            form="trip-template-form"
            style={{
              flex: 2, padding: '16px', borderRadius: '16px',
              border: 'none', backgroundColor: 'var(--primary-blue)',
              color: 'white', fontSize: '15px', fontWeight: '700',
              cursor: 'pointer', transition: 'all 0.3s',
              boxShadow: '0 10px 25px -5px rgba(62, 99, 221, 0.4)'
            }}
            onMouseOver={e => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.filter = 'brightness(1.1)';
              e.currentTarget.style.boxShadow = '0 15px 30px -5px rgba(62, 99, 221, 0.5)';
            }}
            onMouseOut={e => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.filter = 'none';
              e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(62, 99, 221, 0.4)';
            }}
          >
            {templateToEdit ? 'Save Changes' : 'Create Template'}
          </button>
        </div>

      </div>
    </div>
  );

  return createPortal(panelContent, document.body);
};

export default TripTemplatePanel;
