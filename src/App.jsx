import React, { useState, Suspense } from 'react';
import Layout from './components/Layout';
import TicketLayout from './components/TicketLayout';

// Lazy-load all views for code-splitting
const KYCView = React.lazy(() => import('./views/KYCView'));
const SupportTicketView = React.lazy(() => import('./views/SupportTicketView'));
const FundReleaseTicketView = React.lazy(() => import('./views/FundReleaseTicketView'));
const RefundTicketView = React.lazy(() => import('./views/RefundTicketView'));
const TicketListingPage = React.lazy(() => import('./views/TicketListingPage'));
const CompanyListingPage = React.lazy(() => import('./views/CompanyListingPage'));
const TransporterListingPage = React.lazy(() => import('./views/TransporterListingPage'));
const DriverListingPage = React.lazy(() => import('./views/DriverListingPage'));
const NotificationListingPage = React.lazy(() => import('./views/NotificationListingPage'));
const EntityDetailView = React.lazy(() => import('./views/EntityDetailView'));
const TransporterDetailView = React.lazy(() => import('./views/TransporterDetailView'));
const DriverDetailView = React.lazy(() => import('./views/DriverDetailView'));
const SettingsView = React.lazy(() => import('./views/SettingsView'));
const LoginView = React.lazy(() => import('./views/LoginView'));
const UserLoginView = React.lazy(() => import('./views/UserLoginView'));
const UserTicketListingPage = React.lazy(() => import('./views/UserTicketListingPage'));
const RaiseTicketForm = React.lazy(() => import('./views/RaiseTicketForm'));
const UserTicketDetailView = React.lazy(() => import('./views/UserTicketDetailView'));
const SuperAdminDashboard = React.lazy(() => import('./views/SuperAdminDashboard'));
const UserDashboard = React.lazy(() => import('./views/UserDashboard'));
const TripsManagementView = React.lazy(() => import('./views/TripsManagementView'));
const TripDetailView = React.lazy(() => import('./views/TripDetailView'));
const LiveTrackingView = React.lazy(() => import('./views/LiveTrackingView'));
const LoadMonitoringView = React.lazy(() => import('./views/LoadMonitoringView'));
const ExceptionsControlsView = React.lazy(() => import('./views/ExceptionsControlsView'));
const KYCVerificationView = React.lazy(() => import('./views/KYCVerificationView'));
const DocumentControlView = React.lazy(() => import('./views/DocumentControlView'));
const BankVerificationView = React.lazy(() => import('./views/BankVerificationView'));
const RatingsManagementView = React.lazy(() => import('./views/RatingsManagementView'));
const ModerationView = React.lazy(() => import('./views/ModerationView'));
const InvoicesView = React.lazy(() => import('./views/InvoicesView'));
const RiskMonitoringView = React.lazy(() => import('./views/RiskMonitoringView'));
const AnalyticsDashboardView = React.lazy(() => import('./views/AnalyticsDashboardView'));
const ReportsView = React.lazy(() => import('./views/ReportsView'));
const ExportsView = React.lazy(() => import('./views/ExportsView'));
const AdminUsersRolesView = React.lazy(() => import('./views/AdminUsersRolesView'));
const AdminAuditLogsView = React.lazy(() => import('./views/AdminAuditLogsView'));
const AdminPoliciesView = React.lazy(() => import('./views/AdminPoliciesView'));
const FinanceWalletsView = React.lazy(() => import('./views/FinanceWalletsView'));
const FinanceTransactionsView = React.lazy(() => import('./views/FinanceTransactionsView'));
const FinanceRefundsView = React.lazy(() => import('./views/FinanceRefundsView'));
const FinancePayoutsView = React.lazy(() => import('./views/FinancePayoutsView'));
const SystemIntegrationsView = React.lazy(() => import('./views/SystemIntegrationsView'));
const SystemNotificationsView = React.lazy(() => import('./views/SystemNotificationsView'));
const SystemDataManagementView = React.lazy(() => import('./views/SystemDataManagementView'));
const TemplateListingPage = React.lazy(() => import('./views/TemplateListingPage'));
const DashboardListingPage = React.lazy(() => import('./views/DashboardListingPage'));

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('isAuthenticated') === 'true';
  });
  const [userRole, setUserRole] = useState(() => {
    return localStorage.getItem('userRole') || 'admin';
  });
  const [loginScreen, setLoginScreen] = useState('admin'); // 'admin' | 'user'

  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  React.useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  const [activePage, setActivePage] = useState(() => {
    const role = localStorage.getItem('userRole') || 'superadmin';
    const isInternalAdmin = ['superadmin', 'admin', 'manager', 'finance', 'helpdesk'].includes(role);
    return 'dashboard';
  });
  const [activeTicketType, setActiveTicketType] = useState('kyc');
  const [allDocsVerified, setAllDocsVerified] = useState(false);
  const [hasAnyRejected, setHasAnyRejected] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [statDrillDownContext, setStatDrillDownContext] = useState(null);
  const [dashboardDrillDownContext, setDashboardDrillDownContext] = useState(null);

  const handleNavigate = (pageId) => {
    setActivePage(pageId);
    setSelectedTicket(null);
    setSelectedEntity(null);
    setSelectedTrip(null);
  };

  const handleLogin = (keepLogged, role = 'admin') => {
    setIsAuthenticated(true);
    setUserRole(role);
    setActivePage('dashboard');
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
    } else if (statDrillDownContext) {
      setActivePage('statDrillDown');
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

  const handleOpenTrip = (trip) => {
    setSelectedTrip(trip);
    setActivePage('tripDetail');
  };
  const handleBackToTrips = () => {
    setActivePage('trips');
    setSelectedTrip(null);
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

  const handleStatDrillDown = (statLabel) => {
    setStatDrillDownContext(statLabel);
    setActivePage('statDrillDown');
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
        return <SuperAdminDashboard userRole={userRole} onNavigate={(path, ctx) => { setDashboardDrillDownContext(ctx); setActivePage(path); }} />;
      case 'trips':
        return <TripsManagementView onOpenTrip={handleOpenTrip} />;
      case 'tripDetail':
        return <TripDetailView tripData={selectedTrip} onBack={handleBackToTrips} userRole={userRole} />;
      case 'liveTracking':
        return <LiveTrackingView onOpenTrip={handleOpenTrip} />;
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
        return <TicketListingPage onOpenTicket={handleOpenTicket} onStatDrillDown={handleStatDrillDown} />;
      case 'ticketDetail':
        return (
          <TicketLayout ticketData={getTicketData()} allVerified={allDocsVerified} hasAnyRejected={hasAnyRejected} isKYC={activeTicketType === 'kyc'} onBack={handleBackToListing}>
            {renderActiveView()}
          </TicketLayout>
        );
      case 'companies':
        return <CompanyListingPage onOpenCompany={handleOpenEntity} userRole={userRole} />;
      case 'transporters':
        return <TransporterListingPage onOpenTransporter={handleOpenEntity} />;
      case 'drivers':
        return <DriverListingPage onOpenDriver={handleOpenEntity} />;
      case 'notifications':
        return <NotificationListingPage />;
      case 'entityDetail':
        if (selectedEntity?.type === 'Logistics Partner') {
          return <TransporterDetailView entityData={selectedEntity} onBack={handleBackToEntityList} userRole={userRole} />;
        }
        if (selectedEntity?.type === 'Heavy Vehicle Driver') {
          return <DriverDetailView entityData={selectedEntity} onBack={handleBackToEntityList} userRole={userRole} />;
        }
        return <EntityDetailView entityData={selectedEntity} onBack={handleBackToEntityList} userRole={userRole} />;
      case 'settings':
        return <SettingsView userRole={userRole} />;
      case 'invoices':
        return <InvoicesView />;
      case 'riskMonitoring':
        return <RiskMonitoringView />;
      case 'analyticsDashboard':
        return <AnalyticsDashboardView userRole={userRole} />;
      case 'reportsList':
        return <ReportsView userRole={userRole} />;
      case 'dataExports':
        return <ExportsView userRole={userRole} />;
      case 'adminUsersRoles':
        return <AdminUsersRolesView userRole={userRole} />;
      case 'adminAuditLogs':
        return <AdminAuditLogsView userRole={userRole} />;
      case 'adminPolicies':
        return <AdminPoliciesView userRole={userRole} />;
      case 'financeWallets':
        return <FinanceWalletsView userRole={userRole} />;
      case 'financeTransactions':
        return <FinanceTransactionsView userRole={userRole} />;
      case 'financeRefunds':
        return <FinanceRefundsView userRole={userRole} />;
      case 'financePayouts':
        return <FinancePayoutsView userRole={userRole} />;
      case 'systemIntegrations':
        return <SystemIntegrationsView userRole={userRole} />;
      case 'systemNotifications':
        return <SystemNotificationsView userRole={userRole} />;
      case 'systemData':
        return <SystemDataManagementView userRole={userRole} />;
      case 'statDrillDown':
        return <TemplateListingPage subsetLabel={statDrillDownContext} onBack={() => setActivePage('tickets')} onOpenTicket={handleOpenTicket} />;
      case 'dashboardDrillDown':
        return <DashboardListingPage subsetLabel={dashboardDrillDownContext} onBack={() => { setDashboardDrillDownContext(null); setActivePage('dashboard'); }} />;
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
      case 'dashboard':
        return <UserDashboard userRole={userRole} />;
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
    return (
      <Suspense fallback={<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: 'var(--bg-color)' }}><div style={{ width: '32px', height: '32px', border: '3px solid var(--border-medium)', borderTopColor: 'var(--primary-blue)', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} /></div>}>
        {loginScreen === 'user'
          ? <UserLoginView onLogin={handleLogin} onSwitchToAdmin={() => setLoginScreen('admin')} />
          : <LoginView onLogin={handleLogin} onSwitchToUser={() => setLoginScreen('user')} />
        }
      </Suspense>
    );
  }

  const isAdminRole = ['superadmin', 'admin', 'manager', 'finance', 'helpdesk'].includes(userRole);

  return (
    <Layout activePage={sidebarPage} onNavigate={handleNavigate} onLogout={handleLogout} userRole={userRole} isDarkMode={isDarkMode} toggleTheme={toggleTheme}>
      <Suspense fallback={<div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flex: 1, minHeight: '200px' }}><div style={{ width: '28px', height: '28px', border: '3px solid var(--border-medium)', borderTopColor: 'var(--primary-blue)', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} /></div>}>
        {isAdminRole ? renderAdminPage() : renderUserPage()}
      </Suspense>
    </Layout>
  );
}

export default App;
