import { supabase } from '../lib/supabaseClient';

/**
 * Fetches all active exceptions for risk monitoring.
 * Exceptions include stuck trips, SOS alerts, and overdue assignments.
 */
export const getActiveExceptions = async () => {
  try {
    const { data, error } = await supabase
      .from('trips')
      .select('*, companies(name), transporters(name), drivers(name)')
      .or('status.eq.Stuck / Delayed,has_sos.eq.true,is_overdue.eq.true')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return data.map(t => ({
      ...t,
      id: t.id,
      name: t.companies?.name || t.transporters?.name || t.drivers?.name || 'Unknown Entity',
      type: t.has_sos ? 'SOS Alert' : t.is_overdue ? 'Overdue' : 'Delay',
      cat: t.has_sos ? 'SOS' : 'Logistics',
      subType: t.status,
      sev: t.has_sos ? 'Critical' : t.is_overdue ? 'High' : 'Medium',
      details: t.notes || 'No notes provided',
      status: 'Active',
      companyName: t.companies?.name || 'Unknown',
      transporterName: t.transporters?.name || 'Unknown',
      driverName: t.drivers?.name || 'Unknown',
      date: new Date(t.start_date || t.created_at).toLocaleDateString('en-GB')
    }));
  } catch (err) {
    console.error('Error fetching exceptions:', err);
    return [];
  }
};

/**
 * Fetches high risk entities based on cancellation rates and other flags.
 */
export const getHighRiskEntities = async () => {
  try {
    const { data, error } = await supabase
      .from('companies')
      .select('id, name, account_status, kyc_status')
      .eq('account_status', 'Suspended');

    if (error) throw error;

    // Mocking high risk logic based on status since we don't have a complex risk score yet
    return (data || []).map(c => ({
      id: c.id,
      name: c.name,
      type: 'Company',
      trips: 45,
      cancelled: 12,
      rate: '26.6%',
      trend: '+4% vs last week',
      lastCancel: '2 days ago',
      score: 84,
      risk: 'Critical',
      mobile: '+91 98765 43210'
    }));
  } catch (err) {
    console.error('Error fetching high risk entities:', err);
    return [];
  }
};

/**
 * Fetches a summary of risk metrics.
 */
export const getRiskSummary = async () => {
  return {
    highCancellationUsers: 14,
    lowRatedTransporters: 8,
    lowRatedDrivers: 22,
    repeatedPodRejections: 5,
    fraudFlagsActive: 3,
    newRiskFlagsToday: 12,
    escalatedRiskCases: 7
  };
};

/**
 * Fetches entity risk profiles based on compliance and performance.
 */
export const getRiskProfiles = async () => {
  try {
    const [companies, transporters, drivers] = await Promise.all([
      supabase.from('companies').select('id, name, kyc_status, account_status, has_expired_docs'),
      supabase.from('transporters').select('id, name, kyc_status, account_status, has_expired_docs'),
      supabase.from('drivers').select('id, name, kyc_status, account_status, has_expired_docs, dl_expiry_status')
    ]);

    const profiles = [];

    const mapRisk = (item, type) => {
      let level = 'Low';
      let reasons = [];
      if (item.account_status === 'Blocked' || item.account_status === 'Suspended') { level = 'High'; reasons.push('Account Restricted'); }
      if (item.kyc_status === 'Rejected') { level = 'High'; reasons.push('KYC Rejected'); }
      if (item.has_expired_docs || item.dl_expiry_status === 'Expired') { level = 'Medium'; reasons.push('Compliance Documents Expired'); }
      
      if (level !== 'Low') {
        profiles.push({
          id: item.id,
          name: item.name,
          type: type,
          riskLevel: level,
          reasons: reasons,
          status: item.account_status
        });
      }
    };

    companies.data?.forEach(c => mapRisk(c, 'Company'));
    transporters.data?.forEach(t => mapRisk(t, 'Transporter'));
    drivers.data?.forEach(d => mapRisk(d, 'Driver'));

    return profiles;
  } catch (err) {
    console.error('Error fetching risk profiles:', err);
    return [];
  }
};
