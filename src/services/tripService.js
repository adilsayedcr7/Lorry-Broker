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


/**
 * Fetch live (active/stuck) trips that have GPS coordinates — used by LiveTrackingView.
 */
export const getLiveTrips = async () => {
  const { data, error } = await supabase
    .from('trips')
    .select(`
      *,
      loads(source, destination),
      drivers(name, phone, vehicle_number),
      transporters(name),
      companies(name)
    `)
    .in('status', ['Active', 'Stuck / Delayed'])
    .not('lat', 'is', null)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return (data || []).map(t => {
    let status = 'EN_ROUTE';
    if (t.has_sos) status = 'SOS';
    else if (t.status === 'Stuck / Delayed') status = 'DELAYED';
    else if (t.current_speed === '0 km/h') status = 'IDLE';

    const route = t.loads ? `${t.loads.source} → ${t.loads.destination}` : 'Unknown Route';

    return {
      id: t.drivers?.vehicle_number || t.id,
      tripId: t.id,
      driver: t.drivers?.name || '—',
      phone: t.drivers?.phone || '—',
      company: t.companies?.name || '—',
      transporter: t.transporters?.name || '—',
      vehicleMake: t.drivers?.vehicle_number || '—',
      speed: t.current_speed || '0 km/h',
      location: t.lat && t.lng ? `${t.lat}°N, ${t.lng}°E` : 'Unknown',
      status,
      lat: parseFloat(t.lat),
      lng: parseFloat(t.lng),
      route,
      eta: t.eta || 'N/A',
      lastGps: t.last_gps_update || 'Unknown',
      hasSos: t.has_sos || false,
      isOverdue: t.is_overdue || false,
      isModified: t.is_modified || false,
      idleMin: status === 'IDLE' ? 30 : 0,
      delayHours: status === 'DELAYED' ? 2 : 0,
    };
  });
};
