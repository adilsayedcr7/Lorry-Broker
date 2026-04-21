import { supabase } from '../lib/supabaseClient';

/**
 * Fetches higher-level operational metrics for analytics dashboard.
 */
export const getOperationsMetrics = async () => {
  // Parallel fetching for performance
  const [tripsRes, loadsRes] = await Promise.all([
    supabase.from('trips').select('status, has_sos, is_overdue'),
    supabase.from('loads').select('status')
  ]);

  if (tripsRes.error) throw tripsRes.error;
  if (loadsRes.error) throw loadsRes.error;

  const trips = tripsRes.data;
  const loads = loadsRes.data;

  return {
    totalActiveTrips: trips.filter(t => t.status === 'Active').length,
    completedTrips: trips.filter(t => t.status === 'Completed').length,
    cancelledTrips: trips.filter(t => t.status === 'Cancelled').length,
    sosAlerts: trips.filter(t => t.has_sos).length,
    overdueTrips: trips.filter(t => t.is_overdue).length,
    unassignedLoads: loads.filter(l => l.status === 'Untouched').length,
    cancellationRate: trips.length > 0 ? ((trips.filter(t => t.status === 'Cancelled').length / trips.length) * 100).toFixed(1) : 0
  };
};

/**
 * Fetches user and entity distributions.
 */
export const getEntityMetrics = async () => {
  const [companiesRes, transportersRes, driversRes] = await Promise.all([
    supabase.from('companies').select('kyc_status, account_status'),
    supabase.from('transporters').select('kyc_status, account_status'),
    supabase.from('drivers').select('kyc_status, account_status')
  ]);

  if (companiesRes.error) throw companiesRes.error;
  if (transportersRes.error) throw transportersRes.error;
  if (driversRes.error) throw driversRes.error;

  return {
    companies: {
      total: companiesRes.data.length,
      approved: companiesRes.data.filter(c => c.kyc_status === 'Approved').length,
      pending: companiesRes.data.filter(c => c.kyc_status === 'Pending').length,
      blocked: companiesRes.data.filter(c => c.account_status === 'Blocked').length
    },
    transporters: {
      total: transportersRes.data.length,
      approved: transportersRes.data.filter(t => t.kyc_status === 'Approved').length,
      pending: transportersRes.data.filter(t => t.kyc_status === 'Pending').length
    },
    drivers: {
      total: driversRes.data.length,
      approved: driversRes.data.filter(d => d.kyc_status === 'Approved').length
    }
  };
};

/**
 * Aggregates revenue data by month (Mocked aggregation logic for now, using created_at).
 */
export const getFinancialPerformance = async () => {
  const { data, error } = await supabase
    .from('invoices')
    .select('amount, platform_fee, created_at, status')
    .eq('status', 'Paid');

  if (error) throw error;

  // Simple grouping by month for the chart
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyData = months.map(m => ({ month: m, revenue: 0, fees: 0 }));

  data.forEach(inv => {
    const monthIndex = new Date(inv.created_at).getMonth();
    monthlyData[monthIndex].revenue += parseFloat(inv.amount || 0);
    monthlyData[monthIndex].fees += parseFloat(inv.platform_fee || 0);
  });

  return monthlyData;
};
