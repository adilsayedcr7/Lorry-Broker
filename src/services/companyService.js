import { supabase } from '../lib/supabaseClient';

/**
 * Fetches all companies from Supabase and maps them to the UI model.
 */
export const getCompanies = async () => {
  const { data, error } = await supabase
    .from('companies')
    .select('*')
    .order('name', { ascending: true });

  if (error) throw error;

  return data.map(c => ({
    ...c,
    businessName: c.name,
    contactPhone: c.phone,
    contactPerson: c.contact_person,
    contactEmail: c.contact_email,
    totalTrips: c.total_trips,
    avgRating: parseFloat(c.avg_rating || 0),
    kycStatus: c.kyc_status,
    accountStatus: c.account_status,
    createdDate: c.created_at ? new Date(c.created_at) : new Date(),
    lastActiveOn: c.last_active_at ? new Date(c.last_active_at) : new Date(),
    type: 'Logistics Company'
  }));
};

/**
 * Fetches a single company by ID.
 */
export const getCompanyById = async (id) => {
  const { data, error } = await supabase
    .from('companies')
    .select('*')
    .eq('id', id)
    .single();

  if (error) throw error;
  return data;
};
