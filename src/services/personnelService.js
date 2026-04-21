import { supabase } from '../lib/supabaseClient';

export const getPersonnelByEntity = async (entityType, entityId) => {
  const { data, error } = await supabase
    .from('personnel')
    .select('*')
    .eq('entity_type', entityType)
    .eq('entity_id', entityId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  
  return data.map(p => ({
    id: p.id,
    name: p.name,
    email: p.email,
    phone: p.phone || '—',
    role: p.role,
    status: p.status,
    lastLogin: p.last_login ? new Date(p.last_login).toLocaleString() : 'Never'
  }));
};

export const addPersonnel = async (userData) => {
  // Mapping camelCase to snake_case for DB
  const dbData = {
    entity_id: userData.entityId,
    entity_type: userData.entityType,
    name: userData.name,
    email: userData.email,
    phone: userData.phone,
    role: userData.role,
    status: userData.status || 'Active'
  };

  const { data, error } = await supabase
    .from('personnel')
    .insert([dbData])
    .select();

  if (error) throw error;
  return data[0];
};

export const updatePersonnel = async (id, userData) => {
  const { data, error } = await supabase
    .from('personnel')
    .update(userData)
    .eq('id', id)
    .select();

  if (error) throw error;
  return data[0];
};

export const removePersonnel = async (id) => {
  const { error } = await supabase
    .from('personnel')
    .delete()
    .eq('id', id);

  if (error) throw error;
  return true;
};
