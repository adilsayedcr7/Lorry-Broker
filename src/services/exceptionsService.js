import { supabase } from '../lib/supabaseClient';

/**
 * Fetch exceptions by type.
 * @param {string} type - 'Cancellation Override' | 'Vehicle Swap' | 'Driver Swap' | 'SOS' | 'all'
 * @param {Object} filters - { status, severity, search }
 */
export async function getExceptions(type = 'all', filters = {}) {
  let query = supabase
    .from('exceptions')
    .select('*, trips(id, status, amount, company_id, transporter_id, driver_id)')
    .order('created_at', { ascending: false });

  if (type !== 'all') {
    if (type === 'swap') {
      query = query.in('type', ['Vehicle Swap', 'Driver Swap']);
    } else {
      query = query.eq('type', type);
    }
  }
  if (filters.status && filters.status !== 'All') {
    query = query.eq('status', filters.status);
  }
  if (filters.severity && filters.severity !== 'All') {
    query = query.eq('severity', filters.severity);
  }
  if (filters.search) {
    const s = `%${filters.search}%`;
    query = query.or(
      `id.ilike.${s},trip_id.ilike.${s},initiated_by.ilike.${s},driver_name.ilike.${s},vehicle_number.ilike.${s}`
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Get exception summary statistics for header cards.
 */
export async function getExceptionStats() {
  const { data, error } = await supabase
    .from('exceptions')
    .select('type, status, severity, sla_breach, is_escalated');
  if (error) throw error;

  const stats = {
    activeSos: 0,
    pendingOverrides: 0,
    recentSwaps: 0,
    slaBreaches: 0,
    escalated: 0,
    total: data.length,
  };

  data.forEach((e) => {
    if (e.type === 'SOS' && e.status === 'Active') stats.activeSos++;
    if (e.type === 'Cancellation Override' && e.status === 'Pending Review') stats.pendingOverrides++;
    if (['Vehicle Swap', 'Driver Swap'].includes(e.type)) stats.recentSwaps++;
    if (e.sla_breach) stats.slaBreaches++;
    if (e.is_escalated) stats.escalated++;
  });

  return stats;
}

/**
 * Resolve an exception.
 */
export async function resolveException(id, notes, resolvedBy) {
  const { data, error } = await supabase
    .from('exceptions')
    .update({
      status: 'Resolved',
      resolution_notes: notes,
      resolved_by: resolvedBy,
      resolved_at: new Date().toISOString(),
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}
