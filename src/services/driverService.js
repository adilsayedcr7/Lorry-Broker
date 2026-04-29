import { supabase } from '../lib/supabaseClient';

/**
 * Fetches all drivers with their associated transporter name.
 */
export const getDrivers = async () => {
  const { data, error } = await supabase
    .from('drivers')
    .select('*, transporters(name)')
    .order('name', { ascending: true });

  if (error) throw error;

  return data.map(d => ({
    ...d,
    transporter: d.transporters?.name || '',
    totalTrips: d.total_trips || 0,
    rating: parseFloat(d.rating || 0).toFixed(1),
    status: d.account_status,
    kycStatus: d.kyc_status || 'Pending',
    createdDate: d.created_at ? new Date(d.created_at) : new Date(),
    lastActiveOn: d.last_active_at ? new Date(d.last_active_at) : new Date(),
    dlExpiry: d.dl_expiry_status,
    type: d.type || 'Heavy Vehicle Driver'
  }));
};

/**
 * Fetches drivers filtered by transporter ID.
 */
export const getDriversByEntity = async (entityType, entityId) => {
  let query = supabase.from('drivers').select('*, transporters(name)');

  if (entityType === 'transporter') {
    query = query.eq('transporter_id', entityId);
  }

  const { data, error } = await query.order('name', { ascending: true });

  if (error) throw error;

  return data.map(dr => ({
    ...dr,
    transporter: dr.transporters?.name || '',
    totalTrips: dr.total_trips || 0,
    rating: parseFloat(dr.rating || 0).toFixed(1),
    status: dr.account_status,
    kycStatus: dr.kyc_status || 'Pending',
    createdDate: dr.created_at ? new Date(dr.created_at) : new Date(),
    lastActiveOn: dr.last_active_at ? new Date(dr.last_active_at) : new Date(),
    dlExpiry: dr.dl_expiry_status,
    // Add mapping fields for the Detail Tab view
    mobile: dr.phone,
    vehicle: dr.vehicle_number,
    aadhaarVerified: true, 
    dlVerified: true,
    type: dr.type || 'Heavy Vehicle Driver'
  }));
};

