import React, { useState, Suspense, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import TicketLayout from './components/TicketLayout';
import ConfirmationModal from './components/ConfirmationModal';
import ErrorBoundary from './components/ErrorBoundary';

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
const UserSignupView = React.lazy(() => import('./views/UserSignupView'));
const UserTicketListingPage = React.lazy(() => import('./views/UserTicketListingPage'));
const RaiseTicketForm = React.lazy(() => import('./views/RaiseTicketForm'));
const UserKycFlowView = React.lazy(() => import('./views/UserKycFlowView'));
const UserAddVehicleView = React.lazy(() => import('./views/UserAddVehicleView'));
const UserTicketDetailView = React.lazy(() => import('./views/UserTicketDetailView'));
const SuperAdminDashboard = React.lazy(() => import('./views/SuperAdminDashboard'));
const UserDashboard = React.lazy(() => import('./views/UserDashboard'));
const TripsManagementView = React.lazy(() => import('./views/TripsManagementView'));
const TripDetailView = React.lazy(() => import('./views/TripDetailView'));
const LiveTrackingView = React.lazy(() => import('./views/LiveTrackingView'));
const LoadMonitoringView = React.lazy(() => import('./views/LoadMonitoringView'));
const ExceptionsControlsView = React.lazy(() => import('./views/ExceptionsControlsView'));
const KYCVerificationView = React.lazy(() => import('./views/KYCVerificationView'));
const KYCVerificationDetailView = React.lazy(() => import('./views/KYCVerificationDetailView'));
const DocumentControlView = React.lazy(() => import('./views/DocumentControlView'));
const DocumentControlDetailView = React.lazy(() => import('./views/DocumentControlDetailView'));
const BankVerificationView = React.lazy(() => import('./views/BankVerificationView'));
const BankVerificationDetailView = React.lazy(() => import('./views/BankVerificationDetailView'));
const RatingsManagementView = React.lazy(() => import('./views/RatingsManagementView'));
const RatingsDetailView = React.lazy(() => import('./views/RatingsDetailView'));
const EntityRatingProfileView = React.lazy(() => import('./views/EntityRatingProfileView'));
const ModerationView = React.lazy(() => import('./views/ModerationView'));
const ModerationDetailView = React.lazy(() => import('./views/ModerationDetailView'));
const InvoicesView = React.lazy(() => import('./views/InvoicesView'));
const GSTReconciliationView = React.lazy(() => import('./views/GSTReconciliationView'));
const RiskMonitoringView = React.lazy(() => import('./views/RiskMonitoringView'));
const RiskDetailView = React.lazy(() => import('./views/RiskDetailView'));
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
const SystemNotificationsView = React.lazy(() => import('./views/SystemNotificationsView'));
const SystemDataManagementView = React.lazy(() => import('./views/SystemDataManagementView'));
const TemplateListingPage = React.lazy(() => import('./views/TemplateListingPage'));
const DashboardListingPage = React.lazy(() => import('./views/DashboardListingPage'));
const EntityCreationView = React.lazy(() => import('./views/EntityCreationView'));
const TermsOfServicePage = React.lazy(() => import('./views/TermsOfServicePage'));
const PrivacyPolicyPage = React.lazy(() => import('./views/PrivacyPolicyPage'));
const UserUsersView = React.lazy(() => import('./views/UserUsersView'));
const UserLoadManagement = React.lazy(() => import('./views/UserLoadManagement'));
const UserTripsManagement = React.lazy(() => import('./views/UserTripsManagement'));
const UserPayments = React.lazy(() => import('./views/UserPayments'));
const UserAddressBook = React.lazy(() => import('./views/UserAddressBook'));
const UserRatings = React.lazy(() => import('./views/UserRatings'));
const UserNotificationView = React.lazy(() => import('./views/UserNotificationView'));
const UserPostLoadView = React.lazy(() => import('./views/UserPostLoadView'));
const UserFleetManagement = React.lazy(() => import('./views/UserFleetManagement'));
const UserDriverManagement = React.lazy(() => import('./views/UserDriverManagement'));
const UserAddVehiclePage = React.lazy(() => import('./views/UserAddVehiclePage'));
const UserEditVehiclePage = React.lazy(() => import('./views/UserEditVehiclePage'));

// --- HELPERS ---
const ProtectedRoute = ({ isAllowed, redirectPath = '/admin/login', children }) => {
  if (!isAllowed) {
    return <Navigate to={redirectPath} replace />;
  }
  return children;
};

const LoadingFallback = () => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100vh', backgroundColor: 'var(--bg-color)' }}>
    <div style={{ width: '32px', height: '32px', border: '3px solid var(--border-medium)', borderTopColor: 'var(--primary-blue)', borderRadius: '50%', animation: 'spin 0.6s linear infinite' }} />
  </div>
);

function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('isAuthenticated') === 'true');
  const [userRole, setUserRole] = useState(() => localStorage.getItem('userRole') || 'admin');
  const [isKycPending, setIsKycPending] = useState(() => localStorage.getItem('isKycPending') === 'true');
  const [isVehiclePending, setIsVehiclePending] = useState(() => localStorage.getItem('isVehiclePending') === 'true');
  const [isDarkMode, setIsDarkMode] = useState(() => localStorage.getItem('theme') === 'dark');

  const [activeTicketType, setActiveTicketType] = useState('kyc');
  const [allDocsVerified, setAllDocsVerified] = useState(false);
  const [hasAnyRejected, setHasAnyRejected] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [selectedEntity, setSelectedEntity] = useState(null);
  const [selectedTrip, setSelectedTrip] = useState(null);
  const [statDrillDownContext, setStatDrillDownContext] = useState(null);
  const [dashboardDrillDownContext, setDashboardDrillDownContext] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, title: '', message: '', onConfirm: () => {}, type: 'danger' });

  // Theme support
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  // --- Auth handlers ---
  const handleLogin = (keepLogged, role = 'admin') => {
    setIsAuthenticated(true);
    setUserRole(role);
    setIsKycPending(false); // standard logins bypass the KYC overlay
    setIsVehiclePending(false);
    localStorage.removeItem('isKycPending');
    localStorage.removeItem('isVehiclePending');
    const isAdmin = ['superadmin', 'admin', 'manager', 'finance', 'helpdesk'].includes(role);
    if (keepLogged) {
      localStorage.setItem('isAuthenticated', 'true');
      localStorage.setItem('userRole', role);
    }
    navigate(isAdmin ? '/admin/dashboard' : '/user/dashboard');
  };

  const handleSignup = (role) => {
    setIsAuthenticated(true);
    setUserRole(role);
    setIsKycPending(true);
    localStorage.setItem('isAuthenticated', 'true');
    localStorage.setItem('userRole', role);
    localStorage.setItem('isKycPending', 'true');
    
    if (role === 'transporter') {
        setIsVehiclePending(true);
        localStorage.setItem('isVehiclePending', 'true');
    }
    
    navigate('/user/dashboard');
  };

  const handleLogout = () => {
    // Determine portal context from the current URL
    const isUserPortal = window.location.pathname.includes('/user');
    
    setIsAuthenticated(false);
    setUserRole('admin');
    setIsKycPending(false);
    setIsVehiclePending(false);
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    localStorage.removeItem('isKycPending');
    localStorage.removeItem('isVehiclePending');
    
    navigate(isUserPortal ? '/user/login' : '/admin/login');
  };

  // --- ADMIN handlers ---
  const handleOpenTicket = (ticket) => {
    const prefix = ticket.id.substring(0, 3);
    const typeMap = { 'CON': 'kyc', 'TON': 'kyc', 'DON': 'kyc', 'DIS': 'support', 'REF': 'refund', 'INC': 'support', 'REL': 'fundRelease', 'KYC': 'kyc' };
    setActiveTicketType(typeMap[prefix] || 'kyc');
    setSelectedTicket(ticket);
    setAllDocsVerified(false);
    setHasAnyRejected(false);
    navigate('/admin/tickets/detail');
  };

  const handleOpenEntity = (entity) => {
    setSelectedEntity(entity);
    navigate('/admin/entities/detail');
  };

  const handleOpenTrip = (trip) => {
    setSelectedTrip(trip);
    navigate('/admin/trips/detail');
  };

  const handleStatDrillDown = (statLabel) => {
    setStatDrillDownContext(statLabel);
    navigate('/admin/tickets/subset');
  };

  // --- USER handlers ---
  const handleOpenUserTicket = (ticket) => {
    setSelectedTicket(ticket);
    navigate('/user/tickets/detail');
  };

  // Determine active item for sidebar highlight
  const getSidebarActive = () => {
    const path = location.pathname;

    // --- Detail Page Mappings ---
    if (path.includes('/admin/entities/detail')) {
      if (selectedEntity?.type === 'Logistics Partner') return 'transporters';
      if (selectedEntity?.type === 'Heavy Vehicle Driver') return 'drivers';
      return 'companies'; // Default for logistics company/shipper
    }
    if (path.includes('/admin/trips/detail')) return 'trips';
    if (path.includes('/admin/tickets/detail')) return 'tickets';
    if (path.includes('/admin/kyc-verification/detail')) return 'kyc-verification';
    if (path.includes('/admin/document-control/detail')) return 'document-control';
    if (path.includes('/admin/bank-verification/detail')) return 'bank-verification';
    if (path.includes('/admin/ratings-management/detail') || path.includes('/admin/ratings-management/entity')) return 'ratings-management';
    if (path.includes('/admin/moderation/detail')) return 'moderation';
    if (path.includes('/admin/risk-monitoring/detail')) return 'risk-monitoring';
    if (path.includes('/admin/dashboard-details')) return 'dashboard';
    
    // --- Standard Path Highlights (matching Sidebar.jsx IDs) ---
    if (path.includes('/admin/dashboard')) return 'dashboard';
    if (path.includes('/admin/trips')) return 'trips';
    if (path.includes('/admin/live-tracking')) return 'live-tracking';
    if (path.includes('/admin/load-monitoring')) return 'load-monitoring';
    if (path.includes('/admin/exceptions')) return 'exceptions';
    if (path.includes('/admin/kyc-verification')) return 'kyc-verification';
    if (path.includes('/admin/document-control')) return 'document-control';
    if (path.includes('/admin/bank-verification')) return 'bank-verification';
    if (path.includes('/admin/ratings-management')) return 'ratings-management';
    if (path.includes('/admin/moderation')) return 'moderation';
    if (path.includes('/admin/tickets')) return 'tickets';
    if (path.includes('/admin/companies')) return 'companies';
    if (path.includes('/admin/transporters')) return 'transporters';
    if (path.includes('/admin/drivers')) return 'drivers';
    if (path.includes('/admin/settings')) return 'settings';
    if (path.includes('/admin/invoices-list')) return 'invoices-list';
    if (path.includes('/admin/gst-reconciliation')) return 'gst-reconciliation';
    if (path.includes('/admin/risk-monitoring')) return 'risk-monitoring';
    if (path.includes('/admin/analytics')) return 'analytics';
    if (path.includes('/admin/reports')) return 'reports';
    if (path.includes('/admin/exports')) return 'exports';
    if (path.includes('/admin/roles')) return 'roles';
    if (path.includes('/admin/audit')) return 'audit';
    if (path.includes('/admin/policies')) return 'policies';
    if (path.includes('/admin/wallets')) return 'wallets';
    if (path.includes('/admin/transactions')) return 'transactions';
    if (path.includes('/admin/refunds')) return 'refunds';
    if (path.includes('/admin/payouts')) return 'payouts';
    if (path.includes('/admin/system-notifications')) return 'system-notifications';
    if (path.includes('/admin/system-data')) return 'system-data';
    
    // User Portal
    if (path.includes('/user/dashboard')) return 'dashboard';
    if (path.includes('/user/loads') || path.includes('/user/post-load')) return 'userLoads';
    if (path.includes('/user/tickets')) return 'userTickets';
    if (path.includes('/user/trips')) return 'userTrips';
    if (path.includes('/user/payments')) return 'userPayments';
    if (path.includes('/user/address-book')) return 'userAddressBook';
    if (path.includes('/user/fleet')) return 'userFleet';
    if (path.includes('/user/drivers')) return 'userDrivers';
    if (path.includes('/user/ratings')) return 'userRatings';
    if (path.includes('/user/notifications')) return 'userNotifications';
    if (path.includes('/user/users-roles')) return 'userRoles';
    if (path.includes('/user/raise-ticket')) return 'raiseTicket';
    if (path.includes('/user/settings')) return 'settings';
    
    return 'dashboard';
  };

  const isAdminRole = ['superadmin', 'admin', 'manager', 'finance', 'helpdesk'].includes(userRole);

  const handleDeleteEntity = (entity) => {
    setConfirmModal({
      isOpen: true,
      title: 'Delete Profile',
      message: `Are you sure you want to delete ${entity.businessName || entity.name || 'this profile'}? This action cannot be undone and will remove all associated data.`,
      type: 'danger',
      onConfirm: () => {
        // In a real app, API call here
        setConfirmModal({
          isOpen: true,
          title: 'Deleted successfully',
          message: 'The profile has been removed from the system.',
          type: 'info',
          onConfirm: () => navigate(-1)
        });
      }
    });
  };

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingFallback />}>
      <Routes>
        {/* Auth Routes */}
        <Route path="/admin/login" element={<LoginView onLogin={handleLogin} onSwitchToUser={() => navigate('/user/login')} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />
        <Route path="/user/login" element={<UserLoginView onLogin={handleLogin} onSwitchToAdmin={() => navigate('/admin/login')} onSwitchToSignup={() => navigate('/user/signup')} isDarkMode={isDarkMode} toggleTheme={toggleTheme} />} />
        <Route path="/user/signup" element={<UserSignupView onSignup={handleSignup} onSwitchToLogin={() => navigate('/user/login')} />} />
        <Route path="/terms-of-service" element={<TermsOfServicePage />} />
        <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
        <Route path="/" element={<Navigate to={isAuthenticated ? (isAdminRole ? '/admin/dashboard' : '/user/dashboard') : '/admin/login'} replace />} />

        {/* Admin Portal */}
        <Route path="/admin/*" element={
          <ProtectedRoute isAllowed={isAuthenticated && isAdminRole}>
            <Layout activePage={getSidebarActive()} onNavigate={(path) => navigate(`/admin/${path}`)} onLogout={handleLogout} userRole={userRole} isDarkMode={isDarkMode} toggleTheme={toggleTheme}>
              <Routes>
                <Route path="dashboard" element={<SuperAdminDashboard userRole={userRole} onNavigate={(p, ctx) => { setDashboardDrillDownContext(ctx); navigate(`/admin/${p}`); }} />} />
                <Route path="trips" element={<TripsManagementView onOpenTrip={handleOpenTrip} />} />
                <Route path="trips/detail" element={<TripDetailView tripData={selectedTrip} onBack={() => navigate('/admin/trips')} userRole={userRole} />} />
                <Route path="live-tracking" element={<LiveTrackingView onOpenTrip={handleOpenTrip} />} />
                <Route path="load-monitoring" element={<LoadMonitoringView />} />
                <Route path="exceptions" element={<ExceptionsControlsView onOpenTrip={handleOpenTrip} />} />
                <Route path="kyc-verification" element={<KYCVerificationView />} />
                <Route path="kyc-verification/detail" element={<KYCVerificationDetailView onBack={() => navigate('/admin/kyc-verification')} />} />
                <Route path="document-control" element={<DocumentControlView />} />
                <Route path="document-control/detail" element={<DocumentControlDetailView onBack={() => navigate('/admin/document-control')} />} />
                <Route path="bank-verification" element={<BankVerificationView />} />
                <Route path="bank-verification/detail" element={<BankVerificationDetailView onBack={() => navigate('/admin/bank-verification')} />} />
                <Route path="ratings-management" element={<RatingsManagementView />} />
                <Route path="ratings-management/detail" element={<RatingsDetailView onBack={() => navigate('/admin/ratings-management')} />} />
                <Route path="ratings-management/entity" element={<EntityRatingProfileView onBack={() => navigate('/admin/ratings-management')} />} />
                <Route path="moderation" element={<ModerationView />} />
                <Route path="moderation/detail" element={<ModerationDetailView onBack={() => navigate('/admin/moderation')} />} />
                <Route path="tickets" element={<TicketListingPage onOpenTicket={handleOpenTicket} onStatDrillDown={handleStatDrillDown} />} />
                <Route path="tickets/detail" element={
                  <TicketLayout 
                    ticketData={{ id: selectedTicket?.id || 'KYC000', typeLabel: activeTicketType === 'kyc' ? 'KYC Verification' : 'Support', status: allDocsVerified ? 'Verified' : 'Pending', raisedBy: selectedTicket?.name || 'System', submittedOn: 'Feb 20, 2026' }} 
                    allVerified={allDocsVerified} isKYC={activeTicketType === 'kyc'} onBack={() => navigate('/admin/tickets')}
                  >
                    {activeTicketType === 'kyc' && <KYCView onVerificationChange={(allDone) => setAllDocsVerified(allDone)} />}
                    {activeTicketType === 'support' && <SupportTicketView onDocsViewed={(done) => setAllDocsVerified(done)} />}
                    {activeTicketType === 'refund' && <RefundTicketView onDocsViewed={(done) => setAllDocsVerified(done)} />}
                    {activeTicketType === 'fundRelease' && <FundReleaseTicketView onDocsViewed={(done) => setAllDocsVerified(done)} />}
                  </TicketLayout>
                } />
                <Route path="tickets/subset" element={<TemplateListingPage subsetLabel={statDrillDownContext} onBack={() => navigate('/admin/tickets')} onOpenTicket={handleOpenTicket} />} />
                <Route path="dashboard-details" element={<DashboardListingPage subsetLabel={dashboardDrillDownContext} onBack={() => navigate('/admin/dashboard')} />} />
                <Route path="entities/create" element={<EntityCreationView onBack={() => navigate(-1)} />} />
                <Route path="companies" element={<CompanyListingPage onOpenCompany={handleOpenEntity} userRole={userRole} />} />
                <Route path="transporters" element={<TransporterListingPage onOpenTransporter={handleOpenEntity} />} />
                <Route path="drivers" element={<DriverListingPage onOpenDriver={handleOpenEntity} onOpenTransporter={handleOpenEntity} />} />
                <Route path="entities/detail" element={
                  selectedEntity?.type === 'Logistics Partner' ? (
                    <TransporterDetailView 
                      entityData={selectedEntity} 
                      onBack={() => navigate(-1)} 
                      userRole={userRole} 
                      onOpenTicket={handleOpenTicket}
                      onDeleteEntity={() => handleDeleteEntity(selectedEntity)}
                    />
                  ) :
                  selectedEntity?.type === 'Heavy Vehicle Driver' ? (
                    <DriverDetailView 
                      entityData={selectedEntity} 
                      onBack={() => navigate(-1)} 
                      userRole={userRole} 
                      onOpenTicket={handleOpenTicket}
                      onDeleteEntity={() => handleDeleteEntity(selectedEntity)}
                      onOpenTransporter={handleOpenEntity}
                    />
                  ) : (
                    <EntityDetailView 
                      entityData={selectedEntity} 
                      onBack={() => navigate(-1)} 
                      userRole={userRole} 
                      onOpenTicket={handleOpenTicket}
                      onDeleteEntity={() => handleDeleteEntity(selectedEntity)}
                    />
                  )
                } />
                <Route path="settings" element={<SettingsView userRole={userRole} />} />
                <Route path="invoices-list" element={<InvoicesView />} />
                <Route path="gst-reconciliation" element={<GSTReconciliationView />} />
                <Route path="risk-monitoring" element={<RiskMonitoringView />} />
                <Route path="risk-monitoring/detail" element={<RiskDetailView onBack={() => navigate('/admin/risk-monitoring')} />} />
                <Route path="analytics" element={<AnalyticsDashboardView userRole={userRole} />} />
                <Route path="reports" element={<ReportsView onStatDrillDown={handleStatDrillDown} userRole={userRole} />} />
                <Route path="exports" element={<ExportsView userRole={userRole} />} />
                <Route path="roles" element={<AdminUsersRolesView userRole={userRole} />} />
                <Route path="audit" element={<AdminAuditLogsView userRole={userRole} />} />
                <Route path="policies" element={<AdminPoliciesView userRole={userRole} />} />
                <Route path="wallets" element={<FinanceWalletsView userRole={userRole} />} />
                <Route path="transactions" element={<FinanceTransactionsView userRole={userRole} />} />
                <Route path="refunds" element={<FinanceRefundsView userRole={userRole} />} />
                <Route path="payouts" element={<FinancePayoutsView userRole={userRole} />} />
                <Route path="system-notifications" element={<SystemNotificationsView userRole={userRole} />} />
                <Route path="system-data" element={<SystemDataManagementView userRole={userRole} />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        } />

        {/* User Portal — KYC (full-screen, NO sidebar/navbar) */}
        <Route path="/user/kyc" element={
          <ProtectedRoute isAllowed={isAuthenticated && !isAdminRole}>
            <UserKycFlowView onComplete={() => { setIsKycPending(false); localStorage.removeItem('isKycPending'); navigate('/user/dashboard'); }} />
          </ProtectedRoute>
        } />

        {/* User Portal — Add Vehicle (full-screen, NO sidebar/navbar) */}
        <Route path="/user/add-vehicle" element={
          <ProtectedRoute isAllowed={isAuthenticated && !isAdminRole}>
            <UserAddVehicleView onComplete={() => { setIsVehiclePending(false); localStorage.removeItem('isVehiclePending'); navigate('/user/dashboard'); }} />
          </ProtectedRoute>
        } />

        {/* User Portal */}
        <Route path="/user/*" element={
          <ProtectedRoute isAllowed={isAuthenticated && !isAdminRole} redirectPath="/user/login">
            <Layout activePage={getSidebarActive()} onNavigate={(path) => navigate(`/user/${path}`)} onLogout={handleLogout} userRole={userRole} isDarkMode={isDarkMode} toggleTheme={toggleTheme} isKycPending={isKycPending} isVehiclePending={isVehiclePending}>
              <Routes>
                <Route path="dashboard" element={<UserDashboard userRole={userRole} isKycPending={isKycPending} isVehiclePending={isVehiclePending} />} />
                <Route path="tickets" element={<UserTicketListingPage onOpenTicket={handleOpenUserTicket} onRaiseTicket={() => navigate('/user/raise-ticket')} isKycPending={isKycPending} userRole={userRole} />} />
                <Route path="tickets/detail" element={<UserTicketDetailView ticket={selectedTicket} onBack={() => navigate('/user/tickets')} />} />
                <Route path="raise-ticket" element={<RaiseTicketForm userRole={userRole} onBack={() => navigate('/user/tickets')} onSubmit={() => navigate('/user/tickets')} />} />
                <Route path="loads" element={<UserLoadManagement userRole={userRole} />} />
                <Route path="post-load" element={<UserPostLoadView />} />
                <Route path="trips" element={<UserTripsManagement userRole={userRole} />} />
                <Route path="payments" element={<UserPayments userRole={userRole} />} />
                <Route path="fleet" element={<UserFleetManagement userRole={userRole} />} />
                <Route path="drivers" element={<UserDriverManagement userRole={userRole} />} />
                <Route path="fleet/add" element={<UserAddVehiclePage />} />
                <Route path="fleet/edit" element={<UserEditVehiclePage />} />
                <Route path="address-book" element={<UserAddressBook userRole={userRole} />} />
                <Route path="ratings" element={<UserRatings userRole={userRole} />} />
                <Route path="notifications" element={<UserNotificationView userRole={userRole} />} />
                <Route path="users" element={<UserUsersView userRole={userRole} />} />
                <Route path="settings" element={<SettingsView userRole={userRole} />} />
                <Route path="*" element={<Navigate to="/user/dashboard" replace />} />
              </Routes>
            </Layout>
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to={isAuthenticated ? (isAdminRole ? '/admin/dashboard' : '/user/dashboard') : '/admin/login'} replace />} />
      </Routes>

      <ConfirmationModal 
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ ...confirmModal, isOpen: false })}
        onConfirm={confirmModal.onConfirm}
        title={confirmModal.title}
        message={confirmModal.message}
        type={confirmModal.type}
      />
      </Suspense>
    </ErrorBoundary>
  );
}

export default App;
