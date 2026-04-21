import { supabase } from '../lib/supabaseClient';

export const getRewardsByEntity = async (entityType, entityId) => {
  const { data, error } = await supabase
    .from('rewards')
    .select('*')
    .eq('entity_id', entityId)
    .eq('entity_type', entityType)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return {
    history: data.map(r => ({
      id: r.id,
      event: r.event,
      points: r.type === 'Credit' ? `+${r.points}` : `-${r.points}`,
      date: new Date(r.created_at).toLocaleDateString(),
      type: r.type
    })),
    summary: {
      current: data.reduce((acc, r) => acc + (r.type === 'Credit' ? r.points : -r.points), 0),
      lifetime: data.filter(r => r.type === 'Credit').reduce((acc, r) => acc + r.points, 0),
      redeemed: data.filter(r => r.type === 'Debit').reduce((acc, r) => acc + r.points, 0)
    }
  };
};
