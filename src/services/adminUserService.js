import { supabase } from '../lib/supabaseClient';

/**
 * Fetch all platform admin users.
 * @param {Object} filters - { role, status, search }
 */
export async function getAdminUsers(filters = {}) {
  let query = supabase
    .from('admin_users')
    .select('*')
    .order('created_at', { ascending: false });

  if (filters.role && filters.role !== 'All') {
    query = query.eq('role', filters.role);
  }
  if (filters.status && filters.status !== 'All') {
    query = query.eq('status', filters.status);
  }
  if (filters.search) {
    const s = `%${filters.search}%`;
    query = query.or(
      `first_name.ilike.${s},last_name.ilike.${s},username.ilike.${s},email.ilike.${s}`
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Create a new platform admin user.
 */
export async function createAdminUser(payload) {
  const { data, error } = await supabase
    .from('admin_users')
    .insert([payload])
    .select()
    .single();
  if (error) throw error;
  return data;
}

/**
 * Update an existing admin user (status, role, etc.)
 */
export async function updateAdminUser(id, updates) {
  const { data, error } = await supabase
    .from('admin_users')
    .update(updates)
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return data;
}

/**
 * Get admin user stats for header cards.
 */
export async function getAdminUserStats() {
  const { data, error } = await supabase
    .from('admin_users')
    .select('role, status, mfa_enabled, days_dormant');
  if (error) throw error;

  const stats = {
    total: data.length,
    active: 0,
    inactive: 0,
    locked: 0,
    mfaEnabled: 0,
    dormant: 0,
  };

  data.forEach((u) => {
    if (u.status === 'Active') stats.active++;
    else if (u.status === 'Inactive') stats.inactive++;
    else if (u.status === 'Locked') stats.locked++;
    if (u.mfa_enabled) stats.mfaEnabled++;
    if (u.days_dormant >= 30) stats.dormant++;
  });

  return stats;
}
