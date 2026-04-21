import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, User, Mail, Phone, ShieldCheck, Activity } from 'lucide-react';

const UserPanel = ({ isOpen, onClose, onSave, userToEdit = null, title = 'User' }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'Standard User',
    status: 'Active'
  });

  useEffect(() => {
    if (userToEdit) {
      setFormData(userToEdit);
    } else {
      setFormData({
        name: '',
        email: '',
        phone: '',
        role: 'Standard User',
        status: 'Active'
      });
    }
  }, [userToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
    onClose();
  };

  const panelContent = (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      backgroundColor: 'rgba(15, 23, 42, 0.45)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      justifyContent: 'flex-end',
      zIndex: 9999,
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
              {userToEdit ? `Edit ${title}` : `Add New ${title}`}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-lighter)', margin: '8px 0 0 0' }}>
              Define account details and user permissions.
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
          <form id="user-panel-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <User size={14} /> Full Name
              </label>
              <input 
                required
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                placeholder="e.g. Rahul Sharma"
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <Mail size={14} /> Email Address
              </label>
              <input 
                required
                type="email"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                placeholder="rahul@example.com"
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <Phone size={14} /> Phone Number
              </label>
              <input 
                required
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
                placeholder="+91 98765 43210"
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

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <ShieldCheck size={14} /> Select Role
              </label>
              <select 
                value={formData.role}
                onChange={e => setFormData({...formData, role: e.target.value})}
                style={{
                  padding: '16px 20px', borderRadius: '16px',
                  border: '1.5px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                  color: 'var(--text-main)', fontSize: '15px', outline: 'none',
                  cursor: 'pointer', appearance: 'none', position: 'relative',
                  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundPosition: 'right 20px center'
                }}
              >
                {title?.toLowerCase().includes('company') ? (
                  <>
                    <option value="Admin">Admin</option>
                    <option value="Standard User">Standard User</option>
                    <option value="Viewer">Viewer</option>
                  </>
                ) : (
                  <>
                    <option value="Transporter Admin">Transporter Admin</option>
                    <option value="Standard User">Standard User</option>
                    <option value="Viewer">Viewer</option>
                  </>
                )}
              </select>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '11px', fontWeight: '800', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '8px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                <Activity size={14} /> Account Status
              </label>
              <select 
                value={formData.status}
                onChange={e => setFormData({...formData, status: e.target.value})}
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
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Suspended">Suspended</option>
                <option value="Blocked">Blocked</option>
              </select>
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
            form="user-panel-form"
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
            {userToEdit ? 'Save Changes' : 'Create User'}
          </button>
        </div>

        <style>{`
          @keyframes slideInRight {
            from { transform: translateX(100%); }
            to { transform: translateX(0); }
          }
        `}</style>
      </div>
    </div>
  );

  return createPortal(panelContent, document.body);
};

export default UserPanel;
