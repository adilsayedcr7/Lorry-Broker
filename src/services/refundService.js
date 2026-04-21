import { supabase } from '../lib/supabaseClient';

/**
 * Fetch refunds with optional filters.
 * @param {Object} filters - { status, category, entityType, search }
 */
export async function getRefunds(filters = {}) {
  let query = supabase
    .from('refunds')
    .select('*, trips(id, status), transactions(id, type, method)')
    .order('created_at', { ascending: false });

  if (filters.status && filters.status !== 'All') {
    query = query.eq('status', filters.status);
  }
  if (filters.category && filters.category !== 'All') {
    query = query.eq('category', filters.category);
  }
  if (filters.entityType && filters.entityType !== 'All') {
    query = query.eq('entity_type', filters.entityType);
  }
  if (filters.search) {
    const s = `%${filters.search}%`;
    query = query.or(`entity_name.ilike.${s},id.ilike.${s},trip_id.ilike.${s}`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Get summary statistics for the refunds header cards.
 */
export async function getRefundStats() {
  const { data, error } = await supabase
    .from('refunds')
    .select('status, amount_requested, amount_approved');
  if (error) throw error;

  const stats = {
    total: data.length,
    pending: 0,
    approved: 0,
    processing: 0,
    completed: 0,
    rejected: 0,
    totalAmountRequested: 0,
    totalAmountApproved: 0,
  };

  data.forEach((r) => {
    stats.totalAmountRequested += Number(r.amount_requested) || 0;
    stats.totalAmountApproved += Number(r.amount_approved) || 0;
    const key = r.status?.toLowerCase().replace(/\s+/g, '_');
    if (stats[key] !== undefined) stats[key]++;
  });

  return stats;
}

/**
 * Approve a refund.
 */
export async function approveRefund(id, amountApproved, adminNotes, processedBy) {
  const { data, error } = await supabase
    .from('refunds')
    .update({
      status: 'Approved',
      amount_approved: amountApproved,
      finance_notes: adminNotes,
      processed_by: processedBy,
      processed_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/**
 * Reject a refund.
 */
export async function rejectRefund(id, reason, processedBy) {
  const { data, error } = await supabase
    .from('refunds')
    .update({
      status: 'Rejected',
      amount_approved: 0,
      finance_notes: reason,
      processed_by: processedBy,
      processed_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}
