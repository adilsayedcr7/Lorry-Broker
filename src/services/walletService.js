import { supabase } from '../lib/supabaseClient';

/**
 * Fetch wallets filtered by entity type.
 * @param {string} entityType - 'company' | 'transporter' | 'driver' | 'all'
 * @param {Object} filters - { search, bankStatus, kycStatus, accountStatus }
 */
export async function getWallets(entityType = 'all', filters = {}) {
  let query = supabase
    .from('wallets')
    .select('*')
    .order('balance', { ascending: false });

  if (entityType !== 'all') {
    query = query.eq('entity_type', entityType);
  }
  if (filters.bankStatus && filters.bankStatus !== 'All') {
    query = query.eq('bank_status', filters.bankStatus);
  }
  if (filters.kycStatus && filters.kycStatus !== 'All') {
    query = query.eq('kyc_status', filters.kycStatus);
  }
  if (filters.accountStatus && filters.accountStatus !== 'All') {
    query = query.eq('account_status', filters.accountStatus);
  }
  if (filters.search) {
    const s = `%${filters.search}%`;
    query = query.or(`entity_name.ilike.${s},entity_id.ilike.${s},bank_account.ilike.${s}`);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

/**
 * Get aggregate escrow and payout summary across all wallets.
 */
export async function getWalletSummary() {
  const { data, error } = await supabase
    .from('wallets')
    .select('balance, escrow, pending_payout, total_credits, total_debits, total_refunds, total_fees, entity_type');
  if (error) throw error;

  const summary = {
    totalBalance: 0,
    totalEscrow: 0,
    totalPendingPayout: 0,
    totalCredits: 0,
    totalDebits: 0,
    totalRefunds: 0,
    totalFees: 0,
    byType: { company: 0, transporter: 0, driver: 0 },
  };

  data.forEach((w) => {
    summary.totalBalance += Number(w.balance) || 0;
    summary.totalEscrow += Number(w.escrow) || 0;
    summary.totalPendingPayout += Number(w.pending_payout) || 0;
    summary.totalCredits += Number(w.total_credits) || 0;
    summary.totalDebits += Number(w.total_debits) || 0;
    summary.totalRefunds += Number(w.total_refunds) || 0;
    summary.totalFees += Number(w.total_fees) || 0;
    if (w.entity_type && summary.byType[w.entity_type] !== undefined) {
      summary.byType[w.entity_type] += Number(w.balance) || 0;
    }
  });

  return summary;
}

/**
 * Get a single wallet by entity ID.
 */
export async function getWalletByEntity(entityId) {
  const { data, error } = await supabase
    .from('wallets')
    .select('*')
    .eq('entity_id', entityId)
    .single();
  if (error) throw error;
  return data;
}

/**
 * Alias: fetch wallets by entity type for FinanceWalletsView.
 */
export async function getWalletsByType(entityType) {
  return getWallets(entityType);
}

/**
 * Alias: return KPI stats for FinanceWalletsView top cards.
 */
export async function getWalletStats() {
  const s = await getWalletSummary();
  return {
    totalEscrow: s.totalEscrow,
    totalInTransit: s.totalEscrow, // escrow held against active trips
    totalPendingPayouts: s.totalPendingPayout,
  };
}
