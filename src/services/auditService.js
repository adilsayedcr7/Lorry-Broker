import { supabase } from '../lib/supabaseClient';

/**
 * Fetch audit logs with optional filters and pagination.
 * @param {Object} params - { category, severity, status, actorRole, search, page, pageSize }
 */
export async function getAuditLogs(params = {}) {
  const { page = 1, pageSize = 50 } = params;
  const from = (page - 1) * pageSize;
  const to = from + pageSize - 1;

  let query = supabase
    .from('audit_logs')
    .select('*', { count: 'exact' })
    .order('created_at', { ascending: false })
    .range(from, to);

  if (params.category && params.category !== 'All') {
    query = query.eq('category', params.category);
  }
  if (params.severity && params.severity !== 'All') {
    query = query.eq('severity', params.severity);
  }
  if (params.status && params.status !== 'All') {
    query = query.eq('status', params.status);
  }
  if (params.actorRole && params.actorRole !== 'All') {
    query = query.eq('actor_role', params.actorRole);
  }
  if (params.search) {
    const s = `%${params.search}%`;
    query = query.or(
      `actor_name.ilike.${s},action_full.ilike.${s},target.ilike.${s},target_id.ilike.${s},id.ilike.${s}`
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Get header statistics for the Audit Logs page.
 */
export async function getAuditStats() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const { data, error } = await supabase
    .from('audit_logs')
    .select('severity, status, created_at, category');
  if (error) throw error;

  const stats = {
    totalActions: 0,
    failedLogins: 0,
    highRisk: 0,
    activeAdmins: 0,
  };

  const actorSeen = new Set();
  data.forEach((l) => {
    const logDate = new Date(l.created_at);
    if (logDate >= today) stats.totalActions++;
    if (l.severity === 'High Risk') stats.highRisk++;
    if (l.status === 'Failed' && l.category === 'Login') stats.failedLogins++;
    if (l.actor_role && l.actor_role !== 'System') actorSeen.add(l.performed_by || l.actor);
  });
  stats.activeAdmins = actorSeen.size;

  return stats;
}
