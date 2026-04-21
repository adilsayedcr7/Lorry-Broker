import { supabase } from '../lib/supabaseClient';

export const getAddressesByEntity = async (entityType, entityId) => {
  const { data, error } = await supabase
    .from('address_book')
    .select('*')
    .eq('entity_type', entityType)
    .eq('entity_id', entityId)
    .order('created_at', { ascending: false });

  if (error) throw error;

  return data.map(a => ({
    id: a.id,
    nick: a.nickname,
    addr: a.address,
    type: a.type,
    contact: a.contact_person || '—',
    phone: a.phone || '—',
    date: new Date(a.created_at).toLocaleDateString()
  }));
};
