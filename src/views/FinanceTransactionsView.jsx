import React, { useState } from 'react';
import { 
  BarChart4, SlidersHorizontal, Map, Flame, CalendarRange, 
  Fuel, Search, Download, Filter, CheckCircle2, Clock, 
  AlertTriangle, XCircle, ShieldAlert, DollarSign, RefreshCw
} from 'lucide-react';

const MOCK_TRANSACTIONS = [
  { id: 'TXN-9092', ref: 'TRP-99021', type: 'Final Settlement', amount: '₹48,500', party: 'ABC Logistics', date: 'Mar 24', status: 'Cleared' },
  { id: 'TXN-9093', ref: 'TRP-99022', type: 'Pending Settlement', amount: '₹12,400', party: 'Singh Transport', date: 'Mar 24', status: 'Pending' },
  { id: 'TXN-9094', ref: 'TRP-99023', type: 'On-Hold (Manual Review)', amount: '₹22,100', party: 'FastFreight Corp', date: 'Mar 23', status: 'On-Hold' },
  { id: 'TXN-9095', ref: 'TRP-99020', type: 'Failed Transfer', amount: '₹15,000', party: 'SK Transport', date: 'Mar 22', status: 'Failed' },
  { id: 'TXN-9096', ref: 'INS-404', type: 'Insurance Claim', amount: '₹50,000', party: 'Reliance General', date: 'Mar 21', status: 'Cleared' },
  { id: 'TXN-9097', ref: 'FEE-101', type: 'Our Income (Platform Fee)', amount: '₹4,850', party: 'Internal Revenue', date: 'Mar 24', status: 'Cleared' },
];

const STATUS_ICONS = {
  'Cleared': <CheckCircle2 size={14} color="var(--semantic-success-text)" />,
  'Pending': <Clock size={14} color="#f59e0b" />,
  'On-Hold': <AlertTriangle size={14} color="var(--secondary-purple)" />,
  'Failed': <XCircle size={14} color="var(--semantic-error-text)" />
};

const FinanceTransactionsView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('All Transactions');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Pricing Engine Sliders (Mock State)
  const [pricingState, setPricingState] = useState({
    region: 'North-South Corridor',
    demandMultiplier: 1.2,
    seasonalMultiplier: 1.0,
    fuelIndex: 2.5 // +2.5%
  });

  const categories = ['All Transactions', 'Final Settlements', 'Pending Settlements', 'On-Hold Settlements', 'Failed / Reversed Txns', 'Insurance Transactions', 'Our Income'];

  const filteredTxns = MOCK_TRANSACTIONS.filter(txn => {
    let matchCat = activeTab === 'All Transactions';
    if (!matchCat) {
      if (activeTab === 'On-Hold Settlements') matchCat = txn.type.includes('On-Hold');
      else if (activeTab === 'Failed / Reversed Txns') matchCat = txn.status === 'Failed';
      else if (activeTab === 'Insurance Transactions') matchCat = txn.type === 'Insurance Claim';
      else if (activeTab === 'Our Income') matchCat = txn.type.includes('Our Income');
      else matchCat = txn.type === activeTab;
    }
    const matchSearch = Object.values(txn).some(val => String(val).toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  // Dynamic Pricing Engine UI
  const renderPricingEngine = () => (
    <div style={{
      backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
      padding: '20px 24px', display: 'flex', flexDirection: 'column', gap: '20px', flexShrink: 0
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h2 style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <SlidersHorizontal size={18} color="var(--primary-blue)" /> Dynamic Trip Pricing Engine
          </h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Adjust base trip costs globally based on real-time factors and heatmap logic.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
          backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
          fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
        }}>
          Apply Algorithm
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 1fr 1fr 1fr', gap: '20px' }}>
        {/* Region */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Map size={14} /> Region-Based Logic
          </label>
          <select style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', padding: '10px 14px', borderRadius: '8px', fontSize: '13px', outline: 'none', cursor: 'pointer' }}
            value={pricingState.region} onChange={e => setPricingState({...pricingState, region: e.target.value})}
          >
            <option>North-South Corridor</option>
            <option>East-West Corridor</option>
            <option>Golden Quadrilateral</option>
            <option>Hilly Terrain Routes</option>
          </select>
        </div>

        {/* Demand */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Flame size={14} color="#f59e0b" /> Demand Multiplier (x{pricingState.demandMultiplier})
          </label>
          <input 
            type="range" min="0.8" max="3.0" step="0.1" value={pricingState.demandMultiplier}
            onChange={e => setPricingState({...pricingState, demandMultiplier: parseFloat(e.target.value)})}
            style={{ width: '100%', accentColor: '#f59e0b', cursor: 'pointer', marginTop: '4px' }}
          />
        </div>

        {/* Season */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <CalendarRange size={14} color="var(--secondary-purple)" /> Seasonal Multiplier (x{pricingState.seasonalMultiplier.toFixed(1)})
          </label>
          <input 
            type="range" min="1.0" max="2.0" step="0.1" value={pricingState.seasonalMultiplier}
            onChange={e => setPricingState({...pricingState, seasonalMultiplier: parseFloat(e.target.value)})}
            style={{ width: '100%', accentColor: 'var(--secondary-purple)', cursor: 'pointer', marginTop: '4px' }}
          />
        </div>

        {/* Fuel Index */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Fuel size={14} color="var(--primary-blue)" /> Fuel Index Override (%)
          </label>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <input 
              type="range" min="-10" max="20" step="0.5" value={pricingState.fuelIndex}
              onChange={e => setPricingState({...pricingState, fuelIndex: parseFloat(e.target.value)})}
              style={{ flex: 1, accentColor: 'var(--primary-blue)', cursor: 'pointer' }}
            />
            <span style={{ fontSize: '14px', fontWeight: '600', color: pricingState.fuelIndex > 0 ? 'var(--semantic-success-text)' : 'var(--text-main)', width: '40px', textAlign: 'right' }}>
              {pricingState.fuelIndex > 0 ? '+' : ''}{pricingState.fuelIndex}%
            </span>
          </div>
        </div>

      </div>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {renderPricingEngine()}

      {/* Main Ledger Area */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        {/* Toolbar */}
        <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                style={{
                  padding: '6px 14px', borderRadius: '20px', fontSize: '12px', fontWeight: activeTab === cat ? '600' : '500',
                  border: `1px solid ${activeTab === cat ? 'var(--primary-blue)' : 'var(--border-medium)'}`,
                  backgroundColor: activeTab === cat ? 'var(--primary-light)' : 'var(--bg-color)',
                  color: activeTab === cat ? 'var(--primary-blue)' : 'var(--text-muted)',
                  cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '6px 14px', width: '220px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" placeholder="Search Txn ID or Party..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }}
              />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '500', cursor: 'pointer' }}>
              <Filter size={16} /> Filters
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '500', cursor: 'pointer' }}>
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {/* Table */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
              <tr>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Transaction ID</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Type & Reference</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Counterparty</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Amount</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredTxns.map((txn, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', cursor: 'pointer' }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{txn.id}</td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)' }}>{txn.date}</td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{txn.type}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Ref: {txn.ref}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)' }}>{txn.party}</td>
                  <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '600', color: txn.type.includes('Our Income') ? 'var(--semantic-success-text)' : 'var(--text-main)' }}>
                    {txn.type.includes('Our Income') ? `+${txn.amount}` : txn.amount}
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>
                      {STATUS_ICONS[txn.status]} {txn.status}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTxns.length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <p style={{ fontSize: '14px', fontWeight: '500' }}>No transactions found for this view.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FinanceTransactionsView;
