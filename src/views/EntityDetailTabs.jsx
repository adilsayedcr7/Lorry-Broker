import React, { useState, useEffect } from 'react';
import { Star, Download, Plus, Edit3, Eye, EyeOff, Flag, FileText, AlertTriangle, Trash2, ChevronLeft, ChevronRight, Search, Calendar, ArrowUpDown, Clock, Shield, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import * as tripService from '../services/tripService';
import * as transactionService from '../services/transactionService';
import * as personnelService from '../services/personnelService';
import * as addressService from '../services/addressService';
import * as supportService from '../services/supportService';
import * as reviewService from '../services/reviewService';
import * as rewardService from '../services/rewardService';

import UserPanel from '../components/UserPanel';
import ConfirmationModal from '../components/ConfirmationModal';
import TripTemplatePanel from '../components/TripTemplatePanel';

/* ===== STATUS BADGE ===== */
const STATUS_STYLES = {
  Active: { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)' }, 
  Completed: { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)' },
  Paid: { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)' }, 
  Success: { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)' },
  Approved: { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)' }, 
  Resolved: { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)' },
  Pending: { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)' }, 
  'In Escrow': { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)' },
  'Under Investigation': { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)' }, 
  Hold: { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)' },
  Flagged: { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)' },
  Cancelled: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)' }, 
  Failed: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)' },
  Rejected: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)' }, 
  Overdue: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)' },
  Escalated: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)' },
  Orphan: { bg: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)', border: 'var(--semantic-info-border)' }, 
  Reversed: { bg: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)', border: 'var(--semantic-info-border)' },
  Open: { bg: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)', border: 'var(--semantic-info-border)' }, 
  Hidden: { bg: 'var(--disabled-bg)', color: 'var(--text-muted)', border: 'var(--border-medium)' },
  Inactive: { bg: 'var(--disabled-bg)', color: 'var(--text-muted)', border: 'var(--border-medium)' }, 
  Suspended: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)' },
  Urgent: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)' }, 
  High: { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)' },
  Medium: { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)' }, 
  Low: { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)' },
};
export { STATUS_STYLES };

const Badge = ({ status }) => {
  const s = STATUS_STYLES[status] || { bg: '#F1F5F9', color: '#64748B', border: '#E2E8F0' };
  return <span style={{ fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '20px', backgroundColor: s.bg, color: s.color, border: `1px solid ${s.border}`, whiteSpace: 'nowrap', display: 'inline-block' }}>{status}</span>;
};

/* ===== MOCK DATA ===== */
const statuses = ['Active','Completed','Cancelled','Orphan'];
const drivers = ['Suresh K.','Mohammed A.','Vikram R.','Prakash J.','Rajesh M.'];
const vehicles = ['KA-01-AB-1234','MH-12-CD-5678','TN-09-EF-9012','KL-07-GH-3456','DL-04-IJ-7890'];
const transporters = ['FastHaul Trans','SpeedLine Carriers','OmniHaul LLP','PrimeLoad Co','RoadKing Movers'];
const locations = ['Mumbai','Delhi','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Kochi','Jaipur','Ahmedabad'];
const payStatuses = ['Paid','Pending','In Escrow','Failed'];

const mockTrips = Array.from({length:35}, (_,i) => {
  const s = statuses[i%4]; return { id:`TRP-${100000+i}`, status:s, pickup:locations[i%10], drop:locations[(i+3)%10], driver:drivers[i%5], vehicle:vehicles[i%5], transporter:transporters[i%5], startDate:`${(i%28)+1} Mar 2026`, endDate:s==='Active'?'—':`${(i%28)+3} Mar 2026`, amount:`₹${(10000+Math.floor(Math.random()*40000)).toLocaleString('en-IN')}`, paymentStatus:payStatuses[i%4] };
});
const mockTransactions = Array.from({length:25}, (_,i) => ({
  id:`TXN-${900000+i}`, date:`${(i%28)+1} Mar 2026, ${9+i%12}:${String(i*7%60).padStart(2,'0')} ${i%2?'PM':'AM'}`, type:['Escrow Load','Advance Release','Final Settlement','Refund'][i%4], amount:`₹${(5000+Math.floor(Math.random()*30000)).toLocaleString('en-IN')}`, tripId:`TRP-${100000+i}`, method:['UPI','Net Banking','Card','UPI'][i%4], gatewayRef:`RPY${Math.floor(Math.random()*999999999)}`, status:['Success','Failed','Pending','Reversed'][i%4], failureReason:i%4===1?'Insufficient funds':null,
}));
const mockInvoices = Array.from({length:15}, (_,i) => { const a=8000+Math.floor(Math.random()*20000); return { id:`INV-${500000+i}`, date:`${(i%28)+1} Mar 2026`, tripId:`TRP-${100000+i}`, amount:`₹${a.toLocaleString('en-IN')}`, gst:`₹${Math.floor(a*0.18).toLocaleString('en-IN')}`, status:['Paid','Pending','Overdue'][i%3] }; });
const mockTemplates = [
  { id:1, name:'Mumbai-Delhi Express', route:'Mumbai → Delhi', vehicleType:'Container', cargoType:'FMCG', estimatedCost:'₹35,000', createdDate:'15 Jan 2026' },
  { id:2, name:'Bangalore-Chennai Shuttle', route:'Bangalore → Chennai', vehicleType:'Open Truck', cargoType:'Electronics', estimatedCost:'₹18,000', createdDate:'20 Jan 2026' },
  { id:3, name:'Kochi-Coimbatore Run', route:'Kochi → Coimbatore', vehicleType:'Closed Body', cargoType:'Textiles', estimatedCost:'₹12,500', createdDate:'01 Feb 2026' },
  { id:4, name:'Delhi-Jaipur Standard', route:'Delhi → Jaipur', vehicleType:'Flatbed', cargoType:'Construction', estimatedCost:'₹22,000', createdDate:'10 Feb 2026' },
  { id:5, name:'Pune-Mumbai Local', route:'Pune → Mumbai', vehicleType:'Mini Truck', cargoType:'Perishables', estimatedCost:'₹8,000', createdDate:'25 Feb 2026' },
];
const mockDisputes = Array.from({length:8}, (_,i) => ({
  id:`DIS-${String(i+1).padStart(3,'0')}`, tripId:`TRP-${100000+i*3}`, category:['Payment','Damage','Driver Conduct','Delay','Payment','Overcharge','Route Deviation','Service Quality'][i], description:['Driver claims payment not received','Cargo damage during transit','Late delivery and rude behavior','Delayed pickup by 6 hours','Partial payment dispute','Excess charges on toll','Unauthorized route change','Poor packaging by transporter'][i], raisedOn:`${(i*3+5)} Mar 2026`, status:['Open','Under Investigation','Resolved','Escalated','Pending','Open','Resolved','Under Investigation'][i], resolver:['Unassigned','Ramesh P.','Suresh G.','Anita K.','Unassigned','Vikram R.','Priya S.','Deepak M.'][i], resolutionDate:i===2?'22 Mar 2026':i===6?'18 Mar 2026':'—', outcome:i===2?'Warning + ₹2,000 credit':i===6?'Route penalty applied':'—', hasEvidence:i%2===0,
}));
const mockReviews = Array.from({length:8}, (_,i) => ({
  tripId:`TRP-${100000+i*2}`, party:[`${drivers[i%5]} (Driver)`,`${transporters[i%5]} (Transporter)`][i%2], rating:[5,4,3,2,5,4,1,3][i], comment:['Excellent, on time delivery','Good service, slight delay','Average experience overall','Poor handling of cargo','Outstanding professionalism','Decent but communication lacking','Terrible service, multiple issues','Met expectations barely'][i], date:`${25-i*2} Mar 2026`, status:['Active','Active','Active','Flagged','Active','Active','Hidden','Active'][i],
}));
const mockTickets = Array.from({length:12}, (_,i) => ({
  id:[`CON-44${String(i+1).padStart(2,'0')}`][0], type:['Support','Dispute','Refund','Fund Release','Support','Dispute','Refund','Support','Fund Release','Dispute','Support','Refund'][i], requestType:['Request','Incident','Request','Request','Request','Incident','Request','Incident','Request','Incident','Request','Request'][i], subject:['Unable to add vehicle','Payment dispute','Refund for cancel','Escrow release','Login issues','Damage claim','Partial refund','Route mismatch','Fund release delay','Billing error','Profile update','Overcharge refund'][i], status:['Pending','Approved','Hold','Rejected','Resolved','Open','Pending','Escalated','Approved','Under Investigation','Resolved','Pending'][i], created:`${(i*2+3)} Mar 2026`, updated:`${(i*2+5)} Mar 2026`, priority:['Medium','High','Low','Urgent','Low','High','Medium','Urgent','Medium','High','Low','Medium'][i], tripId:i%3===0?null:`TRP-${100000+i}`, amount:i%3===0?null:`₹${(5000+i*3000).toLocaleString('en-IN')}`,
}));
const initNotes = [
  { id:1, text:'Company has been consistently late with KYC document submissions. Follow up required before next quarter.', addedBy:'Super Admin', date:'24 Mar 2026, 10:30 AM' },
  { id:2, text:'Spoke with company contact regarding payment dispute DIS-002. They will provide additional evidence by EOD.', addedBy:'Ramesh Patel', date:'20 Mar 2026, 03:15 PM' },
  { id:3, text:'Verified business address during on-site visit. Office is operational and matches registered address.', addedBy:'Anita Kumar', date:'15 Mar 2026, 11:45 AM' },
];

/* ===== SHARED COMPONENTS ===== */
const PER_PAGE = 10;

const Pagination = ({ currentPage, totalPages, onPageChange, totalItems }) => (
  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 28px', borderTop:'1px solid var(--border-light)', backgroundColor:'var(--bg-color)', borderBottomLeftRadius:'var(--card-radius)', borderBottomRightRadius:'var(--card-radius)', marginTop:'auto' }}>
    <span style={{ fontSize:'12px', color:'var(--text-lighter)' }}>Showing {Math.min((currentPage-1)*PER_PAGE+1, totalItems)}–{Math.min(currentPage*PER_PAGE, totalItems)} of {totalItems} entries</span>
    <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
      <button onClick={()=>onPageChange(Math.max(1,currentPage-1))} disabled={currentPage===1} style={{ width:'30px', height:'30px', borderRadius:'8px', border:'1px solid var(--border-medium)', backgroundColor:'var(--card-bg)', color:'var(--text-main)', cursor:currentPage===1?'default':'pointer', opacity:currentPage===1?0.4:1, display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.15s' }}>
        <ChevronLeft size={14}/>
      </button>
      {Array.from({length:Math.min(totalPages,5)},(_,i)=>{
        let p; const half=2;
        if(totalPages<=5) p=i+1;
        else if(currentPage<=3) p=i+1;
        else if(currentPage>=totalPages-2) p=totalPages-4+i;
        else p=currentPage-2+i;
        return <button key={p} onClick={()=>onPageChange(p)} style={{ width:'30px', height:'30px', borderRadius:'8px', border:p===currentPage?'none':'1px solid var(--border-medium)', backgroundColor:p===currentPage?'var(--primary-blue)':'var(--card-bg)', color:p===currentPage?'white':'var(--text-main)', cursor:'pointer', fontSize:'12px', fontWeight:'600', display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.15s' }}>{p}</button>;
      })}
      <button onClick={()=>onPageChange(Math.min(totalPages,currentPage+1))} disabled={currentPage===totalPages||totalPages===0} style={{ width:'30px', height:'30px', borderRadius:'8px', border:'1px solid var(--border-medium)', backgroundColor:'var(--card-bg)', color:'var(--text-main)', cursor:currentPage===totalPages?'default':'pointer', opacity:currentPage===totalPages?0.4:1, display:'flex', alignItems:'center', justifyContent:'center', transition:'all 0.15s' }}>
        <ChevronRight size={14}/>
      </button>
    </div>
  </div>
);

const StatCard = ({ icon, label, value, accent }) => (
  <div style={{ flex:'1 1 140px', padding:'16px 20px', borderRadius:'12px', border:'1px solid var(--border-light)', backgroundColor:'var(--card-bg)', transition:'all 0.15s' }}>
    <div style={{ fontSize:'11px', color:'var(--text-lighter)', marginBottom:'8px', textTransform:'uppercase', letterSpacing:'0.4px', display:'flex', alignItems:'center', gap:'6px' }}>
      <span style={{ fontSize:'14px' }}>{icon}</span> {label}
    </div>
    <div style={{ fontSize:'24px', fontWeight:'800', color: accent || 'var(--primary-blue)', letterSpacing:'-0.5px' }}>{value}</div>
  </div>
);

const Th = ({ children, style: s }) => (
  <th style={{ padding:'11px 16px', fontSize:'11px', fontWeight:'600', color:'var(--text-lighter)', textTransform:'uppercase', letterSpacing:'0.5px', textAlign:'left', borderBottom:'1px solid var(--border-medium)', whiteSpace:'nowrap', backgroundColor:'var(--bg-color)', position:'sticky', top:0, ...s }}>{children}</th>
);
const Td = ({ children, style: s }) => (
  <td style={{ padding:'12px 16px', color:'var(--text-main)', whiteSpace:'nowrap', fontSize:'13px', borderBottom:'1px solid var(--border-light)', ...s }}>{children}</td>
);
const TripLink = ({ id }) => <span style={{ color:'var(--primary-blue)', fontWeight:'600', cursor:'pointer', fontSize:'13px' }}>{id}</span>;
const SmallBtn = ({ icon, label, danger, primary, onClick }) => (
  <button onClick={onClick} style={{ display:'flex', alignItems:'center', gap:'4px', padding:'5px 12px', borderRadius:'6px', border:`1px solid ${danger?'#FECACA':primary?'var(--primary-blue)':'var(--border-medium)'}`, backgroundColor:danger?'#FEF2F2':primary?'var(--primary-blue)':'var(--card-bg)', color:danger?'#DC2626':primary?'white':'var(--text-main)', fontSize:'11px', fontWeight:'500', cursor:'pointer', whiteSpace:'nowrap', transition:'all 0.15s' }}>
    {icon} {label}
  </button>
);
const SearchBar = ({ value, onChange, placeholder }) => (
  <div style={{ display:'flex', alignItems:'center', gap:'8px', padding:'7px 14px', borderRadius:'8px', border:'1px solid var(--border-medium)', backgroundColor:'var(--card-bg)', minWidth:'240px' }}>
    <Search size={14} color="var(--text-lighter)"/>
    <input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder||'Search...'} style={{ border:'none', outline:'none', fontSize:'12px', color:'var(--text-main)', backgroundColor:'transparent', width:'100%' }}/>
  </div>
);
const SectionTitle = ({ title, children }) => (
  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 28px', borderBottom:'1px solid var(--border-light)' }}>
    <h3 style={{ fontSize:'13px', fontWeight:'600', color:'var(--text-main)', margin:0, textTransform:'uppercase', letterSpacing:'0.4px' }}>{title}</h3>
    {children}
  </div>
);

/* ===== RENDER TAB CONTENT ===== */
export const renderTabContent = (tab, d, roles) => {
  switch(tab) {
    case 'Account Users': return <AccountUsersTab d={d} roles={roles}/>;
    case 'Trip History': return <TripHistoryTab d={d} roles={roles}/>;
    case 'KYC Details': return <KYCDetailsTab d={d} roles={roles}/>;
    case 'Finance': return <FinanceTab d={d} roles={roles}/>;
    case 'Trip Templates': return <TripTemplatesTab d={d} roles={roles}/>;
    case 'Invoices': return <InvoicesTab d={d} roles={roles}/>;
    case 'Disputes': return <DisputesTab d={d} roles={roles}/>;
    case 'Reviews': return <ReviewsTab d={d} roles={roles}/>;
    case 'Notes': return <NotesTab d={d} roles={roles}/>;
    case 'Tickets': return <TicketsTab d={d} roles={roles}/>;
    default: return null;
  }
};

/* ===== TAB: ACCOUNT USERS ===== */
const companyUsers = [
  {name:'Ramesh Patel',email:'ramesh@fasttrack.com',phone:'+91 98765 43210',role:'Company Admin',status:'Active',lastLogin:'1 hr ago'},
  {name:'Sneha Iyer',email:'sneha@fasttrack.com',phone:'+91 87654 32109',role:'Operations Manager',status:'Active',lastLogin:'3 hrs ago'},
  {name:'John Doe',email:'johndoe@gmail.com',phone:'+91 91234 56789',role:'Standard User',status:'Active',lastLogin:'1 day ago'},
  {name:'Priya Menon',email:'priya@fasttrack.com',phone:'+91 99887 76655',role:'Standard User',status:'Inactive',lastLogin:'20 days ago'},
  {name:'Arjun Das',email:'arjun@fasttrack.com',phone:'+91 88776 65544',role:'Viewer',status:'Active',lastLogin:'5 hrs ago'},
];
const AccountUsersTab = ({d,roles}) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page,setPage]=useState(1);
  const [search,setSearch]=useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);
  const [confirmRemoval, setConfirmRemoval] = useState({ isOpen: false, userId: null, userEmail: null });

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const data = await personnelService.getPersonnelByEntity('company', d.id);
        setUsers(data && data.length > 0 ? data : companyUsers);
      } catch (err) {
        console.error('Error fetching company personnel:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchUsers();
  }, [d.id]);

  const filtered = users.filter(u=>!search||u.name.toLowerCase().includes(search.toLowerCase())||u.email.toLowerCase().includes(search.toLowerCase()));
  const tp=Math.max(1,Math.ceil(filtered.length/PER_PAGE));
  const pg=filtered.slice((page-1)*PER_PAGE,page*PER_PAGE);

  const handleSaveUser = async (userData) => {
    try {
      if (userToEdit) {
        await personnelService.updatePersonnel(userToEdit.id, userData);
        setUsers(users.map(u => u.id === userToEdit.id ? { ...u, ...userData } : u));
      } else {
        const newUser = await personnelService.addPersonnel({ ...userData, entityId: d.id, entityType: 'company' });
        setUsers([...users, { ...userData, id: newUser.id, lastLogin: 'Just now' }]);
      }
      setIsModalOpen(false);
      setUserToEdit(null);
    } catch (err) {
      console.error('Error saving company personnel:', err);
      alert('Failed to save user.');
    }
  };

  const handleRemoveUser = (user) => {
    setConfirmRemoval({ isOpen: true, userId: user.id, userEmail: user.email });
  };

  const confirmDelete = async () => {
    try {
      await personnelService.removePersonnel(confirmRemoval.userId);
      setUsers(users.filter(u => u.id !== confirmRemoval.userId));
      setConfirmRemoval({ isOpen: false, userId: null, userEmail: null });
    } catch (err) {
      console.error('Error removing personnel:', err);
    }
  };

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Loading staff accounts...</div>;

  return (<>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 28px',borderBottom:'1px solid var(--border-light)',flexWrap:'wrap',gap:'12px'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} users under this company</span>
      <div style={{display:'flex',alignItems:'center',gap:'10px',flexWrap:'wrap'}}>
        <SearchBar value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search users..."/>
        {roles.isSuperAdmin&&<button 
          onClick={() => { setUserToEdit(null); setIsModalOpen(true); }}
          style={{display:'flex',alignItems:'center',gap:'6px',padding:'8px 18px',borderRadius:'8px',backgroundColor:'var(--primary-blue)',color:'white',fontSize:'12px',fontWeight:'600',border:'none',cursor:'pointer'}}
        ><Plus size={14}/> Add User</button>}
      </div>
    </div>
    <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'800px'}}><thead><tr><Th>User Name</Th><Th>Email</Th><Th>Phone</Th><Th>Role</Th><Th>Status</Th><Th>Last Login</Th>{roles.isAdminOrAbove&&<Th>Actions</Th>}</tr></thead>
      <tbody>{pg.map((u,i)=>(<tr key={i} style={{transition:'background 0.1s'}} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
        <Td style={{fontWeight:'500'}}>{u.name}</Td><Td style={{color:'var(--text-muted)'}}>{u.email}</Td><Td>{u.phone}</Td><Td>{u.role}</Td><Td><Badge status={u.status}/></Td><Td style={{color:'var(--text-lighter)',fontSize:'12px'}}>{u.lastLogin}</Td>
        {roles.isAdminOrAbove&&<Td><div style={{display:'flex',gap:'6px'}}>
          <SmallBtn icon={<Edit3 size={12}/>} label="Edit" onClick={() => { setUserToEdit(u); setIsModalOpen(true); }} />
          {roles.isSuperAdmin&&<SmallBtn icon={<Trash2 size={12}/>} label="Remove" danger onClick={() => handleRemoveUser(u.email)} />}
        </div></Td>}
      </tr>))}</tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/>

    <UserPanel 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)} 
      onSave={handleSaveUser} 
      userToEdit={userToEdit}
      title="Company User"
    />

    <ConfirmationModal 
      isOpen={confirmRemoval.isOpen}
      onClose={() => setConfirmRemoval({ isOpen: false, userEmail: null })}
      onConfirm={confirmDelete}
      title="Remove User"
      message={`Are you sure you want to remove ${confirmRemoval.userEmail}? This will revoke their access to this company profile.`}
      type="danger"
      confirmLabel="Remove Access"
    />
  </>);
};

/* ===== TAB: TRIP HISTORY ===== */
const TripHistoryTab = ({ d, roles }) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      setLoading(true);
      try {
        const data = await tripService.getTripsByEntity('company', d.id);
        setTrips(data);
      } catch (err) {
        console.error('Error fetching company trips:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchTrips();
  }, [d.id]);

  const filtered = trips.filter(t => !search || t.id.toLowerCase().includes(search.toLowerCase()) || (t.pickup && t.pickup.toLowerCase().includes(search.toLowerCase())) || (t.drop && t.drop.toLowerCase().includes(search.toLowerCase())));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Retrieving Logistics History...</div>;

  return (
    <>
      <div style={{ display:'flex', gap:'12px', padding:'20px 28px', flexWrap:'wrap' }}>
        <StatCard icon="📦" label="Total Trips" value={trips.length}/>
        <StatCard icon="🟡" label="Active Trips" value={trips.filter(t=>t.status==='Active').length} accent="#D97706"/>
        <StatCard icon="✅" label="Completed" value={trips.filter(t=>t.status==='Completed').length} accent="#16A34A"/>
        <StatCard icon="❌" label="Cancelled" value={trips.filter(t=>t.status==='Cancelled').length} accent="#DC2626"/>
      </div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 28px', borderBottom:'1px solid var(--border-light)', borderTop:'1px solid var(--border-light)', flexWrap:'wrap', gap:'12px' }}>
        <div style={{ display:'flex', alignItems:'center', gap:'12px', flexWrap:'wrap' }}>
          <div style={{ display:'flex', alignItems:'center', gap:'6px', fontSize:'12px', color:'var(--text-lighter)' }}>
            <Calendar size={13}/> <span>From</span>
            <input type="date" style={{ border:'1px solid var(--border-medium)', borderRadius:'6px', padding:'4px 8px', fontSize:'11px', color:'var(--text-main)', backgroundColor:'var(--card-bg)', outline:'none' }}/>
          </div>
          <div style={{ display:'flex', alignItems:'center', gap:'6px', fontSize:'12px', color:'var(--text-lighter)' }}>
            <span>To</span>
            <input type="date" style={{ border:'1px solid var(--border-medium)', borderRadius:'6px', padding:'4px 8px', fontSize:'11px', color:'var(--text-main)', backgroundColor:'var(--card-bg)', outline:'none' }}/>
          </div>
        </div>
        <SearchBar value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search trips..."/>
      </div>
    <div style={{ overflowX:'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'1200px' }}>
          <thead><tr>
            <Th>Trip ID</Th><Th>Route</Th><Th>Status</Th><Th>Driver</Th><Th>Vehicle</Th><Th>Transporter</Th><Th>Start Date</Th>
            {roles.isFinanceVisible && <><Th>Amount</Th><Th>Payment Status</Th></>}
          </tr></thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="11" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live trips found for this company.</td></tr>
            ) : paginated.map(t => (
            <tr key={t.id} style={{ transition:'background 0.1s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
              <Td><TripLink id={t.id}/></Td><Td>{t.route}</Td><Td><Badge status={t.status}/></Td>
              <Td>{t.driver}</Td><Td style={{fontSize:'12px',color:'var(--text-muted)'}}>{t.vehicle}</Td><Td>{t.transporter}</Td><Td>{t.tripDate}</Td>
              {roles.isFinanceVisible && <><Td style={{fontWeight:'600'}}>{t.amount}</Td><Td><Badge status={t.payStatus || 'Pending'}/></Td></>}
            </tr>
          ))}</tbody>
        </table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length}/>
    </>
  );
};


/* ===== TAB: KYC DETAILS ===== */
const KYCDetailsTab = ({ d }) => {
  const kycStatus = d.kycStatus || 'Approved';
  const documents = [
    { name:'GST Certificate', uploadDate:'15 Dec 2025', size:'245 KB', onlineVerification:'GST Portal', verified:true, expiry:'Expiring in 7 days', expiryColor:'var(--semantic-warning-text)', expiryBg:'var(--semantic-warning-bg)', expiryBd:'var(--semantic-warning-border)' },
    { name:'CIN Certificate', uploadDate:'15 Dec 2025', size:'180 KB', onlineVerification:'MCA Portal', verified:true, expiry:'Expiring in 30 days', expiryColor:'var(--semantic-warning-text)', expiryBg:'var(--semantic-warning-bg)', expiryBd:'var(--semantic-warning-border)' },
    { name:'PAN Document', uploadDate:'15 Dec 2025', size:'120 KB', onlineVerification:'PAN Verification', verified:true, expiry:'Expired', expiryColor:'var(--semantic-error-text)', expiryBg:'var(--semantic-error-bg)', expiryBd:'var(--semantic-error-border)' },
    { name:'DigiLocker Extract', uploadDate:'15 Dec 2025', size:'98 KB', onlineVerification:'DigiLocker', verified:true, expiry:'Valid', expiryColor:'var(--semantic-success-text)', expiryBg:'var(--semantic-success-bg)', expiryBd:'var(--semantic-success-border)' },
  ];

  const handleViewDoc = (doc) => {
    window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank');
  };

  const handleDownloadDoc = (doc) => {
    const link = document.createElement('a');
    link.href = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    link.download = `${doc.name.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div style={{ padding:'24px 28px', display:'flex', flexDirection:'column', gap:'28px' }}>
      {/* KYC Overview */}
      <div>
        <h3 style={{ fontSize:'13px', fontWeight:'600', color:'var(--text-main)', margin:'0 0 16px 0', textTransform:'uppercase', letterSpacing:'0.4px', display:'flex', alignItems:'center', gap:'8px' }}>
          <Shield size={15} color="var(--primary-blue)"/> KYC Overview
        </h3>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(160px, 1fr))', gap:'12px' }}>
          <MiniStat label="Overall Status" value={kycStatus} color={kycStatus==='Approved'?'var(--semantic-success-text)':'var(--semantic-warning-text)'}/>
          <MiniStat label="Submitted Date" value="15 Dec 2025"/>
          <MiniStat label={kycStatus==='Rejected'?'Rejected Date':'Approved Date'} value="20 Dec 2025"/>
          <MiniStat label={kycStatus==='Rejected'?'Rejected By':'Approved By'} value="Super Admin"/>
        </div>
        {kycStatus==='Rejected' && <div style={{ marginTop:'12px', padding:'12px 16px', borderRadius:'10px', backgroundColor:'var(--semantic-error-bg)', border:'1px solid var(--semantic-error-border)', fontSize:'13px', color:'var(--semantic-error-text)', display:'flex', alignItems:'center', gap:'8px' }}><XCircle size={15}/> Rejection Reason: GSTIN document is unreadable. Please resubmit a clear copy.</div>}
      </div>

      {/* Resubmission History */}
      <div>
        <h3 style={{ fontSize:'13px', fontWeight:'600', color:'var(--text-main)', margin:'0 0 16px 0', textTransform:'uppercase', letterSpacing:'0.4px', display:'flex', alignItems:'center', gap:'8px' }}>
          <Clock size={15} color="var(--primary-blue)"/> Resubmission History
        </h3>
        <div style={{ borderLeft:'2px solid var(--border-medium)', paddingLeft:'20px', marginLeft:'6px', display:'flex', flexDirection:'column', gap:'16px' }}>
          {[{d:'20 Dec 2025',t:'KYC Approved by Super Admin',s:'Approved'},{d:'18 Dec 2025',t:'Documents resubmitted — GSTIN updated',s:'Resubmitted'},{d:'16 Dec 2025',t:'KYC Rejected — GSTIN unreadable',s:'Rejected'},{d:'15 Dec 2025',t:'Initial KYC submission',s:'Pending'}].map((item,i) => (
            <div key={i} style={{ position:'relative', paddingLeft:'10px' }}>
              <div style={{ position:'absolute', left:'-27px', top:'3px', width:'12px', height:'12px', borderRadius:'50%', backgroundColor:item.s==='Approved'?'var(--semantic-success-text)':item.s==='Rejected'?'var(--semantic-error-text)':item.s==='Resubmitted'?'var(--semantic-info-text)':'var(--semantic-warning-text)', border:'3px solid var(--card-bg)', boxShadow:'0 0 0 1px var(--border-medium)' }}/>
              <div style={{ fontSize:'11px', color:'var(--text-lighter)', marginBottom:'3px', fontWeight:'500' }}>{item.d}</div>
              <div style={{ fontSize:'13px', color:'var(--text-main)', fontWeight:'500' }}>{item.t}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Documents Table (merged: uploaded docs + expiry status) */}
      <div>
        <h3 style={{ fontSize:'13px', fontWeight:'600', color:'var(--text-main)', margin:'0 0 16px 0', textTransform:'uppercase', letterSpacing:'0.4px', display:'flex', alignItems:'center', gap:'8px' }}>
          <FileText size={15} color="var(--primary-blue)"/> Documents
        </h3>
        <div style={{ borderRadius:'10px', border:'1px solid var(--border-light)', overflowX:'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'800px' }}>
            <thead><tr>
              <Th>Document</Th><Th>Upload Date</Th><Th>File Size</Th><Th>Online Verification</Th><Th>Expiry Status</Th><Th>Actions</Th>
            </tr></thead>
            <tbody>
              {documents.map((doc,i) => (
                <tr key={i}>
                  <Td style={{fontWeight:'500'}}>{doc.name}</Td>
                  <Td>{doc.uploadDate}</Td>
                  <Td style={{color:'var(--text-lighter)'}}>{doc.size}</Td>
                  <Td>
                    <span style={{ fontSize:'10px', fontWeight:'700', color: doc.verified ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)', padding:'3px 10px', borderRadius:'20px', backgroundColor: doc.verified ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)' }}>
                      {doc.verified ? '✓ Verified' : '⏳ Pending'}
                    </span>
                  </Td>
                  <Td>
                    <span style={{ fontSize:'11px', fontWeight:'600', color:doc.expiryColor, padding:'3px 12px', borderRadius:'20px', backgroundColor:doc.expiryBg, border:`1px solid ${doc.expiryBd}` }}>
                      {doc.expiry}
                    </span>
                  </Td>
                  <Td>
                    <div style={{display:'flex',gap:'8px'}}>
                      <SmallBtn icon={<Eye size={12}/>} label="View" primary onClick={() => handleViewDoc(doc)} />
                      <SmallBtn icon={<Download size={12}/>} label="Download" onClick={() => handleDownloadDoc(doc)} />
                    </div>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ===== TAB: FINANCE ===== */
const FinanceTab = ({ d, roles }) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoices = async () => {
      setLoading(true);
      try {
        const data = await transactionService.getInvoicesByEntity('company', d.id);
        setInvoices(data && data.length > 0 ? data : mockInvoices);
      } catch (err) {
        console.error('Error fetching company invoices:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchInvoices();
  }, [d.id]);

  const filtered = invoices.filter(t => !search || t.id.toLowerCase().includes(search.toLowerCase()));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Accessing Billing System...</div>;

  return (
    <>
      <div style={{ display:'flex', gap:'12px', padding:'20px 28px', flexWrap:'wrap' }}>
        <StatCard icon="📊" label="Total Invoiced" value={`₹${invoices.reduce((sum, inv) => sum + (parseFloat(inv.amount.replace(/[₹,]/g,'')) || 0), 0).toLocaleString('en-IN')}`}/>
        <StatCard icon="🔒" label="Escrow Held" value="₹0" accent="#D97706"/>
        <StatCard icon="💵" label="Paid" value={`₹${invoices.filter(i=>i.status==='Paid').reduce((sum, inv) => sum + (parseFloat(inv.amount.replace(/[₹,]/g,'')) || 0), 0).toLocaleString('en-IN')}`} accent="#16A34A"/>
        <StatCard icon="↩️" label="Total Refunds" value="₹0" accent="#7C3AED"/>
      </div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'12px 28px', borderBottom:'1px solid var(--border-light)', borderTop:'1px solid var(--border-light)', flexWrap:'wrap', gap:'12px' }}>
        <SmallBtn icon={<Download size={13}/>} label="Export Statements"/>
        <SearchBar value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search transactions..."/>
      </div>
      <div style={{ overflowX:'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'1100px' }}>
          <thead><tr><Th>Invoice ID</Th><Th>Amount</Th><Th>Platform Fee</Th><Th>Trip ID</Th><Th>Status</Th><Th>Actions</Th></tr></thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live invoices found for this company.</td></tr>
            ) : paginated.map(inv => (
              <tr key={inv.id} style={{ transition:'background 0.1s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                <Td style={{fontWeight:'600',color:'var(--text-main)'}}>{inv.id}</Td>
                <Td style={{fontWeight:'700'}}>{inv.amount}</Td>
                <Td style={{color:'var(--text-muted)'}}>{inv.platformFee}</Td>
                <Td><TripLink id={inv.tripId}/></Td>
                <Td><Badge status={inv.status}/></Td>
                <Td><SmallBtn icon={<Download size={12}/>} label="PDF" primary/></Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length}/>
    </>
  );
};


/* ===== TAB: TRIP TEMPLATES ===== */
const TripTemplatesTab = ({ d, roles }) => {
  const [templates, setTemplates] = useState(mockTemplates);
  const [page, setPage] = useState(1);
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [templateToEdit, setTemplateToEdit] = useState(null);

  const totalPages = Math.max(1, Math.ceil(templates.length / PER_PAGE));
  const paginated = templates.slice((page-1)*PER_PAGE, page*PER_PAGE);

  const handleSaveTemplate = (templateData) => {
    if (templateToEdit) {
      setTemplates(templates.map(t => t.id === templateToEdit.id ? { ...t, ...templateData } : t));
    } else {
      const newTemplate = { ...templateData, id: Date.now() };
      setTemplates([newTemplate, ...templates]);
    }
  };

  return (
    <>
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'16px 28px', borderBottom:'1px solid var(--border-light)', flexWrap:'wrap', gap:'12px' }}>
        <span style={{ fontSize:'13px', color:'var(--text-muted)' }}>{templates.length} template{templates.length!==1?'s':''} saved</span>
        {roles.isAdminOrAbove && (
          <button 
            onClick={() => { setTemplateToEdit(null); setIsPanelOpen(true); }}
            style={{ display:'flex', alignItems:'center', gap:'6px', padding:'8px 18px', borderRadius:'8px', backgroundColor:'var(--primary-blue)', color:'white', fontSize:'12px', fontWeight:'600', border:'none', cursor:'pointer', transition:'all 0.15s' }}
          >
            <Plus size={14}/> Add Template
          </button>
        )}
      </div>
      <div style={{ overflowX:'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'900px' }}>
          <thead><tr><Th>Template Name</Th><Th>Route</Th><Th>Vehicle Type</Th><Th>Cargo Type</Th><Th>Est. Cost</Th><Th>Created</Th><Th>Actions</Th></tr></thead>
          <tbody>
            {templates.length === 0 ? (
              <tr><td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No trip templates configured.</td></tr>
            ) : paginated.map(t => (
              <tr key={t.id} style={{ transition:'background 0.1s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                <Td style={{fontWeight:'600',color:'var(--primary-blue)'}}>{t.name}</Td><Td>{t.route}</Td><Td>{t.vehicleType}</Td><Td>{t.cargoType}</Td><Td style={{fontWeight:'600'}}>{t.estimatedCost}</Td><Td>{t.createdDate}</Td>
                <Td>
                  <div style={{display:'flex',gap:'6px'}}>
                    <SmallBtn icon={<Edit3 size={12}/>} label="Edit" onClick={() => { setTemplateToEdit(t); setIsPanelOpen(true); }}/>
                    <SmallBtn icon={<Trash2 size={12}/>} label="Delete" danger onClick={() => setTemplates(templates.filter(item => item.id !== t.id))}/>
                  </div>
                </Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={templates.length}/>
      
      <TripTemplatePanel 
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onSave={handleSaveTemplate}
        templateToEdit={templateToEdit}
      />
    </>
  );
};

/* ===== TAB: INVOICES ===== */
const InvoicesTab = ({ d, roles }) => {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const filtered = mockInvoices.filter(inv => !search || inv.id.toLowerCase().includes(search.toLowerCase()) || inv.tripId.toLowerCase().includes(search.toLowerCase()));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);

  const handleViewDoc = (inv) => {
    window.open('https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', '_blank');
  };
  const handleDownloadDoc = (inv) => {
    const link = document.createElement('a');
    link.href = 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf';
    link.download = `${inv.id}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };
  const handleRegenerate = (inv) => {
    alert(`Invoice ${inv.id} regenerated successfully.`);
  };

  return (
    <>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 28px', borderBottom:'1px solid var(--border-light)', flexWrap:'wrap', gap:'12px' }}>
        <span style={{ fontSize:'13px', color:'var(--text-muted)' }}>{filtered.length} invoice{filtered.length!==1?'s':''}</span>
        <SearchBar value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search invoices..."/>
      </div>
      <div style={{ overflowX:'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'1000px' }}>
          <thead><tr><Th>Invoice ID</Th><Th>Date</Th><Th>Trip ID</Th><Th>Amount</Th><Th>GST</Th><Th>Total</Th><Th>Status</Th><Th>Actions</Th></tr></thead>
          <tbody>{paginated.map(inv => {
            const amt = parseInt(inv.amount.replace(/[₹,]/g,'')); const gst = parseInt(inv.gst.replace(/[₹,]/g,''));
            return (
            <tr key={inv.id} style={{ transition:'background 0.1s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
              <Td style={{fontWeight:'600'}}>{inv.id}</Td><Td>{inv.date}</Td><Td><TripLink id={inv.tripId}/></Td><Td>{inv.amount}</Td><Td>{inv.gst}</Td>
              <Td style={{fontWeight:'700'}}>₹{(amt+gst).toLocaleString('en-IN')}</Td><Td><Badge status={inv.status}/></Td>
              <Td><div style={{display:'flex',gap:'6px'}}><SmallBtn icon={<Eye size={12}/>} label="View" primary onClick={() => handleViewDoc(inv)}/><SmallBtn icon={<Download size={12}/>} label="PDF" onClick={() => handleDownloadDoc(inv)}/>{roles.isAdminOrAbove && <SmallBtn icon={<FileText size={12}/>} label="Regenerate" onClick={() => handleRegenerate(inv)}/>}</div></Td>
            </tr>);
          })}</tbody>
        </table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length}/>
    </>
  );
};

/* ===== TAB: DISPUTES ===== */
const DisputesTab = ({ d, roles }) => {
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchDisputes = async () => {
      setLoading(true);
      try {
        const data = await supportService.getDisputesByEntity('company', d.id);
        setDisputes(data);
      } catch (err) {
        console.error('Error fetching company disputes:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchDisputes();
  }, [d.id]);

  const totalPages = Math.max(1, Math.ceil(disputes.length / PER_PAGE));
  const paginated = disputes.slice((page-1)*PER_PAGE, page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Loading dispute history...</div>;

  return (
    <>
      <div style={{ display:'flex', gap:'12px', padding:'20px 28px', flexWrap:'wrap' }}>
        <StatCard icon="⚠️" label="Total Disputes" value={disputes.length}/>
        <StatCard icon="🔴" label="Open" value={disputes.filter(d=>d.status==='Open').length} accent="#DC2626"/>
        <StatCard icon="🟡" label="Investigating" value={disputes.filter(d=>d.status==='Under Investigation').length} accent="#D97706"/>
        <StatCard icon="🟢" label="Resolved" value={disputes.filter(d=>d.status==='Resolved').length} accent="#16A34A"/>
      </div>
      <div style={{ overflowX:'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', minWidth: '1100px' }}>
          <thead><tr><Th>Dispute ID</Th><Th>Trip ID</Th><Th>Category</Th><Th>Description</Th><Th>Raised On</Th><Th>Status</Th><Th>Resolution</Th><Th>Evidence</Th></tr></thead>
          <tbody>
            {disputes.length === 0 ? (
              <tr><td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live disputes on record.</td></tr>
            ) : paginated.map(dp => (
              <tr key={dp.id} style={{ transition:'background 0.1s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                <Td style={{fontWeight:'600'}}>{dp.id}</Td><Td><TripLink id={dp.tripId}/></Td><Td><Badge status={dp.category==='Payment'?'Pending':dp.category==='Damage'?'Escalated':'Active'}/> {dp.category}</Td>
                <Td style={{maxWidth:'200px',overflow:'hidden',textOverflow:'ellipsis',color:'var(--text-muted)'}}>{dp.description}</Td>
                <Td>{dp.raisedOn}</Td><Td><Badge status={dp.status}/></Td>
                <Td style={{maxWidth:'160px',overflow:'hidden',textOverflow:'ellipsis',color:'var(--text-muted)'}}>{dp.resolution}</Td>
                <Td>{dp.hasEvidence?<SmallBtn icon={<Eye size={12}/>} label="View" primary onClick={() => roles.onOpenTicket && roles.onOpenTicket({ id: dp.id, name: dp.category, type: 'Dispute' })}/>:<span style={{color:'var(--text-lighter)'}}>—</span>}</Td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={disputes.length}/>
    </>
  );
};

/* ===== TAB: REVIEWS ===== */
const ReviewsTab = ({ d, roles }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const data = await reviewService.getReviewsByEntity(d.id);
        setReviews(data && data.length > 0 ? data : mockReviews);
      } catch (err) {
        console.error('Error fetching company reviews:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchReviews();
  }, [d.id]);

  const totalPages = Math.max(1, Math.ceil(reviews.length / PER_PAGE));
  const paginated = reviews.slice((page-1)*PER_PAGE, page*PER_PAGE);
  const avgRating = reviews.length > 0 ? (reviews.reduce((s,r)=>s+r.rating,0)/reviews.length).toFixed(1) : '0.0';

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Analyzing feedback...</div>;

  return (
    <>
      <div style={{ display:'flex', gap:'14px', padding:'20px 28px', flexWrap:'wrap', alignItems:'stretch' }}>
        <div style={{ flex:'1 1 160px', minWidth:'160px', padding:'20px', borderRadius:'12px', border:'1px solid var(--border-light)', textAlign:'center', display:'flex', flexDirection:'column', justifyContent:'center' }}>
          <div style={{ fontSize:'36px', fontWeight:'800', color:'var(--primary-blue)', letterSpacing:'-1px' }}>{avgRating}</div>
          <div style={{ display:'flex', justifyContent:'center', gap:'2px', margin:'6px 0' }}>{[1,2,3,4,5].map(s=><Star key={s} size={16} color="#F59E0B" fill={s<=Math.round(parseFloat(avgRating))?'#F59E0B':'none'}/>)}</div>
          <div style={{ fontSize:'11px', color:'var(--text-lighter)', textTransform:'uppercase', letterSpacing:'0.3px' }}>Average Rating</div>
        </div>
        <div style={{ flex:'1 1 120px', minWidth:'120px', padding:'20px', borderRadius:'12px', border:'1px solid var(--border-light)', textAlign:'center', display:'flex', flexDirection:'column', justifyContent:'center' }}>
          <div style={{ fontSize:'36px', fontWeight:'800', color:'var(--primary-blue)', letterSpacing:'-1px' }}>{reviews.length}</div>
          <div style={{ fontSize:'11px', color:'var(--text-lighter)', textTransform:'uppercase', letterSpacing:'0.3px', marginTop:'6px' }}>Total Reviews</div>
        </div>
        <div style={{ flex:'1 1 280px', padding:'18px 22px', borderRadius:'12px', border:'1px solid var(--border-light)' }}>
          <div style={{ fontSize:'11px', color:'var(--text-lighter)', marginBottom:'12px', textTransform:'uppercase', letterSpacing:'0.4px', fontWeight:'600' }}>Rating Breakdown</div>
          {[5,4,3,2,1].map(star => {
            const count = reviews.filter(r => r.rating === star).length;
            const pct = reviews.length ? (count/reviews.length*100) : 0;
            return (<div key={star} style={{ display:'flex', alignItems:'center', gap:'10px', marginBottom:'6px' }}>
              <span style={{ fontSize:'12px', color:'var(--text-muted)', width:'20px', textAlign:'right', fontWeight:'500' }}>{star}★</span>
              <div style={{ flex:1, height:'10px', backgroundColor:'var(--bg-color)', borderRadius:'5px', overflow:'hidden', border:'1px solid var(--border-light)' }}>
                <div style={{ width:`${pct}%`, height:'100%', backgroundColor:'#F59E0B', borderRadius:'5px', transition:'width 0.3s' }}/>
              </div>
              <span style={{ fontSize:'11px', color:'var(--text-lighter)', width:'24px', fontWeight:'600' }}>{count}</span>
            </div>);
          })}
        </div>
      </div>
      <div style={{ overflowX:'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', minWidth: '1000px' }}>
          <thead><tr><Th>Trip ID</Th><Th>Rating</Th><Th>Feedback Content</Th><Th>Date</Th><Th>Status</Th>{roles.isManagerOrAbove && <Th>Actions</Th>}</tr></thead>
          <tbody>
            {reviews.length === 0 ? (
              <tr><td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No feedback found for this entity.</td></tr>
            ) : paginated.map((r,i) => (
              <tr key={i} style={{ transition:'background 0.1s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                <Td><TripLink id={r.tripId}/></Td>
                <Td><div style={{display:'flex',gap:'1px'}}>{[1,2,3,4,5].map(s=><Star key={s} size={13} color="#F59E0B" fill={s<=r.rating?'#F59E0B':'none'}/>)}</div></Td>
                <Td style={{maxWidth:'220px',overflow:'hidden',textOverflow:'ellipsis',color:'var(--text-muted)'}}>{r.comment}</Td>
                <Td>{r.date}</Td><Td><Badge status={r.status}/></Td>
                {roles.isManagerOrAbove && <Td><div style={{display:'flex',gap:'6px'}}><SmallBtn icon={r.status==='Hidden'?<Eye size={12}/>:<EyeOff size={12}/>} label={r.status==='Hidden'?'Show':'Hide'} onClick={() => {
                  const updatedReviews = reviews.map(rev => rev === r ? { ...rev, status: rev.status === 'Hidden' ? 'Active' : 'Hidden' } : rev);
                  setReviews(updatedReviews);
                }}/></div></Td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={reviews.length}/>
    </>
  );
};

/* ===== TAB: NOTES ===== */
const NotesTab = ({ d, roles }) => {
  const [notes, setNotes] = useState(initNotes);
  const [newNote, setNewNote] = useState('');
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [editNoteText, setEditNoteText] = useState('');

  if (!roles.isManagerOrAbove) return <div style={{ padding:'60px', textAlign:'center' }}><AlertTriangle size={24} color="var(--text-lighter)" style={{marginBottom:'12px'}}/><div style={{ fontSize:'14px', color:'var(--text-lighter)' }}>You do not have permission to view admin notes.</div></div>;
  return (
    <div style={{ padding:'24px 28px', display:'flex', flexDirection:'column', gap:'16px' }}>
      <div style={{ display:'flex', gap:'12px' }}>
        <input value={newNote} onChange={e=>setNewNote(e.target.value)} placeholder="Add an internal note (not visible to company)..." style={{ flex:1, padding:'11px 18px', borderRadius:'10px', border:'1px solid var(--border-medium)', fontSize:'13px', outline:'none', color:'var(--text-main)', backgroundColor:'var(--card-bg)', transition:'border 0.15s' }} onFocus={e=>e.target.style.borderColor='var(--primary-blue)'} onBlur={e=>e.target.style.borderColor='var(--border-medium)'}/>
        <button onClick={()=>{if(newNote.trim()){setNotes([{id:Date.now(),text:newNote,addedBy:roles.userRole==='superadmin'?'Super Admin':'Admin',date:'Just now'},...notes]);setNewNote('');}}} style={{ padding:'11px 22px', borderRadius:'10px', backgroundColor:'var(--primary-blue)', color:'white', fontSize:'13px', fontWeight:'600', border:'none', cursor:'pointer', whiteSpace:'nowrap', display:'flex', alignItems:'center', gap:'6px', transition:'all 0.15s' }}>
          <Plus size={14}/> Add Note
        </button>
      </div>
      <div style={{ fontSize:'11px', color:'var(--text-lighter)', display:'flex', alignItems:'center', gap:'6px', padding:'8px 14px', borderRadius:'8px', backgroundColor:'#FFFBEB', border:'1px solid #FDE68A' }}>
        <AlertTriangle size={13} color="#D97706"/> Internal notes are not visible to the company user.
      </div>
      <div style={{ display:'flex', flexDirection:'column', gap:'10px' }}>
        {notes.map(note => (
          <div key={note.id} style={{ padding:'16px 20px', borderRadius:'12px', border:'1px solid var(--border-light)', backgroundColor:'var(--bg-color)', transition:'all 0.15s' }}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'10px' }}>
              <div style={{ display:'flex', alignItems:'center', gap:'10px' }}>
                <div style={{ width:'28px', height:'28px', borderRadius:'50%', backgroundColor:'var(--primary-blue)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:'11px', fontWeight:'700', color:'white' }}>{note.addedBy[0]}</div>
                <div>
                  <span style={{ fontSize:'13px', fontWeight:'600', color:'var(--text-main)' }}>{note.addedBy}</span>
                  <span style={{ fontSize:'11px', color:'var(--text-lighter)', marginLeft:'8px' }}>{note.date}</span>
                </div>
              </div>
              {(roles.isSuperAdmin || note.addedBy === (roles.userRole==='superadmin'?'Super Admin':'Admin')) && (
                <div style={{ display:'flex', gap:'6px' }}>
                  {editingNoteId === note.id ? (
                    <>
                      <SmallBtn label="Save" primary onClick={() => {
                        setNotes(notes.map(n => n.id === note.id ? { ...n, text: editNoteText } : n));
                        setEditingNoteId(null);
                      }}/>
                      <SmallBtn label="Cancel" onClick={() => setEditingNoteId(null)}/>
                    </>
                  ) : (
                    <>
                      <SmallBtn icon={<Edit3 size={12}/>} label="Edit" onClick={() => { setEditingNoteId(note.id); setEditNoteText(note.text); }}/>
                      <SmallBtn icon={<Trash2 size={12}/>} label="Delete" danger onClick={() => setNotes(notes.filter(n => n.id !== note.id))}/>
                    </>
                  )}
                </div>
              )}
            </div>
            {editingNoteId === note.id ? (
              <div style={{ paddingLeft:'38px' }}>
                <textarea 
                  value={editNoteText} 
                  onChange={e => setEditNoteText(e.target.value)} 
                  style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--primary-blue)', fontSize: '13px', color: 'var(--text-main)', backgroundColor: 'var(--bg-color)', minHeight: '60px', outline: 'none', resize: 'vertical' }}
                  autoFocus
                />
              </div>
            ) : (
              <p style={{ fontSize:'13px', color:'var(--text-muted)', margin:0, lineHeight:'1.6', paddingLeft:'38px' }}>{note.text}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

/* ===== TAB: TICKETS ===== */
const TicketsTab = ({ d, roles }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true);
      try {
        const data = await supportService.getTicketsByEntity('company', d.id);
        setTickets(data && data.length > 0 ? data : mockTickets);
      } catch (err) {
        console.error('Error fetching company tickets:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchTickets();
  }, [d.id]);

  const filtered = tickets.filter(t => !search || t.id.toLowerCase().includes(search.toLowerCase()) || t.subject.toLowerCase().includes(search.toLowerCase()));
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = filtered.slice((page-1)*PER_PAGE, page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Accessing helpdesk records...</div>;

  return (
    <>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'14px 28px', borderBottom:'1px solid var(--border-light)', flexWrap:'wrap', gap:'12px' }}>
        <span style={{ fontSize:'13px', color:'var(--text-muted)' }}>{filtered.length} ticket{filtered.length!==1?'s':''} found</span>
        <SearchBar value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search tickets..."/>
      </div>
      <div style={{ overflowX:'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width:'100%', borderCollapse:'collapse', minWidth:'1100px' }}>
          <thead><tr><Th>Ticket ID</Th><Th>Type</Th><Th>Subject</Th><Th>Status</Th><Th>Priority</Th><Th>Created</Th>{roles.isFinanceVisible && <><Th>Trip ID</Th><Th>Amount</Th></>}</tr></thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live tickets found for this company.</td></tr>
            ) : paginated.map(t => (
              <tr key={t.id} style={{ transition:'background 0.1s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                <Td><span style={{fontWeight:'600',color:'var(--primary-blue)',cursor:'pointer'}} onClick={() => roles.onOpenTicket && roles.onOpenTicket({ id: t.id, name: t.subject, type: t.type })}>{t.id}</span></Td><Td>{t.type}</Td><Td style={{maxWidth:'200px',overflow:'hidden',textOverflow:'ellipsis'}}>{t.subject}</Td>
                <Td><Badge status={t.status}/></Td><Td><Badge status={t.priority}/></Td><Td style={{fontSize:'12px'}}>{t.created}</Td>
                {roles.isFinanceVisible && <><Td>{t.tripId?<TripLink id={t.tripId}/>:<span style={{color:'var(--text-lighter)'}}>—</span>}</Td><Td style={{fontWeight:t.amount?'600':'400',color:t.amount?'var(--text-main)':'var(--text-lighter)'}}>{t.amount||'—'}</Td></>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} totalItems={filtered.length}/>
    </>
  );
};

/* ===== HELPERS ===== */
const MiniStat = ({ label, value, color }) => (
  <div style={{ padding:'16px 20px', borderRadius:'12px', border:'1px solid var(--border-light)', backgroundColor:'var(--card-bg)' }}>
    <div style={{ fontSize:'10px', color:'var(--text-lighter)', marginBottom:'6px', textTransform:'uppercase', letterSpacing:'0.5px', fontWeight:'500' }}>{label}</div>
    <div style={{ fontSize:'18px', fontWeight:'700', color:color||'var(--primary-blue)' }}>{value}</div>
  </div>
);
