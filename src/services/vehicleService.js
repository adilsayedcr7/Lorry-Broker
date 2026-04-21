import { supabase } from '../lib/supabaseClient';

export const getVehiclesByTransporter = async (transporterId) => {
  const { data, error } = await supabase
    .from('vehicles')
    .select('*')
    .eq('transporter_id', transporterId)
    .order('reg_no', { ascending: true });

  if (error) throw error;

  return data.map(v => ({
    id: v.id,
    regNo: v.reg_no,
    make: v.make || 'Unknown',
    model: v.model || '',
    fuel: v.fuel_type || 'Diesel',
    gvw: v.gvw || '—',
    type: v.type || 'Open Body',
    status: v.status,
    rcExpiry: v.rc_expiry ? new Date(v.rc_expiry).toLocaleDateString() : 'Valid',
    insuranceExpiry: v.insurance_expiry ? new Date(v.insurance_expiry).toLocaleDateString() : 'Valid'
  }));
};
