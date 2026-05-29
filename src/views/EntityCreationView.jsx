import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Building2, Truck, Car, Loader2, Info } from 'lucide-react';
import { InputField, TextInput, PasswordInput, LogoUpload, PasswordCheckPills } from '../components/ProfileLayoutStyles';

const EntityCreationView = ({ onBack }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const initialType = queryParams.get('type') || 'company';

  const [entityType, setEntityType] = useState(initialType);
  const [formData, setFormData] = useState({
    name: '',
    contactPerson: '',
    mobile: ''
  });
  const [logoPreview, setLogoPreview] = useState(null);
  const [viewState, setViewState] = useState('default');

  // Update type if URL changes
  useEffect(() => {
    setEntityType(queryParams.get('type') || 'company');
  }, [location.search]);

  const handleLogoChange = (file) => {
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoPreview(url);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setViewState('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setViewState('success');
      setTimeout(() => {
        // Navigate back to the corresponding listing page
        if (entityType === 'company') navigate('/admin/companies');
        else if (entityType === 'transporter') navigate('/admin/transporters');
        else if (entityType === 'driver') navigate('/admin/drivers');
        else navigate(-1);
      }, 1500);
    }, 1500);
  };

  const getEntityTitle = () => {
    if (entityType === 'company') return 'Company';
    if (entityType === 'transporter') return 'Transporter';
    if (entityType === 'driver') return 'Driver';
    return 'Entity';
  };

  const getEntityIcon = () => {
    if (entityType === 'company') return <Building2 size={24} color="var(--primary-blue)" />;
    if (entityType === 'transporter') return <Truck size={24} color="var(--primary-blue)" />;
    if (entityType === 'driver') return <Car size={24} color="var(--primary-blue)" />;
    return <Building2 size={24} color="var(--primary-blue)" />;
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minHeight: 0, overflowY: 'auto' }}>
      
      {/* Page Header */}
      <div style={{ 
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {getEntityIcon()}
            </div>
            Add New {getEntityTitle()}
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 52px' }}>
            Manually onboard a new {entityType} into the system.
          </p>
        </div>
        <button 
          onClick={() => onBack ? onBack() : navigate(-1)}
          style={{
            padding: '10px 20px', borderRadius: '8px', border: '1px solid var(--border-medium)',
            backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600',
            cursor: 'pointer', transition: 'all 0.2s'
          }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
          onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
        >
          Cancel
        </button>
      </div>

      {/* Main Form Container */}
      <div style={{ 
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '32px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', maxWidth: '800px', width: '100%', margin: '0 auto'
      }}>
        
        {viewState === 'success' ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', animation: 'fadeIn 0.5s ease' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--semantic-success-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <Check size={32} color="var(--semantic-success-text)" />
            </div>
            <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>{getEntityTitle()} Added Successfully!</h2>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)' }}>They will receive a notification to complete their setup.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            
            {/* Profile Section */}
            <div style={{ display: 'flex', gap: '32px', alignItems: 'flex-start' }}>
              <LogoUpload role={entityType} onLogoChange={handleLogoChange} logoPreview={logoPreview} />
              
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <InputField label={entityType === 'driver' ? 'Driver Full Name' : 'Legal Business Name'} required>
                  <TextInput 
                    required 
                    value={formData.name} 
                    onChange={e => setFormData({ ...formData, name: e.target.value })} 
                    placeholder={`Enter ${entityType === 'driver' ? 'driver name' : 'business name'}`} 
                  />
                </InputField>
                
                {entityType !== 'driver' && (
                  <InputField label="Contact Person Name" required>
                    <TextInput 
                      required 
                      value={formData.contactPerson} 
                      onChange={e => setFormData({ ...formData, contactPerson: e.target.value })} 
                      placeholder="Full name of primary contact" 
                    />
                  </InputField>
                )}

                <InputField label="Mobile Number" required>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <div style={{
                      position: 'absolute', left: '16px', display: 'flex', alignItems: 'center', gap: '8px',
                      color: 'var(--text-main)', fontWeight: '500', fontSize: '14px', pointerEvents: 'none',
                    }}>
                      <span>🇮🇳</span><span>+91</span>
                      <div style={{ width: '1px', height: '16px', backgroundColor: 'var(--border-medium)', margin: '0 4px' }} />
                    </div>
                    <input 
                      type="tel" required placeholder="Enter 10-digit mobile number" 
                      value={formData.mobile} maxLength={10}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '') })}
                      style={{
                        width: '100%', padding: '12px 16px 12px 85px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                        fontSize: '14px', color: 'var(--text-main)', outline: 'none', backgroundColor: 'var(--input-bg)',
                        transition: 'all 0.2s', boxSizing: 'border-box'
                      }}
                      onFocus={e => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; }}
                      onBlur={e => { e.currentTarget.style.borderColor = 'var(--border-medium)'; }}
                    />
                  </div>
                </InputField>
              </div>
            </div>

            {/* Note about drivers */}
            {entityType === 'driver' && (
              <div style={{ backgroundColor: 'var(--semantic-info-light)', border: '1px solid var(--semantic-info-border)', borderRadius: '8px', padding: '16px', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                <Info size={20} color="var(--semantic-info-text)" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: '700', color: 'var(--semantic-info-text)' }}>Driver Onboarding Note</h4>
                  <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.5' }}>
                    Drivers typically register via the mobile app. Creating a driver account here will send them an SMS with an initial temporary password and a link to download the app to complete their setup (e.g., uploading DL and KYC).
                  </p>
                </div>
              </div>
            )}

            {/* Form Actions */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
              <button
                type="submit" disabled={viewState === 'submitting'}
                style={{
                  padding: '12px 32px', backgroundColor: viewState === 'submitting' ? 'var(--text-muted)' : 'var(--primary-blue)',
                  color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600',
                  cursor: viewState === 'submitting' ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
                }}
                onMouseOver={(e) => { if (viewState !== 'submitting') e.currentTarget.style.backgroundColor = 'var(--primary-dark)'; }}
                onMouseOut={(e) => { if (viewState !== 'submitting') e.currentTarget.style.backgroundColor = 'var(--primary-blue)'; }}
              >
                {viewState === 'submitting' ? <><Loader2 size={16} className="animate-spin" /> Creating...</> : `Create ${getEntityTitle()}`}
              </button>
            </div>

          </form>
        )}
      </div>
    </div>
  );
};

export default EntityCreationView;
