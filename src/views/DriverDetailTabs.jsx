import React, { useState, useEffect } from 'react';
import { Star, Download, Plus, Edit3, Eye, Trash2, ChevronLeft, ChevronRight, Search, Clock, Shield, CheckCircle, XCircle, Users, Award, CreditCard, Flag, EyeOff, FileText, RefreshCw, AlertTriangle, Loader2 } from 'lucide-react';
import * as tripService from '../services/tripService';
import * as transactionService from '../services/transactionService';
import * as personnelService from '../services/personnelService';
import * as reviewService from '../services/reviewService';
import * as supportService from '../services/supportService';
import * as rewardService from '../services/rewardService';

import UserPanel from '../components/UserPanel';
import ConfirmationModal from '../components/ConfirmationModal';

const PER_PAGE = 10;
const Badge = ({status}) => { const m={Active:'#16A34A',Completed:'#16A34A',Paid:'#16A34A',Success:'#16A34A',Approved:'#16A34A',Resolved:'#16A34A',Verified:'#16A34A',Valid:'#16A34A',Match:'#16A34A','Yes':'#16A34A',Pending:'#D97706','In Escrow':'#D97706',Hold:'#D97706',Idle:'#D97706','In Progress':'#D97706','Near Expiry':'#EA580C',Flagged:'#EA580C',Cancelled:'#DC2626',Failed:'#DC2626',Rejected:'#DC2626',Expired:'#DC2626',Blocked:'#DC2626',Suspended:'#DC2626',Mismatch:'#DC2626','No':'#DC2626',Open:'#2563EB',Busy:'#2563EB',Maintenance:'#D97706',Inactive:'#64748B',Hidden:'#64748B',Urgent:'#DC2626',High:'#EA580C',Medium:'#D97706',Low:'#16A34A','Driver-owned':'#2563EB','Transporter-owned':'#7C3AED','Advance Credit':'#2563EB','Final Credit':'#16A34A',Withdrawal:'#DC2626'}; const c=m[status]||'#64748B'; return <span style={{fontSize:'11px',fontWeight:'600',padding:'3px 10px',borderRadius:'20px',backgroundColor:`${c}15`,color:c,border:`1px solid ${c}30`,whiteSpace:'nowrap',display:'inline-block'}}>{status}</span>;};
const Pagination = ({currentPage,totalPages,onPageChange,totalItems}) => (<div style={{display:'flex',justifyContent:'space-between',alignItems:'center',padding:'14px 28px',borderTop:'1px solid var(--border-light)',backgroundColor:'var(--bg-color)',marginTop:'auto'}}><span style={{fontSize:'12px',color:'var(--text-lighter)'}}>Showing {Math.min((currentPage-1)*PER_PAGE+1,totalItems)}–{Math.min(currentPage*PER_PAGE,totalItems)} of {totalItems}</span><div style={{display:'flex',alignItems:'center',gap:'6px'}}><PgBtn onClick={()=>onPageChange(Math.max(1,currentPage-1))} disabled={currentPage===1}><ChevronLeft size={14}/></PgBtn>{Array.from({length:Math.min(totalPages,5)},(_,i)=>{let p;if(totalPages<=5)p=i+1;else if(currentPage<=3)p=i+1;else if(currentPage>=totalPages-2)p=totalPages-4+i;else p=currentPage-2+i;return <PgBtn key={p} onClick={()=>onPageChange(p)} active={p===currentPage}>{p}</PgBtn>;})}<PgBtn onClick={()=>onPageChange(Math.min(totalPages,currentPage+1))} disabled={currentPage>=totalPages}><ChevronRight size={14}/></PgBtn></div></div>);
const PgBtn = ({children,onClick,disabled,active})=>(<button onClick={onClick} disabled={disabled} style={{width:'30px',height:'30px',borderRadius:'8px',border:active?'none':'1px solid var(--border-medium)',backgroundColor:active?'var(--primary-blue)':'var(--card-bg)',color:active?'white':'var(--text-main)',cursor:disabled?'default':'pointer',opacity:disabled?0.4:1,display:'flex',alignItems:'center',justifyContent:'center',fontSize:'12px',fontWeight:'600'}}>{children}</button>);
const StatCard = ({icon,label,value,accent}) => (<div style={{flex:'1 1 140px',padding:'16px 20px',borderRadius:'12px',border:'1px solid var(--border-light)',backgroundColor:'var(--card-bg)'}}><div style={{fontSize:'11px',color:'var(--text-lighter)',marginBottom:'8px',textTransform:'uppercase',letterSpacing:'0.4px',display:'flex',alignItems:'center',gap:'6px'}}><span style={{fontSize:'14px'}}>{icon}</span> {label}</div><div style={{fontSize:'24px',fontWeight:'800',color:accent||'var(--primary-blue)',letterSpacing:'-0.5px'}}>{value}</div></div>);
const Th = ({children,style:s})=>(<th style={{padding:'11px 16px',fontSize:'11px',fontWeight:'600',color:'var(--text-lighter)',textTransform:'uppercase',letterSpacing:'0.5px',textAlign:'left',borderBottom:'1px solid var(--border-medium)',whiteSpace:'nowrap',backgroundColor:'var(--bg-color)',...s}}>{children}</th>);
const Td = ({children,style:s})=>(<td style={{padding:'12px 16px',color:'var(--text-main)',whiteSpace:'nowrap',fontSize:'13px',borderBottom:'1px solid var(--border-light)',...s}}>{children}</td>);
const Link = ({id})=><span style={{color:'var(--primary-blue)',fontWeight:'600',cursor:'pointer',fontSize:'13px'}}>{id}</span>;
const Btn = ({icon,label,danger,primary,onClick})=>(<button onClick={onClick} style={{display:'flex',alignItems:'center',gap:'4px',padding:'5px 12px',borderRadius:'6px',border:`1px solid ${danger?'#FECACA':primary?'var(--primary-blue)':'var(--border-medium)'}`,backgroundColor:danger?'#FEF2F2':primary?'var(--primary-blue)':'var(--card-bg)',color:danger?'#DC2626':primary?'white':'var(--text-main)',fontSize:'11px',fontWeight:'500',cursor:'pointer',whiteSpace:'nowrap'}}>{icon} {label}</button>);
const SearchInput = ({value,onChange,placeholder})=>(<div style={{display:'flex',alignItems:'center',gap:'8px',padding:'7px 14px',borderRadius:'8px',border:'1px solid var(--border-medium)',backgroundColor:'var(--card-bg)',minWidth:'240px'}}><Search size={14} color="var(--text-lighter)"/><input value={value} onChange={e=>onChange(e.target.value)} placeholder={placeholder||'Search...'} style={{border:'none',outline:'none',fontSize:'12px',color:'var(--text-main)',backgroundColor:'transparent',width:'100%'}}/></div>);
const SectionHead = ({icon,title})=>(<h3 style={{fontSize:'13px',fontWeight:'600',color:'var(--text-main)',margin:'0 0 16px 0',textTransform:'uppercase',letterSpacing:'0.4px',display:'flex',alignItems:'center',gap:'8px'}}>{icon} {title}</h3>);
const MiniStat = ({label,value,color})=>(<div style={{padding:'16px 20px',borderRadius:'12px',border:'1px solid var(--border-light)',backgroundColor:'var(--card-bg)'}}><div style={{fontSize:'10px',color:'var(--text-lighter)',marginBottom:'6px',textTransform:'uppercase',letterSpacing:'0.5px',fontWeight:'500'}}>{label}</div><div style={{fontSize:'18px',fontWeight:'700',color:color||'var(--primary-blue)'}}>{value}</div></div>);
const TR = ({children})=>(<tr style={{transition:'background 0.1s'}} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>{children}</tr>);
const InfoRow = ({label,value,note})=>(<div style={{padding:'6px 0'}}><div style={{fontSize:'11px',color:'var(--text-lighter)',textTransform:'uppercase',letterSpacing:'0.4px',marginBottom:'4px'}}>{label}</div><div style={{fontSize:'13px',color:'var(--text-main)',fontWeight:'500'}}>{value} {note&&<span style={{fontSize:'10px',color:'#16A34A',marginLeft:'6px',fontWeight:'600'}}>{note}</span>}</div></div>);

/* MOCK DATA */
const locs = ['Mumbai','Delhi','Bangalore','Chennai','Hyderabad','Kolkata','Pune','Kochi'];
const companyNames = ['FastTrack Co','SpeedLine Logistics','OmniHaul LLP','PrimeLoad Inc','BlueFreight Co'];
const mockTrips = Array.from({length:25},(_,i)=>{const s=['Active','Completed','Cancelled','Completed'][i%4];return{id:`TRP-${300000+i}`,transporter:['RoadKing Transport','FastFreight Ltd','Independent'][i%3],company:companyNames[i%5],route:`${locs[i%8]} → ${locs[(i+3)%8]}`,vehicle:'KA-01-AB-1234',tripDate:`${(i%28)+1} Mar 2026`,deliveryDate:s==='Completed'?`${(i%28)+3} Mar 2026`:'—',amount:`₹${(5000+Math.floor(Math.random()*30000)).toLocaleString('en-IN')}`,walletPaid:`₹${(4000+Math.floor(Math.random()*20000)).toLocaleString('en-IN')}`,status:s,pod:s==='Completed'?'Yes':'No',rating:s==='Completed'?(3+Math.floor(Math.random()*3))+'★':'—'};});
const mockTxns = Array.from({length:15},(_,i)=>({id:`TXN-W${900000+i}`,type:['Advance Credit','Final Credit','Withdrawal','Advance Credit'][i%4],amount:`₹${(2000+Math.floor(Math.random()*15000)).toLocaleString('en-IN')}`,tripId:i%4!==2?`TRP-${300000+i}`:null,date:`${(i%28)+1} Mar 2026`,status:['Success','Pending','Failed','Success'][i%4],bankRef:i%4===2?`NEFT${Math.floor(Math.random()*999999)}`:null}));
const mockTickets = Array.from({length:6},(_,i)=>({id:`DDN-66${String(i+1).padStart(2,'0')}`,type:['KYC Approval','Support','Dispute','Refund','Support','KYC Approval'][i],subject:['KYC document resubmission','App login issue','Payment dispute','Trip cancellation refund','Vehicle photo update','DL expiry renewal'][i],status:['Pending','Resolved','Open','Hold','Approved','Rejected'][i],priority:['High','Low','Medium','Urgent','Low','High'][i],created:`${(i*4+3)} Mar 2026`,closedBy:i===1?'Admin — 12 Mar':i===4?'System — 10 Mar':'—',tripId:i===2?'TRP-300008':i===3?'TRP-300012':null,amount:i===3?'₹4,500':null}));
const mockReviews = Array.from({length:8},(_,i)=>({company:companyNames[i%5],rating:[5,4,3,2,5,4,1,3][i],feedback:['Excellent on-time delivery','Good communication','Average','Rough handling of goods','Outstanding professionalism','Decent job','Very late, poor attitude','Met basic expectations'][i],tripId:`TRP-${300000+i*3}`,date:`${25-i*2} Mar 2026`,reviewStatus:['Active','Active','Flagged','Active','Active','Hidden','Active','Active'][i]}));
const mockRewards = {summary:{current:850,lifetime:1500,redeemed:650,tier:'Silver'},breakdown:{referral:'200 pts / ₹500',performance:'350 pts / ₹875',incentive:'₹1,200'},redemptions:[{id:'RDM-001',amount:'150 pts',date:'28 Mar 2026',type:'Cash to Wallet'},{id:'RDM-002',amount:'200 pts',date:'15 Mar 2026',type:'Gift'},{id:'RDM-003',amount:'300 pts',date:'01 Mar 2026',type:'Cash to Wallet'}],history:[{event:'Trip Completed (TRP-300001)',points:'+50',date:'28 Mar 2026'},{event:'Referral Bonus — New Driver',points:'+200',date:'20 Mar 2026'},{event:'On-time Bonus',points:'+100',date:'15 Mar 2026'},{event:'Points Redeemed',points:'-150',date:'10 Mar 2026'}]};
const mockUsers = [{name:'Rajesh Kumar',email:'rajesh.k@gmail.com',phone:'+91 98450 12345',role:'Driver (Primary)',status:'Active',lastLogin:'30 min ago'},{name:'RoadKing Transport Admin',email:'admin@roadking.com',phone:'+91 87654 09876',role:'Transporter Admin (Linked)',status:'Active',lastLogin:'2 hrs ago'}];

export const renderDriverTabContent = (tab, d, roles) => {
  const map = {'Trip History':TripsTab,'Account Users':AccountUsersTab,'Contact Details':ContactTab,'KYC Documents':KYCTab,'Vehicle Mapping':VehicleTab,'Bank Account':BankTab,'Rewards & Incentives':RewardsTab,'Ratings & Reviews':ReviewsTab,'Tickets':TicketsTab,'Wallet':WalletTab};
  const C = map[tab]; return C ? <C d={d} roles={roles}/> : null;
};

/* TAB: ACCOUNT USERS */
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
        const data = await personnelService.getPersonnelByEntity('driver', d.id);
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
        const newUser = await personnelService.addPersonnel({ ...userData, entityId: d.id, entityType: 'driver' });
        setUsers([...users, { ...userData, id: newUser.id, lastLogin: 'Just now' }]);
      }
      setIsModalOpen(false);
      setUserToEdit(null);
    } catch (err) {
      console.error('Error saving personnel:', err);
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

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Loading Linked Accounts...</div>;

  return (<>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 28px',borderBottom:'1px solid var(--border-light)',flexWrap:'wrap',gap:'12px'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} linked accounts</span>
      <div style={{display:'flex',alignItems:'center',gap:'10px',flexWrap:'wrap'}}>
        <SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search users..."/>
        {roles.isAdminOrAbove && (
          <button 
            onClick={() => { setUserToEdit(null); setIsModalOpen(true); }}
            style={{display:'flex',alignItems:'center',gap:'6px',padding:'8px 18px',borderRadius:'8px',backgroundColor:'var(--primary-blue)',color:'white',fontSize:'12px',fontWeight:'600',border:'none',cursor:'pointer'}}
          ><Plus size={14}/> Add Account</button>
        )}
      </div>
    </div>
    <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'800px'}}><thead><tr><Th>User Name</Th><Th>Email</Th><Th>Phone</Th><Th>Role</Th><Th>Status</Th><Th>Last Login</Th>{roles.isAdminOrAbove && <Th>Actions</Th>}</tr></thead>
      <tbody>{pg.map((u,i)=>(<TR key={i}><Td style={{fontWeight:'500'}}>{u.name}</Td><Td style={{color:'var(--text-muted)'}}>{u.email}</Td><Td>{u.phone}</Td><Td>{u.role}</Td><Td><Badge status={u.status}/></Td><Td style={{color:'var(--text-lighter)',fontSize:'12px'}}>{u.lastLogin}</Td>
        {roles.isAdminOrAbove && (
          <Td>
            <div style={{display:'flex',gap:'6px'}}>
              <Btn icon={<Edit3 size={12}/>} label="Edit" onClick={() => { setUserToEdit(u); setIsModalOpen(true); }} />
              {roles.isSuperAdmin && <Btn icon={<Trash2 size={12}/>} label="Remove" danger onClick={() => handleRemoveUser(u.email)} />}
            </div>
          </Td>
        )}
      </TR>))}</tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/>

    <UserPanel 
      isOpen={isModalOpen} 
      onClose={() => setIsModalOpen(false)} 
      onSave={handleSaveUser} 
      userToEdit={userToEdit}
      title="Linked Account"
    />

    <ConfirmationModal 
      isOpen={confirmRemoval.isOpen}
      onClose={() => setConfirmRemoval({ isOpen: false, userEmail: null })}
      onConfirm={confirmDelete}
      title="Remove Account"
      message={`Are you sure you want to remove access for ${confirmRemoval.userEmail}? This action cannot be undone.`}
      type="danger"
      confirmLabel="Confirm Removal"
    />
  </>);
};

/* TAB: CONTACT DETAILS */
const ContactTab = ({d,roles}) => (
  <div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:'28px'}}>
    <div><SectionHead icon={<Users size={15} color="var(--primary-blue)"/>} title="Personal Info"/>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',gap:'12px 32px'}}>
        <InfoRow label="Full Name" value={d.name||'Rajesh Kumar'}/><InfoRow label="Registered Mobile" value={d.phone||'+91 98450 12345'} note="OTP Verified ✓"/>
        <InfoRow label="Email Address" value="rajesh.k@gmail.com" note="Optional"/><InfoRow label="Current Location (GPS)" value="12.9716°N, 77.5946°E — Bangalore"/>
        {roles.isHelpdeskOrAbove&&<><InfoRow label="Address from Aadhaar" value="123 MG Road, Hassan, Karnataka 573201"/><InfoRow label="Date of Birth" value="15 Aug 1985"/></>}
      </div>
    </div>
    {roles.isHelpdeskOrAbove&&<div><SectionHead icon={<Shield size={15} color="var(--primary-blue)"/>} title="Emergency Contact"/>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',gap:'12px 32px'}}>
        <InfoRow label="Emergency Contact Name" value="Lakshmi K."/><InfoRow label="Emergency Contact Mobile" value="+91 99887 76655"/>
      </div>
    </div>}
  </div>
);

/* TAB: KYC DOCUMENTS */
const KYCTab = ({d,roles}) => {
  const kycStatus=d.kycStatus||'Approved';
  const docs=[{name:'Aadhaar Front',verified:true,src:'DigiLocker',expiry:'N/A',ec:'#16A34A'},{name:'Aadhaar Back',verified:true,src:'DigiLocker',expiry:'N/A',ec:'#16A34A'},{name:'Driving Licence',verified:true,src:'VAHAN',expiry:'15 Sep 2028',ec:'#16A34A'}];
  return (<div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:'28px'}}>
    <div><SectionHead icon={<Shield size={15} color="var(--primary-blue)"/>} title="KYC Overview"/>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(140px,1fr))',gap:'12px'}}>
        <MiniStat label="Status" value={kycStatus} color={kycStatus==='Approved'?'#16A34A':'#D97706'}/><MiniStat label="Method" value="DigiLocker"/><MiniStat label="Submitted" value="10 Dec 2025"/><MiniStat label="Approved By" value="Admin"/>
        {roles.isHelpdeskOrAbove&&<><MiniStat label="Aadhaar (last 4)" value="•••• 7890"/><MiniStat label="Name Match" value="Match" color="#16A34A"/></>}
      </div>
      {kycStatus==='Rejected'&&<div style={{marginTop:'12px',padding:'12px 16px',borderRadius:'10px',backgroundColor:'#FEF2F2',border:'1px solid #FECACA',fontSize:'13px',color:'#DC2626',display:'flex',alignItems:'center',gap:'8px'}}><XCircle size={15}/>Rejection Reason: DL document expired.</div>}
    </div>
    <div><SectionHead icon={<FileText size={15} color="var(--primary-blue)"/>} title="Driving Licence"/>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',gap:'12px 32px'}}>
        <InfoRow label="DL Number" value="KA50/2020/1234"/><InfoRow label="DL Expiry" value="15 Sep 2028"/><InfoRow label="DL Issue Date" value="15 Sep 2020"/><InfoRow label="Issuing RTO / State" value="Bangalore RTO, Karnataka"/><InfoRow label="DL Verification" value="✓ Verified via VAHAN"/>
      </div>
    </div>
    <div><SectionHead icon={<Clock size={15} color="var(--primary-blue)"/>} title="Resubmission History"/>
      <div style={{borderLeft:'2px solid var(--border-medium)',paddingLeft:'20px',marginLeft:'6px',display:'flex',flexDirection:'column',gap:'16px'}}>
        {[{d:'20 Dec 2025',t:'KYC Approved by Admin',s:'Approved'},{d:'18 Dec 2025',t:'DL resubmitted — new scan',s:'Resubmitted'},{d:'10 Dec 2025',t:'Initial submission',s:'Pending'}].map((item,i)=>(<div key={i} style={{position:'relative',paddingLeft:'10px'}}><div style={{position:'absolute',left:'-27px',top:'3px',width:'12px',height:'12px',borderRadius:'50%',backgroundColor:item.s==='Approved'?'#16A34A':item.s==='Rejected'?'#DC2626':'#D97706',border:'3px solid var(--card-bg)',boxShadow:'0 0 0 1px var(--border-medium)'}}/><div style={{fontSize:'11px',color:'var(--text-lighter)',marginBottom:'3px',fontWeight:'500'}}>{item.d}</div><div style={{fontSize:'13px',color:'var(--text-main)',fontWeight:'500'}}>{item.t}</div></div>))}
      </div>
    </div>
    <div><SectionHead icon={<FileText size={15} color="var(--primary-blue)"/>} title="Documents"/>
      <div style={{borderRadius:'10px',border:'1px solid var(--border-light)',overflowX:'auto', WebkitOverflowScrolling: 'touch'}}>
        <table style={{width:'100%',borderCollapse:'collapse',minWidth:'800px'}}><thead><tr><Th>Document</Th><Th>Upload Date</Th><Th>Verification</Th><Th>Expiry</Th><Th>Actions</Th></tr></thead>
          <tbody>{docs.map((doc,i)=>(<TR key={i}><Td style={{fontWeight:'500'}}>{doc.name}</Td><Td>10 Dec 2025</Td><Td><span style={{fontSize:'10px',fontWeight:'700',color:'#16A34A',padding:'3px 10px',borderRadius:'20px',backgroundColor:'#DCFCE7'}}>✓ {doc.src}</span></Td><Td><Badge status={doc.expiry==='N/A'?'Active':doc.expiry}/></Td><Td><div style={{display:'flex',gap:'8px'}}><Btn icon={<Eye size={12}/>} label="View" primary/><Btn icon={<Download size={12}/>} label="Download"/></div></Td></TR>))}</tbody>
        </table>
      </div>
    </div>
  </div>);
};

/* TAB: VEHICLE MAPPING */
const VehicleTab = ({d,roles}) => (
  <div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:'28px'}}>
    <div><SectionHead icon={<Shield size={15} color="var(--primary-blue)"/>} title="Assigned Vehicle"/>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',gap:'12px 32px'}}>
        <InfoRow label="Registration Number" value="KA-01-AB-1234"/><InfoRow label="Make & Model" value="Tata Prima 4928.S"/>
        <InfoRow label="Type / Category" value="Open Body — 16T"/><InfoRow label="Fuel Type" value="Diesel"/>
        <InfoRow label="Vehicle Status" value="Idle"/><InfoRow label="Owner Type" value="Transporter-owned"/>
        <InfoRow label="Transporter" value={d.transporter||'RoadKing Transport'}/>
      </div>
    </div>
    <div><SectionHead icon={<FileText size={15} color="var(--primary-blue)"/>} title="Vehicle Documents"/>
      <div style={{borderRadius:'10px',border:'1px solid var(--border-light)',overflowX:'auto', WebkitOverflowScrolling: 'touch'}}>
        <table style={{width:'100%',borderCollapse:'collapse',minWidth:'700px'}}><thead><tr><Th>Document</Th><Th>Expiry Date</Th><Th>Status</Th><Th>Actions</Th></tr></thead>
          <tbody>{[{n:'RC Book',e:'15 Mar 2028',s:'Valid'},{n:'Insurance Policy',e:'20 Jun 2026',s:'Valid'},{n:'PUC Certificate',e:'10 Apr 2026',s:'Near Expiry'},{n:'Fitness Certificate',e:'01 Jan 2027',s:'Valid'},{n:'Road Tax Certificate',e:'N/A',s:'Valid'},{n:'Permit Certificate',e:'15 Dec 2026',s:'Valid'},{n:'GPS Certificate',e:'N/A',s:'Valid'}].map((doc,i)=>(<TR key={i}><Td style={{fontWeight:'500'}}>{doc.n}</Td><Td>{doc.e}</Td><Td><Badge status={doc.s}/></Td><Td><div style={{display:'flex',gap:'8px'}}><Btn icon={<Eye size={12}/>} label="View" primary/><Btn icon={<Download size={12}/>} label="Download"/></div></Td></TR>))}</tbody>
        </table>
      </div>
    </div>
  </div>
);

/* TAB: TRIPS */
const TripsTab = ({d,roles}) => {
  const [page,setPage]=useState(1);
  const [search,setSearch]=useState('');
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrips = async () => {
      setLoading(true);
      try {
        const data = await tripService.getTripsByEntity('driver', d.id);
        setTrips(data);
      } catch (err) {
        console.error('Error fetching driver trips:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchTrips();
  }, [d.id]);

  const filtered = trips.filter(t => !search || t.id.toLowerCase().includes(search.toLowerCase()) || t.company.toLowerCase().includes(search.toLowerCase()));
  const tp = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pg = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Loading Assignment History...</div>;

  return (<>
    <div style={{display:'flex',gap:'12px',padding:'20px 28px',flexWrap:'wrap'}}>
      <StatCard icon="📦" label="Total Trips" value={trips.length}/><StatCard icon="🟡" label="Active" value={trips.filter(t=>t.status==='Active').length} accent="#D97706"/><StatCard icon="✅" label="Completed" value={trips.filter(t=>t.status==='Completed').length} accent="#16A34A"/><StatCard icon="❌" label="Cancelled" value={trips.filter(t=>t.status==='Cancelled').length} accent="#DC2626"/>
    </div>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 28px',borderBottom:'1px solid var(--border-light)',borderTop:'1px solid var(--border-light)',flexWrap:'wrap',gap:'12px'}}><span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} trips</span><SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search trips..."/></div>
    <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'1200px'}}><thead><tr><Th>Trip ID</Th><Th>Transporter</Th><Th>Company</Th><Th>Route</Th><Th>Vehicle</Th><Th>Trip Date</Th><Th>Delivery</Th>{roles.isFinanceVisible&&<><Th>Amount</Th><Th>Wallet Paid</Th></>}<Th>Status</Th><Th>POD</Th><Th>Rating</Th></tr></thead>
      <tbody>
        {filtered.length === 0 ? (
          <tr><td colSpan="11" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live trip history found for this driver.</td></tr>
        ) : pg.map(t=>(<TR key={t.id}><Td><Link id={t.id}/></Td><Td style={{fontSize:'12px',color:'var(--text-muted)'}}>{t.transporter}</Td><Td>{t.company}</Td><Td>{t.route}</Td><Td style={{fontSize:'12px'}}>{t.vehicle}</Td><Td>{t.tripDate}</Td><Td>{t.deliveryDate}</Td>
        {roles.isFinanceVisible&&<><Td style={{fontWeight:'600'}}>{t.amount}</Td><Td style={{fontWeight:'500'}}>{t.amount}</Td></>}<Td><Badge status={t.status}/></Td><Td><Badge status={t.pod || 'No'}/></Td><Td>{t.rating || '—'}</Td></TR>))}
      </tbody>
    </table></div><Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/></>);
};


/* TAB: BANK ACCOUNT */
const BankTab = ({d,roles}) => {
  if (!roles.isFinanceVisible && !roles.isSuperAdmin) return <div style={{padding:'60px',textAlign:'center'}}><CreditCard size={24} color="var(--text-lighter)" style={{marginBottom:'12px'}}/><div style={{fontSize:'14px',color:'var(--text-lighter)'}}>You do not have permission to view bank details.</div></div>;
  return (<div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:'28px'}}>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))',gap:'12px'}}>
      <MiniStat label="Verification Status" value="Verified" color="#16A34A"/><MiniStat label="Penny Drop" value="Success" color="#16A34A"/>
    </div>
    <div><SectionHead icon={<CreditCard size={15} color="var(--primary-blue)"/>} title="Account Details"/>
      <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(280px, 1fr))',gap:'12px 32px'}}>
        <InfoRow label="Account Holder Name" value="Rajesh Kumar"/><InfoRow label="Account Number" value="•••• •••• 4567"/>
        <InfoRow label="IFSC Code" value="SBIN0001234"/><InfoRow label="Bank Name" value="State Bank of India"/><InfoRow label="UPI ID" value="rajesh@upi"/>
      </div>
    </div>
    <div><SectionHead icon={<Clock size={15} color="var(--primary-blue)"/>} title="Verification Log"/>
      <div style={{borderRadius:'10px',border:'1px solid var(--border-light)',overflowX:'auto', WebkitOverflowScrolling: 'touch'}}>
        <table style={{width:'100%',borderCollapse:'collapse',minWidth:'600px'}}><thead><tr><Th>Attempt Date</Th><Th>Status</Th><Th>Failure Reason</Th><Th>Retry #</Th></tr></thead>
          <tbody>{[{date:'20 Dec 2025',status:'Success',reason:'—',retry:2},{date:'18 Dec 2025',status:'Failed',reason:'Name mismatch',retry:1}].map((v,i)=>(<TR key={i}><Td>{v.date}</Td><Td><Badge status={v.status}/></Td><Td style={{color:'var(--text-muted)'}}>{v.reason}</Td><Td>{v.retry}</Td></TR>))}</tbody>
        </table>
      </div>
    </div>
    <div style={{display:'flex',gap:'10px'}}>
      {roles.isFinanceVisible&&<Btn icon={<RefreshCw size={12}/>} label="Trigger Re-verification" primary/>}
      {roles.isSuperAdmin&&<Btn icon={<CheckCircle size={12}/>} label="Override — Mark Verified"/>}
    </div>
  </div>);
};

/* TAB: REWARDS & INCENTIVES */
const RewardsTab = ({d,roles}) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const res = await rewardService.getRewardsByEntity('driver', d.id);
        setData(res);
      } catch (err) {
        console.error('Error fetching driver rewards:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchData();
  }, [d.id]);

  if (!roles.isAdminOrAbove) return <div style={{padding:'60px',textAlign:'center'}}><Award size={24} color="var(--text-lighter)" style={{marginBottom:'12px'}}/><div style={{fontSize:'14px',color:'var(--text-lighter)'}}>You do not have permission to view rewards.</div></div>;
  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Calculating Incentives...</div>;

  return (<div style={{padding:'24px 28px',display:'flex',flexDirection:'column',gap:'28px'}}>
    <div style={{display:'grid',gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',gap:'12px'}}>
      <MiniStat label="Current Points" value={data?.summary.current || 0}/><MiniStat label="Lifetime Earned" value={data?.summary.lifetime || 0} color="#16A34A"/><MiniStat label="Redeemed" value={data?.summary.redeemed || 0} color="#D97706"/><MiniStat label="Tier / Level" value="Silver" color="#7C3AED"/>
    </div>
    <div><SectionHead icon={<Award size={15} color="var(--primary-blue)"/>} title="Reward History Log"/>
      <div style={{borderRadius:'10px',border:'1px solid var(--border-light)',overflowX:'auto', WebkitOverflowScrolling: 'touch'}}>
        <table style={{width:'100%',borderCollapse:'collapse',minWidth:'600px'}}><thead><tr><Th>Event Description</Th><Th>Points</Th><Th>Date</Th></tr></thead>
          <tbody>
            {(data?.history.length || 0) === 0 ? (
              <tr><td colSpan="3" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No incentive history for this driver.</td></tr>
            ) : data.history.map((r,i)=>(<TR key={r.id}><Td>{r.event}</Td><Td style={{fontWeight:'700',color:r.type==='Credit'?'#16A34A':'#DC2626'}}>{r.points}</Td><Td>{r.date}</Td></TR>))}
          </tbody>
        </table>
      </div>
    </div>
  </div>);
};

/* TAB: RATINGS & REVIEWS */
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
        console.error('Error fetching driver reviews:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchReviews();
  }, [d.id]);

  const tp=Math.max(1,Math.ceil(reviews.length/PER_PAGE));
  const pg=reviews.slice((page-1)*PER_PAGE,page*PER_PAGE);
  const avg = reviews.length > 0 ? (reviews.reduce((s,r)=>s+r.rating,0)/reviews.length).toFixed(1) : '0.0';
  const breakdown=[5,4,3,2,1].map(s=>({star:s,count:reviews.filter(r=>r.rating===s).length}));

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Compiling Performance Feedback...</div>;

  return (<>
    <div style={{display:'flex',gap:'14px',padding:'20px 28px',flexWrap:'wrap',alignItems:'flex-start'}}>
      <div style={{flex:'1 1 120px',minWidth:'120px',padding:'20px',borderRadius:'12px',border:'1px solid var(--border-light)',textAlign:'center'}}>
        <div style={{fontSize:'36px',fontWeight:'800',color:'var(--primary-blue)'}}>{avg}</div>
        <div style={{display:'flex',justifyContent:'center',gap:'2px',margin:'6px 0'}}>{[1,2,3,4,5].map(s=><Star key={s} size={16} color="#F59E0B" fill={s<=Math.round(parseFloat(avg))?'#F59E0B':'none'}/>)}</div>
        <div style={{fontSize:'11px',color:'var(--text-lighter)'}}>{reviews.length} reviews</div>
      </div>
      <div style={{flex:'1 1 200px',minWidth:'200px',padding:'16px 20px',borderRadius:'12px',border:'1px solid var(--border-light)'}}>
        {breakdown.map(b=>(<div key={b.star} style={{display:'flex',alignItems:'center',gap:'8px',marginBottom:'4px'}}><span style={{fontSize:'12px',width:'20px'}}>{b.star}★</span><div style={{flex:1,height:'8px',borderRadius:'4px',backgroundColor:'var(--border-light)'}}><div style={{height:'8px',borderRadius:'4px',backgroundColor:'#F59E0B',width:`${reviews.length > 0 ? (b.count/reviews.length)*100 : 0}%`}}/></div><span style={{fontSize:'11px',color:'var(--text-lighter)',width:'20px',textAlign:'right'}}>{b.count}</span></div>))}
      </div>
    </div>
    <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'1000px'}}><thead><tr><Th>Trip ID</Th><Th>Rating</Th><Th>Feedback Content</Th><Th>Date</Th>{roles.isManagerOrAbove&&<><Th>Status</Th><Th>Action</Th></>}</tr></thead>
      <tbody>
        {reviews.length === 0 ? (
          <tr><td colSpan="6" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No trip ratings found for this driver.</td></tr>
        ) : pg.map((r,i)=>(<TR key={r.id}><Td><Link id={r.tripId}/></Td><Td><div style={{display:'flex',gap:'1px'}}>{[1,2,3,4,5].map(s=><Star key={s} size={12} color="#F59E0B" fill={s<=r.rating?'#F59E0B':'none'}/>)}</div></Td>
        <Td style={{maxWidth:'200px',overflow:'hidden',textOverflow:'ellipsis',color:'var(--text-muted)'}}>{r.comment}</Td><Td>{r.date}</Td>
        {roles.isManagerOrAbove&&<><Td><Badge status={r.status}/></Td><Td><Btn icon={r.status==='Hidden'?<Eye size={12}/>:<EyeOff size={12}/>} label={r.status==='Hidden'?'Show':'Hide'}/></Td></>}</TR>))}
      </tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={reviews.length}/>
  </>);
};

/* TAB: TICKETS */
const TicketsTab = ({d,roles}) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page,setPage]=useState(1);
  const [search,setSearch]=useState('');

  useEffect(() => {
    const fetchTickets = async () => {
      setLoading(true);
      try {
        const data = await supportService.getTicketsByEntity('driver', d.id);
        setTickets(data);
      } catch (err) {
        console.error('Error fetching driver tickets:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchTickets();
  }, [d.id]);

  const filtered=tickets.filter(t=>!search||t.id.toLowerCase().includes(search.toLowerCase())||t.subject.toLowerCase().includes(search.toLowerCase()));
  const tp=Math.max(1,Math.ceil(filtered.length/PER_PAGE));
  const pg=filtered.slice((page-1)*PER_PAGE,page*PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Accessing Helpdesk Details...</div>;

  return (<>
    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'14px 28px',borderBottom:'1px solid var(--border-light)',flexWrap:'wrap',gap:'12px'}}>
      <span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} tickets found</span>
      <SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search tickets..."/>
    </div>
    <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'1100px'}}><thead><tr><Th>Ticket ID</Th><Th>Type</Th><Th>Subject</Th><Th>Status</Th><Th>Priority</Th><Th>Created</Th>{roles.isFinanceVisible&&<><Th>Trip ID</Th><Th>Amount</Th></>}</tr></thead>
      <tbody>
        {filtered.length === 0 ? (
          <tr><td colSpan="8" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No live support tickets for this driver.</td></tr>
        ) : pg.map(t=>(<TR key={t.id}><Td style={{fontWeight:'600',color:'var(--primary-blue)'}}>{t.id}</Td><Td>{t.type}</Td><Td style={{maxWidth:'200px',overflow:'hidden',textOverflow:'ellipsis'}}>{t.subject}</Td><Td><Badge status={t.status}/></Td><Td><Badge status={t.priority}/></Td><Td>{t.created}</Td>
        {roles.isFinanceVisible&&<><Td>{t.tripId?<Link id={t.tripId}/>:'—'}</Td><Td style={{fontWeight:t.amount?'600':'400'}}>{t.amount||'—'}</Td></>}</TR>))}
      </tbody>
    </table></div>
    <Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/>
  </>);
};

/* TAB: WALLET */
const WalletTab = ({d,roles}) => {
  if (!roles.isFinanceVisible && !roles.isSuperAdmin) return <div style={{padding:'60px',textAlign:'center'}}><CreditCard size={24} color="var(--text-lighter)" style={{marginBottom:'12px'}}/><div style={{fontSize:'14px',color:'var(--text-lighter)'}}>You do not have permission to view wallet.</div></div>;
  const [page,setPage]=useState(1);
  const [search,setSearch]=useState('');
  const [txns, setTxns] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTxns = async () => {
      setLoading(true);
      try {
        const data = await transactionService.getTransactionsByEntity('driver', d.id);
        setTxns(data);
      } catch (err) {
        console.error('Error fetching driver wallet:', err);
      } finally {
        setLoading(false);
      }
    };
    if (d.id) fetchTxns();
  }, [d.id]);

  const filtered = txns.filter(t => !search || t.id.toLowerCase().includes(search.toLowerCase()));
  const tp = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const pg = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  if (loading) return <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '60px', color: 'var(--text-muted)', gap: '10px' }}><Loader2 className="animate-spin" size={20} /> Fetching Wallet History...</div>;

  return (<><div style={{display:'flex',gap:'12px',padding:'20px 28px',flexWrap:'wrap'}}>
    <StatCard icon="💰" label="Wallet Balance" value="₹42,300"/><StatCard icon="📥" label="Total Credited" value="₹3,85,000" accent="#16A34A"/><StatCard icon="📤" label="Total Withdrawn" value="₹3,42,700" accent="#D97706"/><StatCard icon="⏳" label="Pending Withdrawal" value="₹8,500" accent="#EA580C"/>
  </div>
  <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',padding:'12px 28px',borderBottom:'1px solid var(--border-light)',borderTop:'1px solid var(--border-light)',flexWrap:'wrap',gap:'12px'}}><span style={{fontSize:'13px',color:'var(--text-muted)'}}>{filtered.length} transactions</span><SearchInput value={search} onChange={q=>{setSearch(q);setPage(1);}} placeholder="Search transactions..."/></div>
  <div style={{overflowX:'auto', WebkitOverflowScrolling: 'touch'}}><table style={{width:'100%',borderCollapse:'collapse',minWidth:'900px'}}><thead><tr><Th>Txn ID</Th><Th>Type</Th><Th>Amount</Th><Th>Trip ID</Th><Th>Date</Th><Th>Status</Th><Th>Bank Ref</Th></tr></thead>
    <tbody>
      {filtered.length === 0 ? (
        <tr><td colSpan="7" style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>No wallet transactions found.</td></tr>
      ) : pg.map(t=>(<TR key={t.id}><Td style={{fontWeight:'600'}}>{t.id}</Td><Td><Badge status={t.type}/></Td><Td style={{fontWeight:'700'}}>{t.amount}</Td><Td>{t.tripId?<Link id={t.tripId}/>:'—'}</Td><Td>{t.date}</Td><Td><Badge status={t.status}/></Td><Td style={{fontSize:'11px',color:'var(--text-lighter)'}}>{t.bankRef||'—'}</Td></TR>))}
    </tbody>
  </table></div><Pagination currentPage={page} totalPages={tp} onPageChange={setPage} totalItems={filtered.length}/></>);
};

