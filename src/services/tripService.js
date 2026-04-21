import { supabase } from '../lib/supabaseClient';

/**
 * Fetches all trips with complex relational joins and applies UI mapping.
 */
export const getTrips = async () => {
  const { data, error } = await supabase
    .from('trips')
    .select(`
      *,
      loads(source, destination),
      drivers(name, vehicle_number),
      transporters(name),
      companies(name)
    `)
    .order('start_date', { ascending: false });

  if (error) throw error;

  return data.map(t => ({
    ...t,
    route: t.loads ? `${t.loads.source} → ${t.loads.destination}` : 'Unknown Route',
    company: t.companies?.name || 'Unknown',
    transporter: t.transporters?.name || '—',
    driver: t.drivers?.name || '—',
    vehicle: t.drivers?.vehicle_number || '—',
    startDate: new Date(t.start_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    startDateRaw: new Date(t.start_date),
    amount: parseFloat(t.amount || 0),
    payStatus: t.payment_status
  }));
};

/**
 * Fetches trips filtered by a specific entity ID (transporter, driver, or company).
 */
export const getTripsByEntity = async (entityType, entityId) => {
  let query = supabase
    .from('trips')
    .select(`
      *,
      loads(source, destination),
      drivers(name, vehicle_number),
      transporters(name),
      companies(name)
    `);

  if (entityType === 'transporter') {
    query = query.eq('transporter_id', entityId);
  } else if (entityType === 'driver') {
    query = query.eq('driver_id', entityId);
  } else if (entityType === 'company') {
    query = query.eq('company_id', entityId);
  }

  const { data, error } = await query.order('start_date', { ascending: false });

  if (error) throw error;

  return data.map(t => ({
    ...t,
    route: t.loads ? `${t.loads.source} → ${t.loads.destination}` : 'Unknown Route',
    company: t.companies?.name || 'Unknown',
    transporter: t.transporters?.name || '—',
    driver: t.drivers?.name || '—',
    vehicle: t.drivers?.vehicle_number || '—',
    date: new Date(t.start_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    tripDate: new Date(t.start_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    deliveryDate: t.end_date ? new Date(t.end_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : '—',
    amount: `₹${parseFloat(t.amount || 0).toLocaleString('en-IN')}`,
    payStatus: t.payment_status
  }));
};

