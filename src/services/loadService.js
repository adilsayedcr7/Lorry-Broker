import { supabase } from '../lib/supabaseClient';

/**
 * Fetches all loads joined with company names and applies UI mapping.
 */
export const getLoads = async () => {
  const { data, error } = await supabase
    .from('loads')
    .select('*, companies(name)')
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data.map(l => ({
    ...l,
    route: `${l.source} → ${l.destination}`,
    category: l.cargo_type,
    vehicleReq: l.vehicle_req,
    price: l.budget,
    weight: `${l.weight_tons || 0} Tons`,
    createdDate: new Date(l.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
    expiryDate: l.expiration_date ? new Date(l.expiration_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : 'No Expiry',
    company: l.companies?.name || 'Unknown',
    applicantsCount: 0, 
    applicants: [],
    assignedTransporter: '--',
    rejections: []
  }));
};

/**
 * Fetches loads filtered by company ID.
 */
export const getLoadsByEntity = async (companyId) => {
  const { data, error } = await supabase
    .from('loads')
    .select('*, companies(name)')
    .eq('company_id', companyId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data.map(l => ({
    ...l,
    route: `${l.source} → ${l.destination}`,
    category: l.cargo_type,
    vehicleReq: l.vehicle_req,
    price: `₹${parseFloat(l.budget || 0).toLocaleString('en-IN')}`,
    weight: `${l.weight_tons} Tons`,
    createdDate: new Date(l.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }),
    expiryDate: l.expiration_date ? new Date(l.expiration_date).toLocaleDateString('en-GB', { day: '2-digit', month: 'short' }) : 'No Expiry',
    company: l.companies?.name || 'Unknown',
    applicantsCount: 0, 
    applicants: [],
    assignedTransporter: '--',
    rejections: []
  }));
};

