import { supabase } from '../lib/supabaseClient';

/**
 * Fetches all transporters from Supabase and applies UI mapping.
 */
export const getTransporters = async () => {
  const { data, error } = await supabase
    .from('transporters')
    .select('*');

  if (error) throw error;

  return data.map(t => ({
    ...t,
    contact: t.contact_person,
    review: t.avg_rating,
    status: t.account_status,
    createdDate: new Date(t.created_at),
    lastActiveOn: new Date(t.last_active_at)
  }));
};
