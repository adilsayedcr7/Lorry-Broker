import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, Truck, FileText, Calendar, CheckCircle2 } from 'lucide-react';

const AddVehicleModal = ({ isOpen, onClose, onAdd }) => {
  const [step, setStep] = useState(1);

  if (!isOpen) return null;

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);
  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd();
    onClose();
    setStep(1);
  };

  const modalContent = (
    <div style={{ 
      position: 'fixed', inset: 0, zIndex: 10000, 
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px'
    }}>
      <div 
        onClick={onClose}
        style={{ 
          position: 'absolute', inset: 0, 
          backgroundColor: 'rgba(15, 23, 42, 0.65)', 
          backdropFilter: 'blur(12px)',
          transition: 'all 0.3s'
        }}
      />
      <div style={{ 
        position: 'relative', width: '100%', maxWidth: '500px', 
        backgroundColor: 'var(--card-bg)', 
        borderRadius: '24px', 
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)', 
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
        maxHeight: '90vh',
        border: '1px solid var(--border-medium)',
        animation: 'modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        {/* Header */}
        <div style={{ 
          padding: '24px 32px', borderBottom: '1px solid var(--border-light)', 
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
          backgroundColor: 'var(--card-bg)' 
        }}>
          <h2 style={{ 
            fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', 
            margin: 0, display: 'flex', alignItems: 'center', gap: '12px' 
          }}>
            <div style={{ 
              width: '40px', height: '40px', borderRadius: '12px', 
              backgroundColor: 'var(--primary-light)', display: 'flex', 
              alignItems: 'center', justifyContent: 'center' 
            }}>
              <Truck size={20} color="var(--primary-blue)" />
            </div>
            Add New Vehicle
          </h2>
          <button onClick={onClose} style={{ background: 'var(--bg-color)', border: 'none', padding: '8px', borderRadius: '50%', cursor: 'pointer', color: 'var(--text-muted)' }}>
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ padding: '32px', flex: 1, overflowY: 'auto' }}>
          {/* Progress */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{ flex: 1, height: '6px', backgroundColor: 'var(--primary-blue)', borderRadius: '3px' }} />
            <div style={{ flex: 1, height: '6px', backgroundColor: step === 2 ? 'var(--primary-blue)' : 'var(--border-medium)', borderRadius: '3px', transition: 'all 0.3s' }} />
          </div>

          {step === 1 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>Vehicle Details</h3>
              <InputGroup label="Vehicle Registration Number" placeholder="e.g. MH 04 AB 1234" />
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <SelectGroup label="Vehicle Type" options={['Flatbed', 'Container', 'Refrigerated']} />
                <SelectGroup label="Capacity (Tons)" options={['5', '10', '20', '30']} />
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>Documentation</h3>
              <FileUploadBox label="RC Book / Registration Certificate" />
              <FileUploadBox label="Fitness Certificate" />
              <FileUploadBox label="Valid Insurance Policy" />
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ 
          padding: '24px 32px', borderTop: '1px solid var(--border-light)', 
          backgroundColor: 'var(--card-bg)', display: 'flex', justifyContent: 'flex-end', gap: '12px' 
        }}>
          {step === 2 && (
            <button onClick={handleBack} style={{ padding: '12px 24px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--text-main)', fontWeight: '600', cursor: 'pointer' }}>Back</button>
          )}
          {step === 1 ? (
            <button onClick={handleNext} style={{ padding: '12px 24px', borderRadius: '12px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(62,99,221,0.2)' }}>Next: Upload Docs</button>
          ) : (
            <button onClick={handleSubmit} style={{ padding: '12px 24px', borderRadius: '12px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(62,99,221,0.2)' }}>Submit Vehicle</button>
          )}
        </div>

        <style>{`
          @keyframes modalScaleUp {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
        `}</style>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

const InputGroup = ({ label, placeholder }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{label}</label>
    <input 
      type="text" placeholder={placeholder}
      style={{ 
        padding: '12px 16px', borderRadius: '12px', 
        border: '1px solid var(--border-medium)', fontSize: '14px', 
        outline: 'none', backgroundColor: 'var(--bg-color)',
        color: 'var(--text-main)'
      }}
    />
  </div>
);

const SelectGroup = ({ label, options }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
    <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{label}</label>
    <select style={{ 
      padding: '12px 16px', borderRadius: '12px', 
      border: '1px solid var(--border-medium)', fontSize: '14px', 
      outline: 'none', backgroundColor: 'var(--bg-color)',
      color: 'var(--text-main)', cursor: 'pointer'
    }}>
      {options.map(o => <option key={o}>{o}</option>)}
    </select>
  </div>
);

const FileUploadBox = ({ label }) => (
  <div style={{ 
    border: '1.5px dashed var(--primary-blue)', borderRadius: '12px', 
    padding: '20px', display: 'flex', justifyContent: 'space-between', 
    alignItems: 'center', backgroundColor: 'var(--primary-light)' 
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
      <div style={{ 
        width: '36px', height: '36px', borderRadius: '10px', 
        backgroundColor: 'white', display: 'flex', 
        alignItems: 'center', justifyContent: 'center' 
      }}>
        <FileText size={18} color="var(--primary-blue)" />
      </div>
      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary-blue)' }}>{label}</span>
    </div>
    <button style={{ 
      padding: '8px 16px', borderRadius: '8px', 
      border: '1px solid var(--primary-blue)', 
      backgroundColor: 'white', color: 'var(--primary-blue)', 
      fontSize: '13px', fontWeight: '600', cursor: 'pointer' 
    }}>Upload</button>
  </div>
);

export default AddVehicleModal;
