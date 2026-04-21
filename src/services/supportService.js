import { supabase } from '../lib/supabaseClient';

/* DISPUTES */

/**
 * Global fetcher for all disputes.
 */
export const getDisputes = async () => {
  try {
    const { data, error } = await supabase
      .from('disputes')
      .select('*, trips(id, company_id, transporter_id, driver_id)')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return (data || []).map(d => ({
      id: d.id,
      tripId: d.trip_id,
      category: d.category,
      description: d.description,
      status: d.status,
      raisedOn: d.created_at ? new Date(d.created_at).toLocaleDateString('en-GB') : '—',
      resolution: d.outcome || '—',
      hasEvidence: d.has_evidence
    }));
  } catch (err) {
    console.error('Error fetching disputes:', err);
    return [];
  }
};

export const getDisputesByEntity = async (entityType, entityId) => {
  try {
    const { data, error } = await supabase
      .from('disputes')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(d => ({
      id: d.id,
      tripId: d.trip_id,
      category: d.category,
      description: d.description,
      status: d.status,
      raisedOn: d.created_at ? new Date(d.created_at).toLocaleDateString('en-GB') : '—',
      resolution: d.outcome || '—',
      hasEvidence: d.has_evidence
    }));
  } catch (err) {
    console.error('Error fetching disputes by entity:', err);
    return [];
  }
};

/* TICKETS */

/**
 * Global fetcher for all tickets.
 */
export const getTickets = async () => {
  try {
    const { data: ticketsData, error } = await supabase
      .from('tickets')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    // Collect all unique entity IDs to fetch caller info
    const entityIds = [...new Set((ticketsData || []).map(t => t.entity_id))];

    // Fetch companies, transporters, and drivers in parallel
    const [compRes, transRes, drivRes] = await Promise.all([
      supabase.from('companies').select('id, name, phone').in('id', entityIds),
      supabase.from('transporters').select('id, name, phone').in('id', entityIds),
      supabase.from('drivers').select('id, name, phone').in('id', entityIds)
    ]);

    // Build a lookup map O(1) for caller info
    const callerMap = {};
    const addEntities = (arr) => arr?.forEach(e => callerMap[e.id] = { name: e.name, phone: e.phone });
    addEntities(compRes.data);
    addEntities(transRes.data);
    addEntities(drivRes.data);

    return (ticketsData || []).map(t => {
      const caller = callerMap[t.entity_id] || {};
      const callerName = caller.name || '—';
      const callerPhone = caller.phone || null;

      // Capitalise entity_type for tab filtering ('transporter' → 'Transporter')
      const entityType = t.entity_type
        ? t.entity_type.charAt(0).toUpperCase() + t.entity_type.slice(1)
        : 'Others';

      return {
        id: t.id,
        type: t.type,
        subject: t.subject,
        status: t.status,
        priority: t.priority,
        entityId: t.entity_id,
        entityType,
        callerName,
        callerPhone,
        created: t.created_at ? new Date(t.created_at).toLocaleDateString('en-GB') : '—',
        updated: t.updated_at ? new Date(t.updated_at).toLocaleDateString('en-GB') : '—',
        createdOn: t.created_at ? new Date(t.created_at).toLocaleString('en-GB') : '—',
        createdDate: t.created_at ? new Date(t.created_at) : new Date(),
        createdMonth: t.created_at ? new Date(t.created_at).toLocaleString('en-US', { month: 'short' }) : '—',
        tripId: t.trip_id,
        amount: t.amount ? `₹${parseFloat(t.amount).toLocaleString('en-IN')}` : null,
        assignedGroup: t.assigned_group || 'Support',
        assignedTo: t.assigned_to || 'Unassigned',
        role: entityType,
      };
    });
  } catch (err) {
    console.error('Error fetching tickets:', err);
    return [];
  }
};

export const getTicketsByEntity = async (entityType, entityId) => {
  try {
    const { data, error } = await supabase
      .from('tickets')
      .select('*')
      .eq('entity_type', entityType)
      .eq('entity_id', entityId)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(t => ({
      id: t.id,
      type: t.type,
      subject: t.subject,
      status: t.status,
      priority: t.priority,
      created: t.created_at ? new Date(t.created_at).toLocaleDateString('en-GB') : '—',
      updated: t.updated_at ? new Date(t.updated_at).toLocaleDateString('en-GB') : '—',
      tripId: t.trip_id,
      amount: t.amount ? `₹${parseFloat(t.amount).toLocaleString('en-IN')}` : null
    }));
  } catch (err) {
    console.error('Error fetching tickets by entity:', err);
    return [];
  }
};
