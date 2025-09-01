'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';
import { Event } from '@/types/database';

export function useEventSubscription(eventId: string) {
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true);
        const { data, error: fetchError } = await supabase
          .from('events')
          .select('*')
          .eq('id', eventId)
          .single();

        if (fetchError) {
          throw fetchError;
        }

        setEvent(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch event');
      } finally {
        setLoading(false);
      }
    };

    fetchEvent();

    // Subscribe to changes for this specific event
    const channel = supabase
      .channel(`event-${eventId}`)
      .on(
        'postgres_changes',
        {
          event: 'UPDATE',
          schema: 'public',
          table: 'events',
          filter: `id=eq.${eventId}`,
        },
        (payload) => {
          setEvent(payload.new as Event);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [eventId]);

  const isSoldOut = event ? event.available_tickets <= 0 : false;
  const isExpired = event ? new Date(event.date) < new Date() : false;
  const canPurchase = event ? !isSoldOut && !isExpired && event.is_active : false;

  return {
    event,
    loading,
    error,
    isSoldOut,
    isExpired,
    canPurchase,
  };
}
