import { supabase } from '../lib/supabaseClient';

/**
 * Shared mapping utility for transactions to ensure UI consistency.
 */
const mapTransaction = (t) => ({
  ...t,
  date: new Date(t.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
  displayAmount: `₹${parseFloat(t.amount || 0).toLocaleString('en-IN')}`,
  tripId: t.trip_id,
  bankRef: t.bank_ref || '--',
  party: t.transporters?.name || t.drivers?.name || 'System Account',
  partyType: t.transporter_id ? 'Transporter' : t.driver_id ? 'Driver' : 'Internal'
});

/**
 * Fetches all transactions for the global ledger.
 */
export const getTransactions = async () => {
  const { data, error } = await supabase
    .from('transactions')
    .select('*, transporters(name), drivers(name)')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data.map(mapTransaction);
};

/**
 * Fetches transactions filtered by a specific entity ID.
 */
export const getTransactionsByEntity = async (entityType, entityId) => {
  let query = supabase.from('transactions').select('*, transporters(name), drivers(name)');

  if (entityType === 'transporter') {
    query = query.eq('transporter_id', entityId);
  } else if (entityType === 'driver') {
    query = query.eq('driver_id', entityId);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;
  return data.map(mapTransaction);
};

/**
 * Fetches invoices filtered by a specific entity ID.
 */
export const getInvoicesByEntity = async (entityType, entityId) => {
  let query = supabase.from('invoices').select('*');

  if (entityType === 'transporter') {
    query = query.eq('transporter_id', entityId);
  } else if (entityType === 'company') {
    query = query.eq('company_id', entityId);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;

  return data.map(inv => ({
    ...inv,
    displayAmount: `₹${parseFloat(inv.amount || 0).toLocaleString('en-IN')}`,
    displayFee: `₹${parseFloat(inv.platform_fee || 0).toLocaleString('en-IN')}`,
    tripId: inv.trip_id,
    date: new Date(inv.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  }));
};
