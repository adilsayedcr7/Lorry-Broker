import React, { useState, useEffect } from 'react';
import { Star, Download, Plus, Edit3, Eye, EyeOff, Flag, FileText, AlertTriangle, Trash2, ChevronLeft, ChevronRight, Search, Calendar, Clock, Shield, CheckCircle, XCircle, MapPin, Users, Truck, Award, Bell, Loader2 } from 'lucide-react';
import * as tripService from '../services/tripService';
import * as transactionService from '../services/transactionService';
import * as driverService from '../services/driverService';
import * as loadService from '../services/loadService';
import * as personnelService from '../services/personnelService';
import * as vehicleService from '../services/vehicleService';
import * as addressService from '../services/addressService';
import * as supportService from '../services/supportService';

import UserPanel from '../components/UserPanel';
import ConfirmationModal from '../components/ConfirmationModal';

/* ===== SHARED COMPONENTS ===== */
const PER_PAGE = 10;
const Badge = ({ status }) => {
  const m = { 
    Active:'success', Completed:'success', Paid:'success', Success:'success', Approved:'success', Resolved:'success', Verified:'success', Valid:'success',
    Pending:'warning', 'In Escrow':'warning', Hold:'warning', Idle:'muted',
    Cancelled:'error', Failed:'error', Rejected:'error', Overdue:'error', Expired:'error', Escalated:'error', Blocked:'error', Suspended:'error',
    Orphan:'info', Reversed:'info', Open:'info', Busy:'info', Maintenance:'warning', Inactive:'muted', Hidden:'muted',
    Urgent:'error', High:'warning', Medium:'warning', Low:'success' 
  };
  const p = m[status] || 'muted';
  const text = p === 'muted' ? 'var(--text-muted)' : `var(--semantic-${p}-text)`;
  const bg = p === 'muted' ? 'var(--bg-color)' : `var(--semantic-${p}-bg)`;
  const border = p === 'muted' ? 'var(--border-medium)' : `var(--semantic-${p}-border)`;
  return <span style={{ fontSize:'11px', fontWeight:'600', padding:'3px 10px', borderRadius:'20px', backgroundColor:bg, color:text, border:`1px solid ${border}`, whiteSpace:'nowrap', display:'inline-block' }}>{status}</span>;
};
const Pagination = ({ currentPage, totalPages, onPageChange, totalItems }) => (
  <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'14px 28px', borderTop:'1px solid var(--border-light)', backgroundColor:'var(--bg-color)', marginTop:'auto' }}>
    <span style={{ fontSize:'12px', color:'var(--text-lighter)' }}>Showing {Math.min((currentPage-1)*PER_PAGE+1,totalItems)}–{Math.min(currentPage*PER_PAGE,totalItems)} of {totalItems}</span>
    <div style={{ display:'flex', alignItems:'center', gap:'6px' }}>
      <PgBtn onClick={()=>onPageChange(Math.max(1,currentPage-1))} disabled={currentPage===1}><ChevronLeft size={14}/></PgBtn>
      {Array.from({length:Math.min(totalPages,5)},(_,i)=>{let p;if(totalPages<=5)p=i+1;else if(currentPage<=3)p=i+1;else if(currentPage>=totalPages-2)p=totalPages-4+i;else p=currentPage-2+i;
        return <PgBtn key={p} onClick={()=>onPageChange(p)} active={p===currentPage}>{p}</PgBtn>;})}
      <PgBtn onClick={()=>onPageChange(Math.min(totalPages,currentPage+1))} disabled={currentPage>=totalPages}><ChevronRight size={14}/></PgBtn>
    </div>
  </div>
);
const PgBtn = ({children,onClick,disabled,active})=>(<button onClick={onClick} disabled={disabled} style={{width:'30px',height:'30px',borderRadius:'8px',border:active?'none':'1px solid var(--border-medium)',backgroundColor:active?'var(--primary-blue)':'var(--card-bg)',color:active?'white':'var(--text-main)',cursor:disabled?'default':'pointer',opacity:disabled?0.4:1,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'12px',fontWeight:'600'}}>{children}</button>);
const StatCard = ({ icon, label, value, accent }) => (
  <div style={{ flex:'1 1 140px', padding:'16px 20px', borderRadius:'12px', border:'1px solid var(--border-light)', backgroundColor:'var(--card-bg)' }}>
    <div style={{ fontSize:'11px', color:'var(--text-lighter)', marginBottom:'8px', textTransform:'uppercase', letterSpacing:'0.4px', display:'flex', alignItems:'center', gap:'6px' }}><span style={{fontSize:'14px'}}>{icon}</span> {label}</div>
    <div style={{ fontSize:'24px', fontWeight:'800', color:accent||'var(--primary-blue)', letterSpacing:'-0.5px' }}>{value}</div>
  </div>
);
const Th = ({children,style:s})=>(<th style={{padding:'11px 16px',fontSize:'11px',fontWeight:'600',color:'var(--text-lighter)',textTransform:'uppercase',letterSpacing:'0.5px',textAlign:'left',borderBottom:'1px solid var(--border-medium)',whiteSpace:'nowrap',backgroundColor:'var(--bg-color)',...s}}>{children}</th>);
const Td = ({children,style:s})=>(<td style={{padding:'12px 16px',color:'var(--text-main)',whiteSpace:'nowrap',fontSize:'13px',borderBottom:'1px solid var(--border-light)',...s}}>{children}</td>);
const Link = ({id})=><span style={{color:'var(--primary-blue)',fontWeight:'600',cursor:'pointer',fontSize:'13px'}}>{id}</span>;
const Btn = ({icon,label,danger,primary,onClick})=>(<button onClick={onClick} style={{display:'flex',alignItems:'center',gap:'4px',padding:'5px 12px',borderRadius:'6px',border:`1px solid ${danger?'#FECACA':primary?'var(--primary-blue)':'var(--border-medium)'}`,backgroundColor:danger?'#FEF2F2':primary?'var(--primary-blue)':'var(--card-bg)',color:danger?'#DC2626':primary?'white':'var(--text-main)',fontSize:'11px',fontWeight:'500',cursor:'pointer',whiteSpace:'nowrap'}}>{icon} {label}</button>);
const SearchInput = ({value,onChange,placeholder})=>(<div style={{display:'flex',alignItems:'center',gap:'8px',padding:'7px 14px',borderRadius:'8px',border:'1px solid var(--border-medium)',backgroundColor:'var(--card-bg)',minWidth:'240px'}}><Search size={14} color="var(--text-lighter)"/><input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder||'Search...'} style={{border:'none',outline:'none',fontSize:'12px',color:'var(--text-main)',backgroundColor:'transparent',width:'100%'}}/></div>);
const SectionHead = ({icon,title})=>(<h3 style={{fontSize:'13px',fontWeight:'600',color:'var(--text-main)',margin:'0 0 16px 0',textTransform:'uppercase',letterSpacing:'0.4px',display:'flex',alignItems:'center',gap:'8px'}}>{icon} {title}</h3>);
const MiniStat = ({label,value,color})=>(<div style={{padding:'16px 20px',borderRadius:'12px',border:'1px solid var(--border-light)',backgroundColor:'var(--card-bg)'}}><div style={{fontSize:'10px',color:'var(--text-lighter)',marginBottom:'6px',textTransform:'uppercase',letterSpacing:'0.5px',fontWeight:'500'}}>{label}</div><div style={{fontSize:'18px',fontWeight:'700',color:color||'var(--primary-blue)'}}>{value}</div></div>);
const TR = ({children})=>(<tr style={{transition:'background 0.1s'}} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>{children}</tr>);

/* ===== MOCK DATA ===== */
const locs = ['Mumbai','Delhi','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Kochi','Jaipur','Ahmedabad'];
const driverNames = ['Suresh K.','Mohammed A.','Vikram R.','Prakash J.','Rajesh M.','Deepak S.','Arjun P.','Manoj T.'];
const companyNames = ['FastTrack Transport Co','SpeedLine Logistics','OmniHaul LLP','PrimeLoad Inc','BlueFreight Co'];
const vehicleNums = ['KA-01-AB-1234','MH-12-CD-5678','TN-09-EF-9012','KL-07-GH-3456','DL-04-IJ-7890','AP-05-KL-2345','RJ-14-MN-6789','GJ-06-OP-0123'];

const mockTrips = Array.from({length:30},(_,i)=>{const s=['Active','Completed','Cancelled','Orphan'][i%4];return{id:`TRP-${200000+i}`,driver:driverNames[i%8],vehicle:vehicleNums[i%8],company:companyNames[i%5],route:`${locs[i%10]} → ${locs[(i+3)%10]}`,date:`${(i%28)+1} Mar 2026`,amount:`₹${(8000+Math.floor(Math.random()*35000)).toLocaleString('en-IN')}`,payStatus:['Paid','Pending','In Escrow','Failed'][i%4],status:s};});
const mockTxns = Array.from({length:20},(_,i)=>({id:`TXN-${800000+i}`,tripId:`TRP-${200000+i}`,type:['Advance','Final Settlement','Refund','Payout'][i%4],amount:`₹${(3000+Math.floor(Math.random()*25000)).toLocaleString('en-IN')}`,date:`${(i%28)+1} Mar 2026`,status:['Success','Pending','Failed','Success'][i%4],bankRef:i%4===3?`NEFT${Math.floor(Math.random()*999999)}`:null}));
const mockInvoices = Array.from({length:12},(_,i)=>{const a=5000+Math.floor(Math.random()*20000);return{id:`INV-T${600000+i}`,tripId:`TRP-${200000+i}`,amount:`₹${a.toLocaleString('en-IN')}`,platformFee:`₹${Math.floor(a*0.04).toLocaleString('en-IN')}`,status:['Paid','Pending'][i%2]};});
const mockVehicles = Array.from({length:15},(_,i)=>({regNo:vehicleNums[i%8].replace(/\d{4}$/,String(1000+i)),make:['Tata Prima','Ashok Leyland','BharatBenz','Eicher Pro','Mahindra Blazo'][i%5],fuel:['Diesel','Diesel','CNG','Diesel','Diesel'][i%5],gvw:`${[16,25,31,12,37][i%5]}T`,type:['Open Body','Container','Tanker','Flatbed','Closed Body'][i%5],status:['Idle','Busy','Idle','Maintenance','Busy','Idle','Inactive','Busy'][i%8],driver:i%3===2?'—':driverNames[i%8],rcExpiry:i%5===0?'Expired':i%5===1?'7 days':'Valid',insuranceExpiry:i%4===0?'Expired':'Valid'}));
const mockDrivers = Array.from({length:12},(_,i)=>({name:driverNames[i%8],mobile:`+91 ${90000+i*111} ${10000+i*222}`,vehicle:vehicleNums[i%8],dlNo:`KA${50+i}/2020/${1000+i}`,dlExpiry:i%4===0?'Expired':i%4===1?'Near Expiry':'Valid',rating:(3.5+Math.random()*1.5).toFixed(1),status:['Active','Active','Suspended','Active','Active','Blocked','Active','Active'][i%8],aadhaarVerified:i%3!==2,dlVerified:i%4!==3}));
const mockAddresses = [{nick:'Ernakulam Warehouse',addr:'Plot 42, Industrial Area, Ernakulam, Kerala 682024',type:'Pickup',contact:'Ravi K.',phone:'+91 94470 12345',date:'10 Jan 2026'},{nick:'Mumbai Hub',addr:'Bhiwandi Cargo Complex, Thane, MH 421302',type:'Both',contact:'Sunil M.',phone:'+91 98765 43210',date:'15 Jan 2026'},{nick:'Chennai Drop',addr:'Ambattur Industrial Estate, Chennai, TN 600058',type:'Drop',contact:'Karthik S.',phone:'+91 99887 76655',date:'20 Feb 2026'}];
const mockDisputes = Array.from({length:6},(_,i)=>({id:`DIS-T${String(i+1).padStart(3,'0')}`,tripId:`TRP-${200000+i*4}`,raisedBy:i%2===0?companyNames[i%5]:driverNames[i%8],category:['Payment','Damage','Delay','Driver Conduct','Overcharge','Route Deviation'][i],status:['Open','Under Investigation','Resolved','Escalated','Pending','Resolved'][i],resolution:i===2?'₹3,000 credited':i===5?'Warning issued':'—'}));
const mockReviews = Array.from({length:8},(_,i)=>({driver:driverNames[i%8],company:companyNames[i%5],rating:[5,4,3,2,5,4,1,3][i],comment:['Excellent delivery','Good service','Average','Poor handling','Outstanding','Decent','Terrible','Met expectations'][i],tripId:`TRP-${200000+i*3}`,date:`${25-i*2} Mar 2026`}));
const mockNetwork = {companies:[{name:'FastTrack Transport Co',trips:45,lastTrip:'28 Mar 2026'},{name:'SpeedLine Logistics',trips:32,lastTrip:'25 Mar 2026'},{name:'OmniHaul LLP',trips:18,lastTrip:'20 Mar 2026'},{name:'BlueFreight Co',trips:12,lastTrip:'15 Mar 2026'}],blocked:[{name:'PrimeLoad Inc',reason:'Repeated payment delays',date:'10 Mar 2026'}]};
const mockTickets = Array.from({length:8},(_,i)=>({id:`TON-55${String(i+1).padStart(2,'0')}`,type:['Support','Dispute','Refund','Fund Release','Support','Dispute','Refund','Support'][i],subject:['Vehicle onboarding issue','Payment dispute','Refund for cancel','Payout delay','Login issue','Damage claim','Partial refund','Profile update'][i],status:['Pending','Approved','Hold','Rejected','Resolved','Open','Pending','Resolved'][i],priority:['Medium','High','Low','Urgent','Low','High','Medium','Low'][i],created:`${(i*3+3)} Mar 2026`,tripId:i%3===0?null:`TRP-${200000+i}`,amount:i%3===0?null:`₹${(4000+i*2500).toLocaleString('en-IN')}`}));
const mockRewards = [{event:'Trip Completed (TRP-200001)',points:'+50',date:'28 Mar 2026'},{event:'Referral Bonus — New Driver',points:'+200',date:'25 Mar 2026'},{event:'Points Redeemed — Fuel Voucher',points:'-150',date:'20 Mar 2026'},{event:'Trip Completed (TRP-200010)',points:'+50',date:'15 Mar 2026'},{event:'Monthly Milestone Bonus',points:'+500',date:'01 Mar 2026'}];
const initNotes = [{id:1,text:'Transporter fleet inspection scheduled for next week.',addedBy:'Super Admin',date:'24 Mar 2026, 10:30 AM'},{id:2,text:'Bank verification completed via penny drop — all clear.',addedBy:'Finance Admin',date:'18 Mar 2026, 02:00 PM'}];

/* ===== RENDER ===== */
export const renderTransporterTabContent = (tab, d, roles) => {
  const map = {'Account Users':AccountUsersTab,'KYC Details':KYCTab,'Vehicles':VehiclesTab,'Drivers':DriversTab,'Trip History':TripsTab,'Earnings & Finance':EarningsTab,'Address Book':AddressBookTab,'Disputes':DisputesTab,'Reviews':ReviewsTab,'Network':NetworkTab,'Tickets':TicketsTab,'Rewards':RewardsTab};
  const C = map[tab]; return C ? <C d={d} roles={roles}/> : null;
};

/* ===== TAB: ACCOUNT USERS ===== */
const mockUsers = [
  {name:'Amit Singh',email:'amit@roadking.com',phone:'+91 98450 12345',role:'Transporter Admin',status:'Active',lastLogin:'2 hrs ago'},
  {name:'Ravi Kumar',email:'ravi@roadking.com',phone:'+91 87654 09876',role:'Standard User',status:'Active',lastLogin:'1 day ago'},
  {name:'Priya Sharma',email:'priya@roadking.com',phone:'+91 91234 50987',role:'Standard User',status:'Inactive',lastLogin:'15 days ago'},
  {name:'Deepak Nair',email:'deepak@roadking.com',phone:'+91 99887 76655',role:'Standard User',status:'Active',lastLogin:'5 hrs ago'},
  {name:'Meena R.',email:'meena@roadking.com',phone:'+91 88776 65544',role:'Viewer',status:'Active',lastLogin:'3 days ago'},
  {name:'Suresh Pillai',email:'suresh@roadking.com',phone:'+91 77665 54433',role:'Standard User',status:'Suspended',lastLogin:'30 days ago'},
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
        const data = await personnelService.getPersonnelByEntity('transporter', d.id);
        setUsers(data);
      } catch (err) {
        console.error('Error fetching personnel:', err);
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
        const newUser = await personnelService.addPersonnel({ ...userData, entityId: d.id, entityType: 'transporter' });
        setUsers([...users, { ...userData, id: newUser.id, lastLogin: 'Just now' }]);
      }
      setIsModalOpen(false);
      setUserToEdit(null);
    } catch (err) {
      console.error('Error saving personnel:', err);
      alert('Failed to save user. Please check console for details.');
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

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Loading Account Users...</div>;

  return (<>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 28px',borderBottom:'1px solid var(--border-light)'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} users under this transporter</span>
      <div style={{display:'flex',alignItems:'center',gap:'10px'}}>
        <SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search users..."/>
        {roles.isSuperAdmin&&<button 
          onClick={() => { setUserToEdit(null); setIsModalOpen(true); }}
          style={{display:'flex',alignItems:'center',gap:'6px',padding:'8px 18px',borderRadius:'8px',backgroundColor:'var(--primary-blue)',color:'white',fontSize:'12px',fontWeight:'600',border:'none',cursor:'pointer'}}
        ><Plus size={14}/> Add User</button>}
      </div>
    </div>
    <div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>User Name</Th><Th>Email</Th><Th>Phone</Th><Th>Role</Th><Th>Status</Th><Th>Last Login</Th>{roles.isAdminOrAbove&&<Th>Actions</Th>}</tr></thead>
      <tbody>
        {filtered.length === 0 ? (
          <tr><td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live users found for this transporter.</td></tr>
        ) : pg.map((u,i)=><TR key={u.id}><Td style={{fontWeight:'500'}}>{u.name}</Td><Td style={{color:'var(--text-muted)'}}>{u.email}</Td><Td>{u.phone}</Td><Td>{u.role}</Td><Td><Badge status={u.status}/></Td><Td style={{color:'var(--text-lighter)',fontSize:'12px'}}>{u.lastLogin}</Td>
        {roles.isAdminOrAbove&&<Td><div style={{display:'flex',gap:'6px'}}>
          <Btn icon={<Edit3 size={12}/>} label="Edit" onClick={() => { setUserToEdit(u); setIsModalOpen(true); }} />
          {roles.isSuperAdmin&&<Btn icon={<Trash2 size={12}/>} label="Remove" danger onClick={() => handleRemoveUser(u)} />}
        </div></Td>}
      </TR>)}</tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/>

    <UserPanel 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)} 
      onSave={handleSaveUser} 
      userToEdit={userToEdit}
      title="Transporter User"
    />

    <ConfirmationModal 
      isOpen={confirmRemoval.isOpen}
      onClose={() => setConfirmRemoval({ isOpen: false, userEmail: null })}
      onConfirm={confirmDelete}
      title="Remove User"
      message={`Are you sure you want to remove ${confirmRemoval.userEmail}? This will revoke their access to this transporter account.`}
      type="danger"
      confirmLabel="Remove Access"
    />
  </>);
};


/* ===== TAB 2: KYC ===== */
const KYCTab = ({d,roles}) => {
  const kycStatus = d.kycStatus||'Approved';
  const docs = [{name:'GST Certificate',verified:true,verifySource:'GST Portal',expiry:'Expiring in 7 days',ec:'#EA580C'},{name:'CIN Certificate',verified:true,verifySource:'MCA Portal',expiry:'Valid',ec:'#16A34A'},{name:'PAN Document',verified:true,verifySource:'PAN Verification',expiry:'Expired',ec:'#DC2626'},{name:'Udyam Certificate',verified:true,verifySource:'Udyam API',expiry:'Valid',ec:'#16A34A'}];
  return (
    <div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:'28px'}}>
      <div><SectionHead icon={<Shield size={15} color="var(--primary-blue)"/>} title="KYC Overview"/>
        <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'12px'}}>
          <MiniStat label="Status" value={kycStatus} color={kycStatus==='Approved'?'var(--semantic-success-text)':'var(--semantic-warning-text)'}/><MiniStat label="Submitted" value="15 Dec 2025"/><MiniStat label={kycStatus==='Rejected'?'Rejected Date':'Approved Date'} value="20 Dec 2025"/><MiniStat label={kycStatus==='Rejected'?'Rejected By':'Approved By'} value="Super Admin"/>
        </div>
        {kycStatus==='Rejected'&&<div style={{marginTop:'12px',padding:'12px 16px',borderRadius:'10px',backgroundColor:'var(--semantic-error-bg)',border:'1px solid var(--semantic-error-border)',fontSize:'13px',color:'var(--semantic-error-text)',display:'flex',alignItems:'center',gap:'8px'}}><XCircle size={15}/>Rejection Reason: GSTIN document unreadable.</div>}
      </div>
      <div><SectionHead icon={<Clock size={15} color="var(--primary-blue)"/>} title="Resubmission History"/>
        <div style={{borderLeft:'2px solid var(--border-medium)',paddingLeft:'20px',marginLeft:'6px',display:'flex',flexDirection:'column',gap:'16px'}}>
          {[{d:'20 Dec 2025',t:'KYC Approved by Super Admin',s:'Approved'},{d:'18 Dec 2025',t:'Documents resubmitted',s:'Resubmitted'},{d:'15 Dec 2025',t:'Initial submission',s:'Pending'}].map((item,i)=>(
            <div key={i} style={{position:'relative',paddingLeft:'10px'}}><div style={{position:'absolute',left:'-27px',top:'3px',width:'12px',height:'12px',borderRadius:'50%',backgroundColor:item.s==='Approved'?'var(--semantic-success-text)':item.s==='Rejected'?'var(--semantic-error-text)':'var(--semantic-warning-text)',border:'3px solid var(--card-bg)',boxShadow:'0 0 0 1px var(--border-medium)'}}/><div style={{fontSize:'11px',color:'var(--text-lighter)',marginBottom:'3px',fontWeight:'500'}}>{item.d}</div><div style={{fontSize:'13px',color:'var(--text-main)',fontWeight:'500'}}>{item.t}</div></div>))}
        </div>
      </div>
      <div><SectionHead icon={<FileText size={15} color="var(--primary-blue)"/>} title="Documents"/>
        <div style={{borderRadius:'10px',border:'1px solid var(--border-light)',overflow:'hidden'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>Document</Th><Th>Upload Date</Th><Th>Online Verification</Th><Th>Expiry Status</Th><Th>Actions</Th></tr></thead>
            <tbody>{docs.map((doc,i)=>(<TR key={i}><Td style={{fontWeight:'500'}}>{doc.name}</Td><Td>15 Dec 2025</Td>
              <Td><span style={{fontSize:'10px',fontWeight:'700',color:'var(--semantic-success-text)',padding:'3px 10px',borderRadius:'20px',backgroundColor:'var(--semantic-success-bg)',border:'1px solid var(--semantic-success-border)'}}>✓ Verified</span></Td>
              <Td><Badge status={doc.expiry==='Expired'?'Expired':doc.expiry==='Valid'?'Active':'Pending'}/></Td>
              <Td><div style={{display:'flex',gap:'8px'}}><Btn icon={<Eye size={12}/>} label="View" primary/><Btn icon={<Download size={12}/>} label="Download"/></div></Td></TR>))}</tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

/* ===== TAB 3: VEHICLES ===== */
const VehiclesTab = ({d,roles}) => {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page,setPage]=useState(1);
  const [search,setSearch]=useState('');

  useEffect(() => {
    const fetchVehicles = async () => {
      setLoading(true);
      try {
        const data = await vehicleService.getVehiclesByTransporter(d.id);
        setVehicles(data);
      } catch (err) {
        console.error('Error fetching vehicles:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchVehicles();
  }, [d.id]);

  const filtered=vehicles.filter(v=>!search||v.regNo.toLowerCase().includes(search.toLowerCase())||v.make.toLowerCase().includes(search.toLowerCase()));
  const tp=Math.max(1,Math.ceil(filtered.length/PER_PAGE));
  const pg=filtered.slice((page-1)*PER_PAGE,page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Loading Fleet Data...</div>;

  return (<>
    <div style={{display:'flex',gap:'12px',padding:'20px 28px',flexWrap:'wrap'}}>
      <StatCard icon="🚚" label="Total Vehicles" value={vehicles.length}/><StatCard icon="💤" label="Idle" value={vehicles.filter(v=>v.status==='Idle').length} accent="var(--text-muted)"/>
      <StatCard icon="🟢" label="On-Trip" value={vehicles.filter(v=>v.status==='Busy').length} accent="var(--semantic-success-text)"/><StatCard icon="⚠️" label="Expired Docs" value={vehicles.filter(v=>v.rcExpiry==='Expired'||v.insuranceExpiry==='Expired').length} accent="var(--semantic-error-text)"/>
    </div>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 28px',borderBottom:'1px solid var(--border-light)',borderTop:'1px solid var(--border-light)',flexWrap:'wrap',gap:'12px'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} vehicles</span>
      <SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search vehicles..."/>
    </div>
    <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'1100px'}}><thead><tr><Th>Reg. Number</Th><Th>Make</Th><Th>Fuel</Th><Th>GVW</Th><Th>Type</Th><Th>Status</Th><Th>Assigned Driver</Th><Th>RC Expiry</Th><Th>Insurance</Th></tr></thead>
      <tbody>
        {filtered.length === 0 ? (
          <tr><td colSpan="9" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live vehicles discovered for this fleet.</td></tr>
        ) : pg.map((v,i)=>(<TR key={v.id}><Td style={{fontWeight:'600',color:'var(--primary-blue)'}}>{v.regNo}</Td><Td>{v.make}</Td><Td>{v.fuel}</Td><Td>{v.gvw}</Td><Td>{v.type}</Td><Td><Badge status={v.status}/></Td><Td>{v.driver || '—'}</Td>
        <Td><Badge status={v.rcExpiry==='Expired'?'Expired':v.rcExpiry==='7 days'?'Pending':'Active'}/></Td><Td><Badge status={v.insuranceExpiry==='Expired'?'Expired':'Active'}/></Td></TR>))}
      </tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/>
  </>);
};

/* ===== TAB 4: DRIVERS ===== */
const DriversTab = ({d,roles}) => {
  const [page,setPage]=useState(1);
  const [drivers, setDrivers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDrivers = async () => {
      setLoading(true);
      try {
        const data = await driverService.getDriversByEntity('transporter', d.id);
        setDrivers(data);
      } catch (err) {
        console.error('Error fetching drivers:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchDrivers();
  }, [d.id]);

  const tp=Math.max(1,Math.ceil(drivers.length/PER_PAGE));
  const pg=drivers.slice((page-1)*PER_PAGE,page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Retrieving Personnel...</div>;

  return (<>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 28px',borderBottom:'1px solid var(--border-light)'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{drivers.length} drivers registered</span></div>
    <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'1100px'}}><thead><tr><Th>Driver Name</Th><Th>Mobile</Th><Th>Assigned Vehicle</Th><Th>DL Number</Th><Th>DL Expiry</Th><Th>Rating</Th><Th>Status</Th>{roles.isHelpdeskOrAbove&&<><Th>Aadhaar</Th><Th>DL Verified</Th></>}<Th>Actions</Th></tr></thead>
      <tbody>
        {drivers.length === 0 ? (
          <tr><td colSpan="10" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No drivers found for this transporter.</td></tr>
        ) : pg.map((dr,i)=>(<TR key={i}><Td style={{fontWeight:'500'}}>{dr.name}</Td><Td>{dr.mobile}</Td><Td style={{fontSize:'12px',color:'var(--text-muted)'}}>{dr.vehicle}</Td><Td>{dr.dlNo}</Td>
        <Td><Badge status={dr.dlExpiry==='Expired'?'Expired':dr.dlExpiry==='Near Expiry'?'Pending':'Active'}/></Td>
        <Td><div style={{display:'flex',alignItems:'center',gap:'3px'}}><Star size={12} color="var(--semantic-warning-text)" fill="var(--semantic-warning-text)"/>{dr.rating}</div></Td><Td><Badge status={dr.status}/></Td>
        {roles.isHelpdeskOrAbove&&<><Td><Badge status={dr.aadhaarVerified?'Verified':'Pending'}/></Td><Td><Badge status={dr.dlVerified?'Verified':'Pending'}/></Td></>}
        <Td><div style={{display:'flex',gap:'6px'}}><Btn icon={<Eye size={12}/>} label="DL" primary/>{roles.isAdminOrAbove&&<Btn icon={<Eye size={12}/>} label="Aadhaar"/>}</div></Td></TR>))}
      </tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={drivers.length}/>
  </>);
};


/* ===== TAB 5: TRIPS ===== */
const TripsTab = ({d,roles}) => {
  const [page,setPage]=useState(1);
  const [search,setSearch]=useState('');
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      setLoading(true);
      try {
        const data = await tripService.getTripsByEntity('transporter', d.id);
        setTrips(data);
      } catch (err) {
        console.error('Error fetching trips:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchTrips();
  }, [d.id]);

  const filtered = trips.filter(t => !search || t.id.toLowerCase().includes(search.toLowerCase()) || t.company.toLowerCase().includes(search.toLowerCase()));
  const tp = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pg = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Synchronizing with Supabase...</div>;

  return (<>
    <div style={{display:'flex',gap:'12px',padding:'20px 28px',flexWrap:'wrap'}}>
      <StatCard icon="📦" label="Total Trips" value={trips.length}/><StatCard icon="🟡" label="Active" value={trips.filter(t=>t.status==='Active').length} accent="var(--semantic-warning-text)"/><StatCard icon="✅" label="Completed" value={trips.filter(t=>t.status==='Completed').length} accent="var(--semantic-success-text)"/><StatCard icon="❌" label="Cancelled" value={trips.filter(t=>t.status==='Cancelled').length} accent="var(--semantic-error-text)"/>
      {roles.isManagerOrAbove&&<StatCard icon="👻" label="Orphan" value={trips.filter(t=>t.status==='Unassigned').length} accent="var(--primary-blue)"/>}
    </div>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 28px',borderBottom:'1px solid var(--border-light)',borderTop:'1px solid var(--border-light)',flexWrap:'wrap',gap:'12px'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} trips</span>
      <SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search trips..."/>
    </div>
    <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'1100px'}}><thead><tr><Th>Trip ID</Th><Th>Driver</Th><Th>Vehicle</Th><Th>Company (Shipper)</Th><Th>Route</Th><Th>Date</Th>{roles.isFinanceVisible&&<><Th>Amount</Th><Th>Payment</Th></>}<Th>Status</Th></tr></thead>
      <tbody>
        {filtered.length === 0 ? (
          <tr><td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live trips found for this transporter.</td></tr>
        ) : pg.map(t=>(<TR key={t.id}><Td><Link id={t.id}/></Td><Td>{t.driver}</Td><Td style={{fontSize:'12px',color:'var(--text-muted)'}}>{t.vehicle}</Td><Td>{t.company}</Td><Td>{t.route}</Td><Td>{t.tripDate}</Td>
        {roles.isFinanceVisible&&<><Td style={{fontWeight:'600'}}>{t.amount}</Td><Td><Badge status={t.payStatus}/></Td></>}<Td><Badge status={t.status}/></Td></TR>))}
      </tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/>
  </>);
};


/* ===== TAB 6: EARNINGS & FINANCE ===== */
const EarningsTab = ({d,roles}) => {
  const [page,setPage]=useState(1);
  const [search,setSearch]=useState('');
  const [view,setView]=useState('transactions');
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        if (view === 'transactions') {
          const txns = await transactionService.getTransactionsByEntity('transporter', d.id);
          setData(txns);
        } else {
          const invs = await transactionService.getInvoicesByEntity('transporter', d.id);
          setData(invs);
        }
      } catch (err) {
        console.error('Error fetching financial data:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchData();
  }, [d.id, view]);

  const filtered = data.filter(item => !search || item.id.toLowerCase().includes(search.toLowerCase()));
  const tp = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pg = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Accessing Ledger...</div>;

  return (<>
    <div style={{display:'flex',gap:'12px',padding:'20px 28px',flexWrap:'wrap'}}>
      <StatCard icon="💰" label="Wallet Balance" value="₹2,18,400"/><StatCard icon="📈" label="Total Earnings" value="₹12,45,000" accent="var(--semantic-success-text)"/>
      <StatCard icon="🏷️" label="Platform Fee (4%)" value="₹49,800" accent="var(--semantic-warning-text)"/><StatCard icon="⏳" label="Pending Payouts" value="₹35,200" accent="var(--semantic-warning-text)"/>
      <StatCard icon="✅" label="Completed Payouts" value="₹9,41,600" accent="var(--semantic-success-text)"/>
    </div>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 28px',borderBottom:'1px solid var(--border-light)',borderTop:'1px solid var(--border-light)',flexWrap:'wrap',gap:'12px'}}>
      <div style={{display:'flex',gap:'8px'}}>
        {['transactions','invoices'].map(v=>(<button key={v} onClick={()=>{setView(v);setPage(1);setSearch('');}} style={{padding:'6px 16px',borderRadius:'8px',fontSize:'12px',fontWeight:view===v?'600':'500',color:view===v?'var(--primary-blue)':'var(--text-muted)',backgroundColor:view===v?'var(--primary-light)':'transparent',border:view===v?'1px solid var(--primary-blue)':'1px solid var(--border-medium)',cursor:'pointer'}}>{v==='transactions'?'Transactions':'Invoices'}</button>))}
        <Btn icon={<Download size={13}/>} label="Export Statements"/>
      </div>
      <SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder={`Search ${view}...`}/>
    </div>
    {view==='transactions'?(<div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'900px'}}><thead><tr><Th>Txn ID</Th><Th>Trip ID</Th><Th>Type</Th><Th>Amount</Th><Th>Date</Th><Th>Status</Th><Th>Bank Ref</Th></tr></thead>
      <tbody>
        {filtered.length === 0 ? (
          <tr><td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live transactions recorded.</td></tr>
        ) : pg.map(t=>(<TR key={t.id}><Td style={{fontWeight:'600'}}>{t.id}</Td><Td><Link id={t.tripId}/></Td><Td>{t.type}</Td><Td style={{fontWeight:'700'}}>{t.amount}</Td><Td>{t.date}</Td><Td><Badge status={t.status}/></Td><Td style={{fontSize:'11px',color:'var(--text-lighter)'}}>{t.bankRef||'—'}</Td></TR>))}
      </tbody>
    </table></div>):(<div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'800px'}}><thead><tr><Th>Invoice ID</Th><Th>Trip ID</Th><Th>Amount</Th><Th>Platform Fee</Th><Th>Status</Th><Th>Actions</Th></tr></thead>
      <tbody>
        {filtered.length === 0 ? (
          <tr><td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live invoices found.</td></tr>
        ) : pg.map(inv=>(<TR key={inv.id}><Td style={{fontWeight:'600'}}>{inv.id}</Td><Td><Link id={inv.tripId}/></Td><Td style={{fontWeight:'600'}}>{inv.amount}</Td><Td style={{color:'var(--text-muted)'}}>{inv.platformFee}</Td><Td><Badge status={inv.status}/></Td>
        <Td><Btn icon={<Download size={12}/>} label="PDF" primary/></Td></TR>))}
      </tbody>
    </table></div>)}
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/>
  </>);
};


/* ===== TAB 7: ADDRESS BOOK ===== */
const AddressBookTab = ({d,roles}) => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAddresses = async () => {
      setLoading(true);
      try {
        const data = await addressService.getAddressesByEntity('transporter', d.id);
        setAddresses(data);
      } catch (err) {
        console.error('Error fetching addresses:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchAddresses();
  }, [d.id]);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Loading Saved Locations...</div>;

  return (
    <>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'16px 28px',borderBottom:'1px solid var(--border-light)'}}>
        <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{addresses.length} saved locations</span>
        {roles.isAdminOrAbove&&<button style={{display:'flex',alignItems:'center',gap:'6px',padding:'8px 18px',borderRadius:'8px',backgroundColor:'var(--primary-blue)',color:'white',fontSize:'12px',fontWeight:'600',border:'none',cursor:'pointer'}}><Plus size={14}/> Add Address</button>}
      </div>
      <div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>Location Nickname</Th><Th>Full Address</Th><Th>Type</Th><Th>Contact Person</Th><Th>Phone</Th><Th>Date Added</Th></tr></thead>
        <tbody>
          {addresses.length === 0 ? (
            <tr><td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No saved locations found.</td></tr>
          ) : addresses.map((a,i)=>(<TR key={a.id}><Td style={{fontWeight:'600',color:'var(--primary-blue)'}}>{a.nick}</Td><Td style={{maxWidth:'250px',overflow:'hidden',textOverflow:'ellipsis'}}>{a.addr}</Td><Td><Badge status={a.type==='Pickup'?'Active':a.type==='Drop'?'Open':'Verified'}/> {a.type}</Td><Td>{a.contact}</Td><Td>{a.phone}</Td><Td>{a.date}</Td></TR>))}
        </tbody>
      </table></div>
      <div style={{marginTop:'auto'}}/>
    </>
  );
};

/* ===== TAB 8: DISPUTES ===== */
const DisputesTab = ({d,roles}) => {
  const [disputes, setDisputes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page,setPage]=useState(1);

  useEffect(() => {
    const fetchDisputes = async () => {
      setLoading(true);
      try {
        const data = await supportService.getDisputesByEntity('transporter', d.id);
        setDisputes(data);
      } catch (err) {
        console.error('Error fetching disputes:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchDisputes();
  }, [d.id]);

  const tp=Math.max(1,Math.ceil(disputes.length/PER_PAGE));
  const pg=disputes.slice((page-1)*PER_PAGE,page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Loading Disputes...</div>;

  return (<>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 28px',borderBottom:'1px solid var(--border-light)'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{disputes.length} disputes</span></div>
    <div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>Dispute ID</Th><Th>Trip ID</Th><Th>Raised By</Th><Th>Category</Th><Th>Status</Th><Th>Resolution</Th></tr></thead>
      <tbody>
        {disputes.length === 0 ? (
          <tr><td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live disputes recorded.</td></tr>
        ) : pg.map(dp=>(<TR key={dp.id}><Td style={{fontWeight:'600'}}>{dp.id}</Td><Td><Link id={dp.tripId}/></Td><Td>{dp.raisedBy || '—'}</Td><Td>{dp.category}</Td><Td><Badge status={dp.status}/></Td><Td style={{color:'var(--text-muted)'}}>{dp.resolution}</Td></TR>))}
      </tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={disputes.length}/>
  </>);
};

/* ===== TAB 9: REVIEWS ===== */
const ReviewsTab = ({d,roles}) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page,setPage]=useState(1);

  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const data = await reviewService.getReviewsByEntity(d.id);
        setReviews(data);
      } catch (err) {
        console.error('Error fetching reviews:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchReviews();
  }, [d.id]);

  const tp=Math.max(1,Math.ceil(reviews.length/PER_PAGE));
  const pg=reviews.slice((page-1)*PER_PAGE,page*PER_PAGE);
  const avg = reviews.length > 0 ? (reviews.reduce((s,r)=>s+r.rating,0)/reviews.length).toFixed(1) : '0.0';

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Synchronizing Reviews...</div>;

  return (<>
    <div style={{display:'flex',gap:'14px',padding:'20px 28px',flexWrap:'wrap'}}>
      <div style={{flex:'1 1 160px',minWidth:'160px',padding:'20px',borderRadius:'12px',border:'1px solid var(--border-light)',textAlign:'center'}}>
        <div style={{fontSize:'36px',fontWeight:'800',color:'var(--primary-blue)'}}>{avg}</div>
        <div style={{display:'flex',justifyContent:'center',gap:'2px',margin:'6px 0'}}>{[1,2,3,4,5].map(s=><Star key={s} size={16} color="var(--semantic-warning-text)" fill={s<=Math.round(parseFloat(avg))?'var(--semantic-warning-text)':'none'}/>)}</div>
        <div style={{fontSize:'11px',color:'var(--text-lighter)',textTransform:'uppercase'}}>Combined Avg</div>
      </div>
      <div style={{flex:'1 1 120px',minWidth:'120px',padding:'20px',borderRadius:'12px',border:'1px solid var(--border-light)',textAlign:'center'}}>
        <div style={{fontSize:'36px',fontWeight:'800',color:'var(--primary-blue)'}}>{reviews.length}</div>
        <div style={{fontSize:'11px',color:'var(--text-lighter)',textTransform:'uppercase',marginTop:'6px'}}>Total Reviews</div>
      </div>
    </div>
    <div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>Trip ID</Th><Th>Rating</Th><Th>Feedback</Th><Th>Date</Th></tr></thead>
      <tbody>
        {reviews.length === 0 ? (
          <tr><td colSpan="4" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No feedback recorded yet.</td></tr>
        ) : pg.map((r,i)=>(<TR key={r.id}><Td><Link id={r.tripId}/></Td>
        <Td><div style={{display:'flex',gap:'1px'}}>{[1,2,3,4,5].map(s=><Star key={s} size={12} color="var(--semantic-warning-text)" fill={s<=r.rating?'var(--semantic-warning-text)':'none'}/>)}</div></Td>
        <Td style={{maxWidth:'200px',overflow:'hidden',textOverflow:'ellipsis',color:'var(--text-muted)'}}>{r.comment}</Td><Td>{r.date}</Td></TR>))}
      </tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={reviews.length}/>
  </>);
};

/* ===== TAB 10: NETWORK ===== */
const NetworkTab = ({d,roles}) => (
  <div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:'28px'}}>
    <div><SectionHead icon={<Users size={15} color="var(--primary-blue)"/>} title="Connected Companies"/>
      <div style={{borderRadius:'10px',border:'1px solid var(--border-light)',overflow:'hidden'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>Company Name</Th><Th>Total Trips Together</Th><Th>Last Trip Date</Th></tr></thead>
          <tbody>{mockNetwork.companies.map((c,i)=>(<TR key={i}><Td style={{fontWeight:'500',color:'var(--primary-blue)'}}>{c.name}</Td><Td style={{fontWeight:'600'}}>{c.trips}</Td><Td>{c.lastTrip}</Td></TR>))}</tbody>
        </table>
      </div>
    </div>
    {roles.isManagerOrAbove&&<div><SectionHead icon={<XCircle size={15} color="var(--semantic-error-text)"/>} title="Blocked Entities"/>
      {mockNetwork.blocked.length===0?<div style={{padding:'20px',textAlign:'center',color:'var(--text-lighter)',fontSize:'13px'}}>No blocked entities</div>:
      <div style={{borderRadius:'10px',border:'1px solid var(--border-light)',overflow:'hidden'}}>
        <table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>Company Name</Th><Th>Reason for Block</Th><Th>Blocked Date</Th></tr></thead>
          <tbody>{mockNetwork.blocked.map((b,i)=>(<TR key={i}><Td style={{fontWeight:'500',color:'var(--semantic-error-text)'}}>{b.name}</Td><Td style={{color:'var(--text-muted)'}}>{b.reason}</Td><Td>{b.date}</Td></TR>))}</tbody>
        </table>
      </div>}
    </div>}
  </div>
);

/* ===== TAB 11: TICKETS ===== */
const TicketsTab = ({d,roles}) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page,setPage]=useState(1);
  const [search,setSearch]=useState('');

  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true);
      try {
        const data = await supportService.getTicketsByEntity('transporter', d.id);
        setTickets(data);
      } catch (err) {
        console.error('Error fetching tickets:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchTickets();
  }, [d.id]);

  const filtered=tickets.filter(t=>!search||t.id.toLowerCase().includes(search.toLowerCase())||t.subject.toLowerCase().includes(search.toLowerCase()));
  const tp=Math.max(1,Math.ceil(filtered.length/PER_PAGE));
  const pg=filtered.slice((page-1)*PER_PAGE,page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Accessing Helpdesk...</div>;

  return (<>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 28px',borderBottom:'1px solid var(--border-light)'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} tickets</span>
      <SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search tickets..."/>
    </div>
    <div style={{overflowX:'auto'}}><table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>Ticket ID</Th><Th>Type</Th><Th>Subject</Th><Th>Status</Th><Th>Priority</Th><Th>Created</Th>{roles.isFinanceVisible&&<><Th>Trip ID</Th><Th>Amount</Th></>}</tr></thead>
      <tbody>
        {filtered.length === 0 ? (
          <tr><td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live tickets found for this account.</td></tr>
        ) : pg.map(t=>(<TR key={t.id}><Td style={{fontWeight:'600',color:'var(--primary-blue)'}}>{t.id}</Td><Td>{t.type}</Td><Td style={{maxWidth:'200px',overflow:'hidden',textOverflow:'ellipsis'}}>{t.subject}</Td><Td><Badge status={t.status}/></Td><Td><Badge status={t.priority}/></Td><Td>{t.created}</Td>
        {roles.isFinanceVisible&&<><Td>{t.tripId?<Link id={t.tripId}/>:'—'}</Td><Td style={{fontWeight:t.amount?'600':'400'}}>{t.amount||'—'}</Td></>}</TR>))}
      </tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/>
  </>);
};

/* ===== TAB 12: REWARDS ===== */
const RewardsTab = ({d,roles}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await rewardService.getRewardsByEntity('transporter', d.id);
        setData(res);
      } catch (err) {
        console.error('Error fetching rewards:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchData();
  }, [d.id]);

  if(!roles.isAdminOrAbove) return <div style={{padding:'60px',textAlign:'center'}}><Award size={24} color="var(--text-lighter)" style={{marginBottom:'12px'}}/><div style={{fontSize:'14px',color:'var(--text-lighter)'}}>You do not have permission to view rewards.</div></div>;
  if(loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Calculating Rewards...</div>;

  return (
    <div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:'28px'}}>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(240px, 1fr))',gap:'12px'}}>
        <MiniStat label="Current Balance" value={data?.summary.current || 0} color="var(--primary-blue)"/><MiniStat label="Lifetime Earned" value={data?.summary.lifetime || 0} color="var(--semantic-success-text)"/><MiniStat label="Total Redeemed" value={data?.summary.redeemed || 0} color="var(--semantic-warning-text)"/>
      </div>
      <div><SectionHead icon={<Award size={15} color="var(--primary-blue)"/>} title="Reward History Log"/>
        <div style={{borderRadius:'10px',border:'1px solid var(--border-light)',overflow:'hidden'}}>
          <table style={{width:'100%',borderCollapse:'collapse'}}><thead><tr><Th>Event Description</Th><Th>Points</Th><Th>Date</Th></tr></thead>
            <tbody>
              {(data?.history.length || 0) === 0 ? (
                <tr><td colSpan="3" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No incentive history available.</td></tr>
              ) : data.history.map((r,i)=>(<TR key={r.id}><Td>{r.event}</Td><Td style={{fontWeight:'700',color:r.type==='Credit'?'var(--semantic-success-text)':'var(--semantic-error-text)'}}>{r.points}</Td><Td>{r.date}</Td></TR>))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
