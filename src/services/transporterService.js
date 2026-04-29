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
    review: t.avg_rating || '0.0',
    status: t.account_status,
    totalTrips: t.total_trips || 0,
    fleetSize: t.fleet_size || 0,
    kycStatus: t.kyc_status || 'Pending',
    createdDate: t.created_at ? new Date(t.created_at) : new Date(),
    lastActiveOn: t.last_active_at ? new Date(t.last_active_at) : new Date(),
    type: 'Logistics Partner'
  }));
};
