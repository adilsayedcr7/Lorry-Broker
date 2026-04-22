import { supabase } from '../lib/supabaseClient';

/**
 * Fetches all invoices with detailed metadata for PRD compliance.
 */
export const getInvoices = async () => {
  try {
    const { data, error } = await supabase
      .from('invoices')
      .select('*, companies(name, gstin), transporters(name, gstin), trips(id, origin, destination)')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(inv => {
      const party = inv.companies?.name || inv.transporters?.name || 'Manual Party';
      const partyGstin = inv.companies?.gstin || inv.transporters?.gstin || '—';
      
      return {
        ...inv,
        party,
        partyGstin,
        displayAmount: `₹${parseFloat(inv.amount || 0).toLocaleString('en-IN')}`,
        displayTaxable: `₹${parseFloat(inv.taxable_amount || 0).toLocaleString('en-IN')}`,
        displayTax: `₹${parseFloat(inv.total_tax_amount || 0).toLocaleString('en-IN')}`,
        displayFee: `₹${parseFloat(inv.platform_fee || 0).toLocaleString('en-IN')}`,
        date: inv.created_at ? new Date(inv.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—',
        // Helpers for UI
        isCompany: !!inv.company_id,
        isTransporter: !!inv.transporter_id
      };
    });
  } catch (err) {
    console.error('Error fetching invoices:', err);
    return [];
  }
};

/**
 * Fetches billing summary and GST stats for top-level KPIs.
 */
export const getBillingSummary = async () => {
  try {
    const { data, error } = await supabase
      .from('invoices')
      .select('amount, platform_fee, total_tax_amount, status, type, reconciliation_status');

    if (error) throw error;

    const invoices = data || [];
    const totalValue = invoices.reduce((sum, inv) => sum + parseFloat(inv.amount || 0), 0);
    const totalGst = invoices.reduce((sum, inv) => sum + parseFloat(inv.total_tax_amount || 0), 0);
    const pendingCount = invoices.filter(inv => ['Pending', 'Overdue'].includes(inv.status)).length;
    const overdueCount = invoices.filter(inv => inv.status === 'Overdue').length;
    const mismatchCount = invoices.filter(inv => inv.reconciliation_status === 'Mismatch').length;

    return {
      totalValue,
      totalGst,
      pendingCount,
      overdueCount,
      mismatchCount,
      totalCount: invoices.length
    };
  } catch (err) {
    console.error('Error fetching billing summary:', err);
    return { totalValue: 0, totalGst: 0, pendingCount: 0, overdueCount: 0, mismatchCount: 0, totalCount: 0 };
  }
};
