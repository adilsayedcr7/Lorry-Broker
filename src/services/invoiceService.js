import { supabase } from '../lib/supabaseClient';

/**
 * Fetches all invoices with company and transporter names.
 */
export const getInvoices = async () => {
  try {
    const { data, error } = await supabase
      .from('invoices')
      .select('*, companies(name), transporters(name)')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(inv => ({
      ...inv,
      company: inv.companies?.name || 'Unknown',
      transporter: inv.transporters?.name || 'Unknown',
      displayAmount: `₹${parseFloat(inv.amount || 0).toLocaleString('en-IN')}`,
      displayFee: `₹${parseFloat(inv.platform_fee || 0).toLocaleString('en-IN')}`,
      date: inv.created_at ? new Date(inv.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
    }));
  } catch (err) {
    console.error('Error fetching invoices:', err);
    return [];
  }
};

/**
 * Fetches platform billing summary for analytics.
 */
export const getBillingSummary = async () => {
  try {
    const { data, error } = await supabase
      .from('invoices')
      .select('amount, platform_fee, status');

    if (error) throw error;

    const invoices = data || [];
    const totalRevenue = invoices.reduce((sum, inv) => sum + parseFloat(inv.amount || 0), 0);
    const totalFees = invoices.reduce((sum, inv) => sum + parseFloat(inv.platform_fee || 0), 0);
    const pendingCount = invoices.filter(inv => inv.status === 'Pending').length;
    const overdueCount = invoices.filter(inv => inv.status === 'Overdue').length;

    return {
      totalRevenue,
      totalFees,
      pendingCount,
      overdueCount
    };
  } catch (err) {
    console.error('Error fetching billing summary:', err);
    return {
      totalRevenue: 0,
      totalFees: 0,
      pendingCount: 0,
      overdueCount: 0
    };
  }
};
