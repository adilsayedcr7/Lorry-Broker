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
import UserLoginView from './views/UserLoginView';
import UserTicketListingPage from './views/UserTicketListingPage';
import RaiseTicketForm from './views/RaiseTicketForm';
import UserTicketDetailView from './views/UserTicketDetailView';
import SuperAdminDashboard from './views/SuperAdminDashboard';
import TripsManagementView from './views/TripsManagementView';
import LiveTrackingView from './views/LiveTrackingView';
import LoadMonitoringView from './views/LoadMonitoringView';
import ExceptionsControlsView from './views/ExceptionsControlsView';
import KYCVerificationView from './views/KYCVerificationView';
import DocumentControlView from './views/DocumentControlView';
import BankVerificationView from './views/BankVerificationView';
import RatingsManagementView from './views/RatingsManagementView';
import ModerationView from './views/ModerationView';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('userRole') || 'admin';
  });
  const [loginScreen, setLoginScreen] = useState('admin'); // 'admin' | 'user'

  // activePage for admin
  const [activePage, setActivePage] = useState(() => {
    const role = localStorage.getItem('userRole') || 'admin';
    return role === 'admin' ? 'dashboard' : 'userTickets';
  });
  const [activeTicketType, setActiveTicketType] = useState('kyc');
  const [allDocsVerified, setAllDocsVerified] = useState(false);
  const [hasAnyRejected, setHasAnyRejected] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedEntity, setSelectedEntity] = useState(null);

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    setSelectedTicket(null);
    setSelectedEntity(null);
  };

  const handleLogin = (keepLogged, role = 'admin') => {
    setIsAuthenticated(true);
    setUserRole(role);
    setActivePage(role === 'admin' ? 'dashboard' : 'userTickets');
    if (keepLogged) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', role);
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole('admin');
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
  };

  // --- ADMIN handlers ---
  const handleOpenTicket = (ticket) => {
    const prefix = ticket.id.substring(0, 3);
    const typeMap = {
      'CON': 'kyc', 'TON': 'kyc', 'DON': 'kyc',
      'DIS': 'support', 'REF': 'refund',
      'INC': 'support', 'REL': 'fundRelease',
      'KYC': 'kyc'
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
    // Determine where to go back based on the prefix of the selectedTicket
    if (selectedTicket && selectedTicket.id.startsWith('KYC')) {
      setActivePage('kycVerification');
    } else {
      setActivePage('tickets');
    }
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
        typeLabel: selectedTicket.typeKey || selectedTicket.type || (selectedTicket.id.startsWith('KYC') ? 'KYC Verification' : 'General'),
        status: allDocsVerified ? 'Verified' : 'Pending Review',
        raisedBy: selectedTicket.callerName || selectedTicket.name || 'System',
        submittedOn: selectedTicket.dateApplied || 'Feb 20, 2026'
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

  // --- USER handlers ---
  const handleOpenUserTicket = (ticket) => {
    setSelectedTicket(ticket);
    setActivePage('userTicketDetail');
  };

  const handleBackToUserListing = () => {
    setActivePage('userTickets');
    setSelectedTicket(null);
  };

  // Determine sidebar active page
  const sidebarPage = activePage === 'ticketDetail' ? (selectedTicket && selectedTicket.id.startsWith('KYC') ? 'kycVerification' : 'tickets') : (
    activePage === 'entityDetail' ? (
      selectedEntity?.type === 'Heavy Vehicle Driver' ? 'drivers' : 
      (selectedEntity?.type === 'Logistics Partner' ? 'transporters' : 'companies')
    ) : activePage === 'userTicketDetail' ? 'userTickets' : activePage
  );

  // --- ADMIN pages ---
  const renderAdminPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <SuperAdminDashboard />;
      case 'trips':
        return <TripsManagementView />;
      case 'liveTracking':
        return <LiveTrackingView />;
      case 'loadMonitoring':
        return <LoadMonitoringView />;
      case 'exceptions':
        return <ExceptionsControlsView />;
      case 'kycVerification':
        return <KYCVerificationView onReviewKYC={handleOpenTicket} />;
      case 'documentControl':
        return <DocumentControlView />;
      case 'bankVerification':
        return <BankVerificationView />;
      case 'ratingsManagement':
        return <RatingsManagementView />;
      case 'moderation':
        return <ModerationView />;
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
        return <SettingsView userRole={userRole} />;
      default:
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

  // --- USER pages ---
  const renderUserPage = () => {
    switch (activePage) {
      case 'userTickets':
        return <UserTicketListingPage userRole={userRole} onOpenTicket={handleOpenUserTicket} onRaiseTicket={() => setActivePage('raiseTicket')} />;
      case 'userTicketDetail':
        return <UserTicketDetailView ticket={selectedTicket} onBack={handleBackToUserListing} />;
      case 'raiseTicket':
        return <RaiseTicketForm userRole={userRole} onBack={() => setActivePage('userTickets')} onSubmit={() => setActivePage('userTickets')} />;
      case 'settings':
        return <SettingsView userRole={userRole} />;
      default:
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
    if (loginScreen === 'user') {
      return <UserLoginView onLogin={handleLogin} onSwitchToAdmin={() => setLoginScreen('admin')} />;
    }
    return <LoginView onLogin={handleLogin} onSwitchToUser={() => setLoginScreen('user')} />;
  }

  const isAdminRole = userRole === 'admin';

  return (
    <Layout activePage={sidebarPage} onNavigate={handleNavigate} onLogout={handleLogout} userRole={userRole}>
      {isAdminRole ? renderAdminPage() : renderUserPage()}
    </Layout>
  );
}

export default App;
