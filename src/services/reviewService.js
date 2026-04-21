import { supabase } from '../lib/supabaseClient';

export const getReviewsByEntity = async (entityId) => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .or(`reviewer_id.eq.${entityId},reviewee_id.eq.${entityId}`)
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(r => ({
      id: r.id,
      tripId: r.trip_id,
      rating: r.rating,
      comment: r.comment,
      status: r.status,
      date: r.created_at ? new Date(r.created_at).toLocaleDateString() : '—'
    }));
  } catch (err) {
    console.error('Error fetching reviews by entity:', err);
    return [];
  }
};

export const getAllReviews = async () => {
  try {
    const { data, error } = await supabase
      .from('reviews')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return (data || []).map(r => ({
      id: r.id,
      tripId: r.trip_id,
      rating: r.rating,
      feedback: r.comment,
      status: r.status,
      reviewerId: r.reviewer_id,
      revieweeId: r.reviewee_id,
      date: r.created_at ? new Date(r.created_at).toLocaleDateString() : '—'
    }));
  } catch (err) {
    console.error('Error fetching all reviews:', err);
    return [];
  }
};
