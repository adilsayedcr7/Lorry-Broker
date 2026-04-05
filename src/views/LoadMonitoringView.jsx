import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, ChevronDown, Download, MapPin, Truck, AlertCircle, Package, IndianRupee, Clock, ArrowUpDown, ArrowUp, ArrowDown, ShieldAlert, FileText, X, Users, MessageSquare } from 'lucide-react';

const LOAD_TYPES = ['Untouched', 'Private', 'Failed', 'Rejected', 'Expired', 'High-Value', 'Fragile'];

const STATUS_COLORS = {
  'Untouched': { dot: 'var(--text-muted)', bg: 'var(--bg-color)', text: 'var(--text-muted)' },
  'Private': { dot: 'var(--primary-blue)', bg: 'var(--primary-light)', text: 'var(--primary-blue)' },
  'Failed': { dot: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)', text: 'var(--semantic-error-text)' },
  'Rejected': { dot: '#ea580c', bg: '#ffedd5', text: '#ea580c' },
  'Expired': { dot: 'var(--text-main)', bg: 'var(--border-light)', text: 'var(--text-main)' },
  'High-Value': { dot: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)', text: 'var(--semantic-success-text)' },
  'Fragile': { dot: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)', text: 'var(--semantic-info-text)' },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const COMPANIES = ['Reliance Retail', 'Tata Motors', 'ITC Limited', 'Delhivery Hub', 'BlueDart Auth', 'Karan Freight', 'Alpha Tech'];
const TRANSPORTERS = ['Ramesh Logistics', 'VRL Travels', 'Safe Transit', 'Patel Transports', 'Karan Logistics', 'Kerala Freight', 'National Carriers'];

const generateLoads = () => {
  const categories = ['Electronics', 'Pharmaceuticals', 'FMCG', 'Automotive Parts', 'Textiles', 'Heavy Machinery'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Hyderabad', 'Ahmedabad', 'Surat', 'Jaipur'];
  const vehicles = ['20ft Open', '32ft Container', '14ft Eicher', '40ft Trailer', 'Reefer Truck'];
  
  const loads = [];
  for (let i = 0; i < 94; i++) {
    const id = `LOD-${String(800001 + i).padStart(7, '0')}`;
    const status = LOAD_TYPES[i % LOAD_TYPES.length];
    const from = cities[i % cities.length];
    const to = cities[(i + 4) % cities.length];
    
    const day = ((i * 3 + 7) % 28) + 1;
    const expDay = day + 3 > 28 ? 5 : day + 3;
    const monthIdx = (i % 6); 
    
    let basePrice = 15000 + (i * 2000) % 80000;
    let isHighValue = false;
    let isFragile = false;

    if (status === 'High-Value') { basePrice += 150000; isHighValue = true; }
    if (status === 'Fragile') { isFragile = true; }
    if (basePrice > 100000) isHighValue = true;

    // Generate Applicants
    const appCount = status === 'Untouched' || status === 'Expired' || status === 'Rejected' ? 0 : Math.floor(Math.random() * 5) + 1;
    const applicants = [];
    for(let j=0; j<appCount; j++) {
      applicants.push({
        id: `APP-${j+100}`,
        transporterName: TRANSPORTERS[(i+j) % TRANSPORTERS.length],
        rating: (4.0 + Math.random()).toFixed(1),
        bidPrice: basePrice - 1000 + (Math.random() * 5000),
        date: `${day} ${MONTHS[monthIdx]} 14:00`
      });
    }

    loads.push({
      id,
      route: `${from} → ${to}`,
      category: categories[i % categories.length],
      status: status,
      vehicleReq: vehicles[i % vehicles.length],
      price: basePrice,
      weight: `${1 + (i % 20)} Tons`,
      createdDate: `${day} ${MONTHS[monthIdx]} 2026, 10:00 AM`,
      expiryDate: `${expDay} ${MONTHS[monthIdx]} 2026, 18:00`,
      company: COMPANIES[i % COMPANIES.length],
      applicantsCount: appCount,
      applicants: applicants,
      assignedTransporter: status === 'Private' || status === 'High-Value' || status === 'Fragile' ? (appCount > 0 ? applicants[0].transporterName : '--') : '--',
      isHighValue,
      isFragile,
      isInsuranceRequired: isHighValue || isFragile || (i % 5 === 0),
      rejections: status === 'Rejected' || status === 'Failed' ? [
        { transporterAuth: TRANSPORTERS[i % TRANSPORTERS.length], reason: 'Price too low', date: `${day+1} ${MONTHS[monthIdx]}`},
        { transporterAuth: TRANSPORTERS[(i+1) % TRANSPORTERS.length], reason: 'Vehicle unavailable', date: `${day+1} ${MONTHS[monthIdx]}`}
      ] : []
    });
  }
  return loads;
};

const allLoads = generateLoads();
const loadCounts = LOAD_TYPES.reduce((acc, type) => {
  acc[type] = allLoads.filter(l => l.status === type).length;
  return acc;
}, { 'All Loads': allLoads.length });

const LoadDetailDrawer = ({ load, onClose }) => {
  const [activeTab, setActiveTab] = useState('Cargo Details');
  const [notes, setNotes] = useState('');

  if (!load) return null;

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        onClick={onClose}
        style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 1000, animation: 'fadeIn 0.2s ease-out forwards' }} 
      />
      {/* Drawer */}
      <div style={{
        position: 'fixed', top: '16px', bottom: '16px', right: '16px', width: '600px',
        backgroundColor: 'var(--card-bg)', borderRadius: '24px', boxShadow: 'var(--shadow-xl)', 
        zIndex: 1001, display: 'flex', flexDirection: 'column', overflow: 'hidden', border: '1px solid var(--border-medium)',
        animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}>
        <style>{`
          @keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }
          @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        `}</style>
        
        {/* Header */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <h2 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-main)', margin: 0 }}>{load.id}</h2>
              <div style={{ padding: '4px 10px', borderRadius: '8px', backgroundColor: STATUS_COLORS[load.status].bg, color: STATUS_COLORS[load.status].text, fontSize: '12px', fontWeight: '700' }}>
                {load.status}
              </div>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              <MapPin size={14} /> {load.route}
            </p>
          </div>
          <button onClick={onClose} style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <X size={16} color="var(--text-muted)" />
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-light)', padding: '0 24px', gap: '24px', backgroundColor: 'var(--card-bg)' }}>
          {['Cargo Details', 'Applicants', 'Rejections', 'Admin Notes'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '16px 0', border: 'none', background: 'none', fontSize: '14px', fontWeight: activeTab === tab ? '700' : '500',
              color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)', cursor: 'pointer', borderBottom: activeTab === tab ? '2px solid var(--primary-blue)' : '2px solid transparent'
            }}>
              {tab} {tab === 'Applicants' && <span style={{ padding: '2px 6px', borderRadius: '10px', backgroundColor: 'var(--border-light)', fontSize: '11px', color: 'var(--text-main)', marginLeft: '6px' }}>{load.applicantsCount}</span>}
              {tab === 'Rejections' && load.rejections.length > 0 && <span style={{ padding: '2px 6px', borderRadius: '10px', backgroundColor: '#fee2e2', fontSize: '11px', color: '#ef4444', marginLeft: '6px' }}>{load.rejections.length}</span>}
            </button>
          ))}
        </div>

        {/* Content area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', backgroundColor: 'var(--card-bg)' }}>
          
          {activeTab === 'Cargo Details' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '16px' }}>
                <div style={{ padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Shipper Company</div>
                  <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{load.company}</div>
                </div>
                <div style={{ padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Offered Budget</div>
                  <div style={{ fontSize: '16px', fontWeight: '800', color: 'var(--primary-blue)' }}>₹ {new Intl.NumberFormat('en-IN').format(load.price)}</div>
                </div>
              </div>

              <div>
                <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', borderBottom: '1px solid var(--border-light)', paddingBottom: '8px', marginBottom: '16px' }}>Consignment Specifications</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                  <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Category</span><span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.category}</span></div>
                  <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Weight</span><span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.weight}</span></div>
                  <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Required Vehicle</span><span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.vehicleReq}</span></div>
                  <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Assigned Transporter</span><span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.assignedTransporter}</span></div>
                  <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Posted Date</span><span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>{load.createdDate}</span></div>
                  <div><span style={{ display: 'block', fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>Validity / Expiry</span><span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--semantic-error-text)' }}>{load.expiryDate}</span></div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {load.isHighValue && <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}><ShieldAlert size={14} /> High-Value Item</div>}
                {load.isFragile && <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', backgroundColor: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}><Package size={14} /> Fragile Handling</div>}
                {load.isInsuranceRequired && <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', backgroundColor: '#f3e8ff', color: '#7e22ce', borderRadius: '20px', fontSize: '12px', fontWeight: '700' }}><AlertCircle size={14} /> Insurance Required</div>}
              </div>
            </div>
          )}

          {activeTab === 'Applicants' && (
            <div>
              {load.applicants.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  <Users size={32} color="var(--border-medium)" style={{ margin: '0 auto 12px auto' }} />
                  No transporters have applied for this load yet.
                </div>
              ) : (
                <div style={{ border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                      <tr>
                        <th style={{ padding: '12px 16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>Transporter</th>
                        <th style={{ padding: '12px 16px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>Rating</th>
                        <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>Bid Price</th>
                        <th style={{ padding: '12px 16px', textAlign: 'right', fontSize: '12px', color: 'var(--text-muted)', fontWeight: '600' }}>Applied on</th>
                      </tr>
                    </thead>
                    <tbody>
                      {load.applicants.map((app, i) => (
                        <tr key={i} style={{ borderBottom: i !== load.applicants.length - 1 ? '1px solid var(--border-light)' : 'none' }}>
                          <td style={{ padding: '14px 16px', fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{app.transporterName}</td>
                          <td style={{ padding: '14px 16px', fontSize: '13px', color: 'var(--text-main)', textAlign: 'center' }}>⭐ {app.rating}</td>
                          <td style={{ padding: '14px 16px', fontSize: '14px', fontWeight: '700', color: 'var(--primary-blue)', textAlign: 'right' }}>₹ {new Intl.NumberFormat('en-IN').format(app.bidPrice)}</td>
                          <td style={{ padding: '14px 16px', fontSize: '12px', color: 'var(--text-muted)', textAlign: 'right' }}>{app.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {activeTab === 'Rejections' && (
             <div>
              {load.rejections.length === 0 ? (
                 <div style={{ textAlign: 'center', padding: '40px', color: 'var(--text-muted)' }}>
                  <ShieldAlert size={32} color="var(--border-medium)" style={{ margin: '0 auto 12px auto' }} />
                  No rejections or failed assignments recorded.
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {load.rejections.map((rej, i) => (
                    <div key={i} style={{ padding: '16px', borderRadius: '12px', border: '1px solid #fecaca', backgroundColor: '#fef2f2', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: '#991b1b' }}>{rej.transporterAuth}</span>
                        <span style={{ fontSize: '12px', color: '#b91c1c' }}>{rej.date}</span>
                      </div>
                      <p style={{ fontSize: '13px', color: '#7f1d1d', margin: 0, fontWeight: '500' }}>Reason: "{rej.reason}"</p>
                    </div>
                  ))}
                </div>
              )}
             </div>
          )}

          {activeTab === 'Admin Notes' && (
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '0 0 16px 0' }}>Internal notes regarding the handling, assignment overrides, or issues concerning this load entry.</p>
              <textarea 
                value={notes}
                onChange={e => setNotes(e.target.value)}
                placeholder="Type internal tracking notes here..."
                style={{ flex: 1, minHeight: '300px', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', outline: 'none', resize: 'none' }}
              />
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '16px' }}>
                <button style={{ padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>Save Notes</button>
              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
};


const LoadMonitoringView = () => {
  const [loadsList, setLoadsList] = useState(allLoads);
  const [activeTab, setActiveTab] = useState('All Loads');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredRow, setHoveredRow] = useState(null);
  
  const [sortField, setSortField] = useState('price'); 
  const [sortDir, setSortDir] = useState('desc');
  const [selectedLoadId, setSelectedLoadId] = useState(null);

  const tabs = ['All Loads', ...LOAD_TYPES];
  const perPage = 10;

  const filteredLoads = useMemo(() => {
    let result = loadsList.filter(l => {
      if (activeTab !== 'All Loads' && l.status !== activeTab) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return l.id.toLowerCase().includes(q) || l.route.toLowerCase().includes(q) || l.category.toLowerCase().includes(q) || l.company.toLowerCase().includes(q);
      }
      return true;
    });

    result.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [loadsList, activeTab, searchQuery, sortField, sortDir]);

  const totalPages = Math.ceil(filteredLoads.length / perPage);
  const paginatedLoads = filteredLoads.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => { setCurrentPage(1); }, [activeTab, searchQuery]);

  const handleSort = (field) => {
    if (sortField === field) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const selectedLoadDetails = allLoads.find(l => l.id === selectedLoadId);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%', position: 'relative' }}>
      
      {/* Header */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Load Monitoring</h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>Manage lifecycle and visibility of {loadCounts['All Loads']} pre-trip loads. Track untouched, rejected, expired, and high-value pre-trip loads.</p>
        </div>
        <button style={{ padding: '10px 18px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}>
          <Download size={16} /> Export Data
        </button>
      </div>

      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        
        {/* Top Tabs */}
        <div style={{ display: 'flex', gap: '8px', padding: '0 24px', borderBottom: '1px solid var(--border-medium)', overflowX: 'auto', flexShrink: 0, scrollbarWidth: 'none' }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '16px 4px', border: 'none', background: 'none', cursor: 'pointer', fontSize: '14px', fontWeight: activeTab === tab ? '600' : '500', color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)', borderBottom: activeTab === tab ? '2px solid var(--primary-blue)' : '2px solid transparent', marginRight: '16px', transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px' }}>
              {tab}
              <span style={{ padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '600', backgroundColor: activeTab === tab ? 'var(--primary-light)' : 'var(--bg-color)', color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-lighter)' }}>{loadCounts[tab]}</span>
            </button>
          ))}
        </div>

        {/* Filters & Search */}
        <div style={{ padding: '16px 24px', display: 'flex', gap: '16px', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexShrink: 0 }}>
          <div style={{ position: 'relative', width: '340px', display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 12px', transition: 'all 0.2s' }}>
            <Search size={16} color="var(--text-lighter)" />
            <input type="text" placeholder="Search Load ID, Route, Category, Shipper..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px', color: 'var(--text-main)' }} />
          </div>
          <div style={{ flex: 1 }} />
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>Showing <strong>{filteredLoads.length}</strong> matching loads</span>
        </div>

        {/* Data Table */}
        <div style={{ flex: 1, overflow: 'auto', padding: '0 24px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1300px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 10 }}>
              <tr>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}><SortableHeader label="Load ID" field="id" sortField={sortField} sortDir={sortDir} onSort={handleSort} /></th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}><SortableHeader label="Route & Category" field="route" sortField={sortField} sortDir={sortDir} onSort={handleSort} /></th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}><SortableHeader label="Company" field="company" sortField={sortField} sortDir={sortDir} onSort={handleSort} /></th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}><SortableHeader label="Requirement" field="vehicleReq" sortField={sortField} sortDir={sortDir} onSort={handleSort} /></th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}><SortableHeader label="Timing" field="createdDate" sortField={sortField} sortDir={sortDir} onSort={handleSort} /></th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}><SortableHeader label="Price & Status" field="price" sortField={sortField} sortDir={sortDir} onSort={handleSort} /></th>
                <th style={{ padding: '16px 12px', textAlign: 'right', borderBottom: '1px solid var(--border-medium)' }}><span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Actions</span></th>
              </tr>
            </thead>
            <tbody>
              {paginatedLoads.map(load => (
                <tr key={load.id} onMouseEnter={() => setHoveredRow(load.id)} onMouseLeave={() => setHoveredRow(null)} style={{ borderBottom: '1px solid var(--border-light)', backgroundColor: hoveredRow === load.id ? 'var(--bg-color)' : 'transparent', transition: 'background-color 0.15s' }}>
                  
                  {/* Load ID & Badges */}
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <span onClick={() => setSelectedLoadId(load.id)} style={{ fontSize: '14px', fontWeight: '700', color: 'var(--primary-blue)', cursor: 'pointer' }}>{load.id}</span>
                      <div style={{ display: 'flex', gap: '4px' }}>
                        {load.isHighValue && <div title="High Value" style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', fontSize: '10px', fontWeight: '700' }}>HV</div>}
                        {load.isFragile && <div title="Fragile Cargo" style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)', fontSize: '10px', fontWeight: '700' }}>FRG</div>}
                        {load.isInsuranceRequired && <div title="Insurance Mandatory" style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: '#f3e8ff', color: '#7e22ce', fontSize: '10px', fontWeight: '700' }}>INS</div>}
                      </div>
                    </div>
                  </td>
                  
                  {/* Route & Category */}
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={13} color="var(--text-lighter)" /> {load.route}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', marginLeft: '2px' }}><Package size={12}/> {load.category} ({load.weight})</span>
                    </div>
                  </td>

                  {/* Company */}
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{load.company}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Shipper</span>
                    </div>
                  </td>

                  {/* Requirement & Applicants */}
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}><Truck size={13} color="var(--text-lighter)" /> {load.vehicleReq}</span>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: load.applicantsCount > 0 ? 'var(--primary-blue)' : 'var(--text-lighter)' }}>{load.applicantsCount} Applicants</span>
                    </div>
                  </td>

                  {/* Timing */}
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }} title="Posted"><Clock size={11} /> {load.createdDate}</span>
                      <span style={{ fontSize: '12px', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500' }} title="Expiry">Exp: {load.expiryDate}</span>
                    </div>
                  </td>

                  {/* Price & Status */}
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(load.price)}</span>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '2px 8px', borderRadius: '6px', backgroundColor: STATUS_COLORS[load.status].bg, color: STATUS_COLORS[load.status].text, fontSize: '11px', fontWeight: '700' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: STATUS_COLORS[load.status].dot }} /> {load.status}
                      </div>
                    </div>
                  </td>

                  {/* Actions */}
                  <td style={{ padding: '16px 12px', textAlign: 'right' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '8px' }}>
                      <button onClick={() => setSelectedLoadId(load.id)} style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}>
                        View Load
                      </button>
                      <button style={{ padding: '6px 10px', borderRadius: '6px', border: '1px solid var(--primary-blue)', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s' }} onMouseOver={(e) => e.currentTarget.style.filter = 'brightness(0.95)'} onMouseOut={(e) => e.currentTarget.style.filter = 'brightness(1)'}>
                        Assign Manually
                      </button>
                      <button title="Cancel Load" style={{ padding: '6px', borderRadius: '6px', border: '1px solid transparent', backgroundColor: 'transparent', color: 'var(--semantic-error-text)', cursor: 'pointer', transition: 'all 0.15s' }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--semantic-error-bg)'; e.currentTarget.style.border = '1px solid #fecaca'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.border = '1px solid transparent'; }}>
                        <X size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {paginatedLoads.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: '60px 20px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    <FileText size={40} color="var(--border-medium)" style={{ margin: '0 auto 16px auto' }} />
                    <p style={{ margin: 0, fontSize: '14px', fontWeight: '500' }}>No active loads match your criteria.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Showing {((currentPage - 1) * perPage) + 1 || 0} to {Math.min(currentPage * perPage, filteredLoads.length)} of {filteredLoads.length} entries</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <PaginationBtn disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</PaginationBtn>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
               let pageNum = i + 1;
               if (totalPages > 5 && currentPage > 3) {
                 pageNum = currentPage - 2 + i;
                 if (pageNum > totalPages) pageNum = totalPages - 4 + i;
               }
               return <PaginationBtn key={pageNum} active={currentPage === pageNum} onClick={() => setCurrentPage(pageNum)}>{pageNum}</PaginationBtn>;
            })}
            <PaginationBtn disabled={currentPage >= totalPages || totalPages === 0} onClick={() => setCurrentPage(p => p + 1)}>Next</PaginationBtn>
          </div>
        </div>

      </div>

      <LoadDetailDrawer load={selectedLoadDetails} onClose={() => setSelectedLoadId(null)} />
    </div>
  );
};

// Sub-components
const SortableHeader = ({ label, field, sortField, sortDir, onSort }) => (
  <button onClick={() => onSort(field)} style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', border: 'none', background: 'none', padding: 0, fontSize: 'var(--body-sm)', fontWeight: '600', color: sortField === field ? 'var(--primary-blue)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-main)'} onMouseOut={(e) => e.currentTarget.style.color = sortField === field ? 'var(--primary-blue)' : 'var(--text-muted)'}>
    {label}
    {sortField === field ? (sortDir === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />) : <ArrowUpDown size={12} style={{ opacity: 0.4 }} />}
  </button>
);

const PaginationBtn = ({ children, active, disabled, onClick }) => (
  <button onClick={onClick} disabled={disabled} style={{ minWidth: '30px', height: '30px', borderRadius: active ? '8px' : '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: active ? 'var(--primary-blue)' : 'transparent', color: active ? 'var(--card-bg)' : disabled ? 'var(--disabled-text)' : 'var(--text-main)', fontSize: 'var(--body-sm)', fontWeight: active ? '600' : '500', cursor: disabled ? 'not-allowed' : 'pointer', border: active ? 'none' : disabled ? 'none' : '1px solid var(--border-light)', transition: 'all 0.15s' }} onMouseOver={(e) => { if (!active && !disabled) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }} onMouseOut={(e) => { if (!active && !disabled) e.currentTarget.style.backgroundColor = 'transparent'; }}>
    {children}
  </button>
);

export default LoadMonitoringView;
