import React, { useState } from 'react';
import { Package, Truck, Navigation, Search, Filter, Plus, Edit3, Copy, Trash2, CheckCircle2 } from 'lucide-react';
import PostLoadPanel from '../components/PostLoadPanel';
import AssignDriverModal from '../components/AssignDriverModal';

// Mock Data
const INITIAL_LOADS = [
  { id: 'LOD-10442', origin: 'Mumbai', destination: 'Delhi', weight: '4', containerType: 'Open', containerSize: '20', pricingStrategy: 'best_price', status: 'Active', price: 35000, date: '12 Apr 2026' },
  { id: 'LOD-10445', origin: 'Pune', destination: 'Bangalore', weight: '12', containerType: 'Closed', containerSize: '40', pricingStrategy: 'quick', status: 'Active', price: 58000, date: '14 Apr 2026' },
  { id: 'LOD-10488', origin: 'Chennai', destination: 'Kochi', weight: '2', containerType: 'Open', containerSize: '20', pricingStrategy: 'best_price', status: 'Draft', price: 18000, date: '15 Apr 2026' },
  { id: 'LOD-10491', origin: 'Delhi', destination: 'Mumbai', weight: '8', containerType: 'Trailer', containerSize: '40', pricingStrategy: 'quick', status: 'Completed', price: 72000, date: '01 Apr 2026' }
];

// Define transporter capability for mock filtering
const TRANSPORTER_CAPABILITY = {
  maxWeightTons: 5 // Transporter can only see loads <= 5 tons
};

const UserLoadManagement = ({ userRole }) => {
  const isCompany = userRole === 'company';
  
  // States
  const [activeTab, setActiveTab] = useState(isCompany ? 'Active' : 'Available');
  const [loads, setLoads] = useState(INITIAL_LOADS);
  
  // Panel/Modal states
  const [isPostPanelOpen, setIsPostPanelOpen] = useState(false);
  const [loadToEdit, setLoadToEdit] = useState(null);
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [loadToAssign, setLoadToAssign] = useState(null);

  // Filter loads based on role and tab
  const getFilteredLoads = () => {
    if (isCompany) {
      return loads.filter(l => l.status === activeTab);
    } else {
      if (activeTab === 'Available') {
        // Filter out loads that exceed transporter capability
        return loads.filter(l => l.status === 'Active' && parseInt(l.weight) <= TRANSPORTER_CAPABILITY.maxWeightTons);
      }
      return loads.filter(l => l.status === activeTab);
    }
  };

  const filteredLoads = getFilteredLoads();

  // --- Company Actions ---
  const handleSaveLoad = (loadData) => {
    const existingIdx = loads.findIndex(l => l.id === loadData.id);
    if (existingIdx >= 0) {
      const newLoads = [...loads];
      newLoads[existingIdx] = loadData;
      setLoads(newLoads);
    } else {
      setLoads([loadData, ...loads]);
    }
  };

  const handleDuplicateLoad = (load) => {
    const duplicate = { ...load, id: `LOD-${Math.floor(Math.random() * 90000) + 10000}`, status: 'Draft', date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) };
    setLoads([duplicate, ...loads]);
    setActiveTab('Draft');
  };

  const handleCancelLoad = (id) => {
    setLoads(loads.map(l => l.id === id ? { ...l, status: 'Cancelled' } : l));
  };

  // --- Transporter Actions ---
  const handleAcceptLoad = (load) => {
    setLoadToAssign(load);
    setIsAssignModalOpen(true);
  };

  const handleAssignDriver = (loadId, driverId, vehicleId) => {
    setLoads(loads.map(l => l.id === loadId ? { ...l, status: 'Assigned', driverId, vehicleId } : l));
    setActiveTab('Assigned');
  };

  // UI Helpers
  const Badge = ({ text, type }) => {
    let bg = '#F1F5F9', color = '#64748B';
    if (type === 'success' || text === 'Active' || text === 'Completed') { bg = 'var(--semantic-success-bg)'; color = 'var(--semantic-success-text)'; }
    if (type === 'warning' || text === 'Draft' || text === 'Assigned') { bg = 'var(--semantic-warning-bg)'; color = 'var(--semantic-warning-text)'; }
    if (type === 'error' || text === 'Cancelled') { bg = 'var(--semantic-error-bg)'; color = 'var(--semantic-error-text)'; }
    if (type === 'info' || text === 'quick') { bg = 'var(--primary-light)'; color = 'var(--primary-blue)'; }
    
    return <span style={{ fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', backgroundColor: bg, color: color }}>{text === 'best_price' ? 'Best Price' : text === 'quick' ? 'Quick dispatch' : text}</span>;
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
      
      {/* Header */}
      <div style={{ padding: '24px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>
            {isCompany ? 'My Posted Loads' : 'Load Marketplace'}
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>
            {isCompany ? 'Manage your load postings, drafts, and tracking.' : 'Find and accept available loads matching your fleet capability.'}
          </p>
        </div>
        
        {isCompany && (
          <button onClick={() => { setLoadToEdit(null); setIsPostPanelOpen(true); }} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 4px 12px rgba(62,99,221,0.2)' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'} onMouseOut={e=>e.currentTarget.style.transform='none'}>
            <Plus size={18} /> Post New Load
          </button>
        )}
      </div>

      {/* Tabs & Filters */}
      <div style={{ padding: '16px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '24px' }}>
          {(isCompany ? ['Active', 'Draft', 'Completed', 'Cancelled'] : ['Available', 'Assigned', 'Completed']).map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              style={{ background: 'none', border: 'none', padding: '8px 0', fontSize: '14px', fontWeight: '600', color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)', borderBottom: activeTab === tab ? '2px solid var(--primary-blue)' : '2px solid transparent', cursor: 'pointer', transition: 'all 0.2s' }}
            >
              {tab}
            </button>
          ))}
        </div>
        
        {!isCompany && activeTab === 'Available' && (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--bg-color)', padding: '6px 12px', borderRadius: '20px' }}>
            <Filter size={14} color="var(--primary-blue)" /> Filtering loads up to {TRANSPORTER_CAPABILITY.maxWeightTons} Tons
          </div>
        )}
      </div>

      {/* Load List */}
      <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
        {filteredLoads.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-lighter)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <Package size={48} opacity={0.5} />
            <div style={{ fontSize: '16px', fontWeight: '500' }}>No loads found in {activeTab}.</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {filteredLoads.map(load => (
              <div key={load.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px', boxShadow: 'var(--shadow-sm)', transition: 'box-shadow 0.2s, transform 0.2s' }} onMouseOver={e=>{e.currentTarget.style.boxShadow='var(--shadow-md)'; e.currentTarget.style.transform='translateY(-2px)';}} onMouseOut={e=>{e.currentTarget.style.boxShadow='var(--shadow-sm)'; e.currentTarget.style.transform='none';}}>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-lighter)', marginBottom: '4px' }}>{load.date}</div>
                    <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {load.id} <Badge text={load.status} />
                    </div>
                  </div>
                  <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-blue)' }}>
                    ₹{load.price.toLocaleString('en-IN')}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '20px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px' }}>
                  <Navigation size={18} color="var(--primary-blue)" />
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.origin} <span style={{ color: 'var(--text-lighter)', margin: '0 4px' }}>→</span> {load.destination}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>{load.weight} Tons • {load.containerSize}ft {load.containerType}</div>
                  </div>
                </div>

                {isCompany ? (
                  // Company Actions
                  <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                    {(load.status === 'Draft' || load.status === 'Active') && (
                      <button onClick={() => { setLoadToEdit(load); setIsPostPanelOpen(true); }} style={actionBtnStyle}><Edit3 size={14}/> Edit</button>
                    )}
                    <button onClick={() => handleDuplicateLoad(load)} style={actionBtnStyle}><Copy size={14}/> Duplicate</button>
                    {(load.status === 'Active' || load.status === 'Draft') && (
                      <button onClick={() => handleCancelLoad(load.id)} style={{...actionBtnStyle, color: 'var(--semantic-error-text)', borderColor: 'var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)'}}><Trash2 size={14}/> Cancel</button>
                    )}
                  </div>
                ) : (
                  // Transporter Actions
                  <div style={{ display: 'flex', gap: '8px', borderTop: '1px solid var(--border-light)', paddingTop: '16px' }}>
                    {load.status === 'Active' && activeTab === 'Available' ? (
                      <button onClick={() => handleAcceptLoad(load)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                        <CheckCircle2 size={16}/> Accept & Assign
                      </button>
                    ) : (
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {load.status === 'Assigned' && `Assigned to: ${load.driverId} (${load.vehicleId})`}
                      </div>
                    )}
                  </div>
                )}

              </div>
            ))}
          </div>
        )}
      </div>

      <PostLoadPanel 
        isOpen={isPostPanelOpen} 
        onClose={() => setIsPostPanelOpen(false)} 
        onSave={handleSaveLoad} 
        loadToEdit={loadToEdit} 
      />

      <AssignDriverModal 
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onAssign={handleAssignDriver}
        loadDetails={loadToAssign}
      />
    </div>
  );
};

const actionBtnStyle = { flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-muted)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', transition: 'all 0.2s' };

export default UserLoadManagement;
