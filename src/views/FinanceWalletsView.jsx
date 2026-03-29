import React, { useState } from 'react';
import { 
  Wallet, Building2, Truck, Users, Search, Download, 
  ArrowUpRight, ArrowDownRight, Activity, CreditCard
} from 'lucide-react';

const MOCK_WALLETS = {
  companies: [
    { id: 'C-1001', name: 'ABC Logistics PVT LTD', balance: '₹14,50,000', inTransit: '₹2,50,000', status: 'Active', lastTxn: '2h ago' },
    { id: 'C-1002', name: 'FastFreight Corp', balance: '₹8,20,000', inTransit: '₹0', status: 'Active', lastTxn: '1d ago' },
  ],
  transporters: [
    { id: 'T-2041', name: 'Singh Transport', balance: '₹48,500', inTransit: '₹12,400', status: 'Active', lastTxn: '4h ago' },
  ],
  drivers: [
    { id: 'D-8001', name: 'Mohammed Ali', balance: '₹2,400', inTransit: '₹0', status: 'Active', lastTxn: '5d ago' },
    { id: 'D-8002', name: 'Surya K.', balance: '₹400', inTransit: '₹1,000', status: 'Suspended', lastTxn: '12d ago' },
  ]
};

const FinanceWalletsView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('companies');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'companies', label: 'Company Wallets', icon: <Building2 size={16} /> },
    { id: 'transporters', label: 'Transporter Wallets', icon: <Truck size={16} /> },
    { id: 'drivers', label: 'Driver Wallets', icon: <Users size={16} /> }
  ];

  const renderTable = () => {
    const data = MOCK_WALLETS[activeTab] || [];
    const filteredData = data.filter(w => 
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      w.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div style={{ flex: 1, overflowY: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Entity Details</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Available Balance</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>In Transit (Escrow)</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Last Activity</th>
              <th style={{ padding: '16px 24px', width: '40px' }}></th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((wallet, idx) => (
              <tr key={idx} style={{ 
                borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{wallet.name}</span>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{wallet.id}</span>
                  </div>
                </td>
                <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>
                  {wallet.balance}
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: wallet.inTransit !== '₹0' ? '#f59e0b' : 'var(--text-muted)' }}>
                    <Activity size={12} /> {wallet.inTransit}
                  </span>
                </td>
                <td style={{ padding: '16px 24px' }}>
                  <div style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: wallet.status === 'Active' ? 'rgba(52, 211, 153, 0.15)' : 'rgba(239, 68, 68, 0.15)', color: wallet.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: '600' }}>
                    {wallet.status}
                  </div>
                </td>
                <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)' }}>{wallet.lastTxn}</td>
                <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                  <button style={{ backgroundColor: 'transparent', border: '1px solid var(--border-medium)', padding: '6px 12px', borderRadius: '6px', color: 'var(--text-main)', fontSize: '12px', fontWeight: '500', cursor: 'pointer' }}>
                    View Ledger
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
            <Wallet size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
            <p style={{ fontSize: '14px', fontWeight: '500' }}>No wallets found matching your search.</p>
          </div>
        )}
      </div>
    );
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      
      {/* Escrow Overview Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--island-gap)', flexShrink: 0 }}>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Escrow Balance</span>
            <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
              <Wallet size={18} color="var(--primary-blue)" />
            </div>
          </div>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' }}>₹23,18,500</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--semantic-success-text)' }}>
            <ArrowUpRight size={14} /> +4.2% from last week
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Currently In Transit</span>
            <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
              <Truck size={18} color="#f59e0b" />
            </div>
          </div>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' }}>₹2,62,400</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
            Locked against active trips
          </div>
        </div>

        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pending Payouts</span>
            <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
              <CreditCard size={18} color="var(--secondary-purple)" />
            </div>
          </div>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)' }}>₹85,000</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--semantic-error-text)' }}>
            3 transfers failed processing
          </div>
        </div>
      </div>

      {/* Main Wallets Directory */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        
        {/* Toolbar */}
        <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
                  backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '600' : '500'
                }}
                onMouseOver={(e) => { if (activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)'; } }}
                onMouseOut={(e) => { if (activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; } }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 16px', width: '280px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" placeholder="Search entity ID or name..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }}
              />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <Download size={16} /> Export View
            </button>
          </div>
        </div>

        {renderTable()}

      </div>
    </div>
  );
};

export default FinanceWalletsView;
