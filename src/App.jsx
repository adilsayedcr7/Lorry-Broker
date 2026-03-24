import React, { useState } from 'react';
import Layout from './components/Layout';
import TicketLayout from './components/TicketLayout';
import KYCView from './views/KYCView';
import SupportTicketView from './views/SupportTicketView';
import FundReleaseTicketView from './views/FundReleaseTicketView';
import RefundTicketView from './views/RefundTicketView';
import TicketListingPage from './views/TicketListingPage';
import CompanyListingPage from './views/CompanyListingPage';
import TransporterListingPage from './views/TransporterListingPage';
import DriverListingPage from './views/DriverListingPage';
import NotificationListingPage from './views/NotificationListingPage';
import EntityDetailView from './views/EntityDetailView';
import SettingsView from './views/SettingsView';
import LoginView from './views/LoginView';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  // activePage: 'tickets' | 'ticketDetail' | 'companies' | 'transporters' | 'drivers' | 'entityDetail'
  const [activePage, setActivePage] = useState('tickets');
  const [activeTicketType, setActiveTicketType] = useState('kyc');
  const [allDocsVerified, setAllDocsVerified] = useState(false);
  const [hasAnyRejected, setHasAnyRejected] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedEntity, setSelectedEntity] = useState(null); // Used for companies, transporters, drivers

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    setSelectedTicket(null);
    setSelectedEntity(null);
  };

  const handleLogin = (keepLogged) => {
    setIsAuthenticated(true);
    if (keepLogged) {
      localStorage.setItem('isAuthenticated', 'true');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('isAuthenticated');
  };

  const handleOpenTicket = (ticket) => {
    // ... logic unchanged ...
    const prefix = ticket.id.substring(0, 3);
    const typeMap = {
      'CON': 'kyc', 'TON': 'kyc', 'DON': 'kyc',
      'DIS': 'support', 'REF': 'refund',
      'INC': 'support', 'REL': 'fundRelease'
    };
    setActiveTicketType(typeMap[prefix] || 'kyc');
    setSelectedTicket(ticket);
    setAllDocsVerified(false);
    setHasAnyRejected(false);
    setActivePage('ticketDetail');
  };

  const handleOpenEntity = (entity) => {
    setSelectedEntity(entity);
    setActivePage('entityDetail');
  };

  const handleBackToListing = () => {
    setActivePage('tickets');
    setSelectedTicket(null);
  };
  
  const handleBackToEntityList = () => {
    if (selectedEntity?.type === 'Heavy Vehicle Driver') setActivePage('drivers');
    else if (selectedEntity?.type === 'Logistics Partner') setActivePage('transporters');
    else setActivePage('companies');
    
    setSelectedEntity(null);
  };

  const getTicketData = () => {
    if (selectedTicket) {
      return {
        id: selectedTicket.id,
        typeLabel: selectedTicket.typeKey || selectedTicket.type,
        status: allDocsVerified ? 'Verified' : 'Pending Review',
        raisedBy: selectedTicket.callerName,
        submittedOn: 'Feb 20, 2026'
      };
    }
    return { id: 'CON0000000', typeLabel: 'KYC Offline Onboarding', status: 'Pending Review', raisedBy: 'John Doe', submittedOn: 'Feb 20, 2026' };
  };

  const handleDocsViewed = (allViewed) => {
    setAllDocsVerified(allViewed);
  };

  const renderActiveView = () => {
    switch (activeTicketType) {
      case 'kyc': return <KYCView onVerificationChange={(allDone, anyRejected) => { setAllDocsVerified(allDone); setHasAnyRejected(anyRejected); }} />;
      case 'support': return <SupportTicketView onDocsViewed={handleDocsViewed} />;
      case 'fundRelease': return <FundReleaseTicketView onDocsViewed={handleDocsViewed} />;
      case 'refund': return <RefundTicketView onDocsViewed={handleDocsViewed} />;
      default: return null;
    }
  };

  // Determine sidebar active page (map detail views back to list views for sidebar highlight)
  const sidebarPage = activePage === 'ticketDetail' ? 'tickets' : (
    activePage === 'entityDetail' ? (
      selectedEntity?.type === 'Heavy Vehicle Driver' ? 'drivers' : 
      (selectedEntity?.type === 'Logistics Partner' ? 'transporters' : 'companies')
    ) : activePage
  );

  const renderPage = () => {
    switch (activePage) {
      case 'tickets':
        return <TicketListingPage onOpenTicket={handleOpenTicket} />;
      case 'ticketDetail':
        return (
          <TicketLayout ticketData={getTicketData()} allVerified={allDocsVerified} hasAnyRejected={hasAnyRejected} isKYC={activeTicketType === 'kyc'} onBack={handleBackToListing}>
            {renderActiveView()}
          </TicketLayout>
        );
      case 'companies':
        return <CompanyListingPage onOpenCompany={handleOpenEntity} />;
      case 'transporters':
        return <TransporterListingPage onOpenTransporter={handleOpenEntity} />;
      case 'drivers':
        return <DriverListingPage onOpenDriver={handleOpenEntity} />;
      case 'notifications':
        return <NotificationListingPage />;
      case 'entityDetail':
        return <EntityDetailView entityData={selectedEntity} onBack={handleBackToEntityList} />;
      case 'settings':
        return <SettingsView />;
      default:
        // Placeholder for unimplemented pages
        return (
          <div style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
            boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)'
          }}>
            <div style={{ textAlign: 'center' }}>
              <p style={{ fontSize: 'var(--heading-lg)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px' }}>
                {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
              </p>
              <p style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>
                This module is under development
              </p>
            </div>
          </div>
        );
    }
  };

  if (!isAuthenticated) {
    return <LoginView onLogin={handleLogin} />;
  }

  return (
    <Layout activePage={sidebarPage} onNavigate={handleNavigate} onLogout={handleLogout}>
      {renderPage()}
    </Layout>
  );
}

export default App;
