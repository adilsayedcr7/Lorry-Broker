import { supabase } from '../lib/supabaseClient';

/**
 * Fetches transactions filtered by a specific entity ID.
 */
export const getTransactionsByEntity = async (entityType, entityId) => {
  let query = supabase.from('transactions').select('*');

  if (entityType === 'transporter') {
    query = query.eq('transporter_id', entityId);
  } else if (entityType === 'driver') {
    query = query.eq('driver_id', entityId);
  }

  const { data, error } = await query.order('created_at', { ascending: false });

  if (error) throw error;

  return data.map(t => ({
    ...t,
    date: new Date(t.created_at).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    amount: `₹${parseFloat(t.amount || 0).toLocaleString('en-IN')}`,
    tripId: t.trip_id,
    bankRef: t.bank_ref
  }));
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
    amount: `₹${parseFloat(inv.amount || 0).toLocaleString('en-IN')}`,
    platformFee: `₹${parseFloat(inv.platform_fee || 0).toLocaleString('en-IN')}`,
    tripId: inv.trip_id
  }));
};
