'use client';

import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { Event } from '@/types/database';

export function useTickets() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEvents = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const { data, error: fetchError } = await supabase
        .from('events')
        .select('*')
        .eq('is_active', true)
        .gte('date', new Date().toISOString())
        .order('date', { ascending: true });

      if (fetchError) {
        throw fetchError;
      }

      setEvents(data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch events');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEvents();

    // Subscribe to real-time changes
    const channel = supabase
      .channel('events-changes')
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'events',
        },
        (payload) => {
          if (payload.eventType === 'INSERT') {
            const newEvent = payload.new as Event;
            if (newEvent.is_active && new Date(newEvent.date) >= new Date()) {
              setEvents((prev) => [...prev, newEvent].sort(
                (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
              ));
            }
          } else if (payload.eventType === 'UPDATE') {
            const updatedEvent = payload.new as Event;
            setEvents((prev) =>
              prev.map((event) =>
                event.id === updatedEvent.id ? updatedEvent : event
              ).filter((event) => event.is_active && new Date(event.date) >= new Date())
            );
          } else if (payload.eventType === 'DELETE') {
            const deletedEvent = payload.old as Event;
            setEvents((prev) =>
              prev.filter((event) => event.id !== deletedEvent.id)
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [fetchEvents]);

  const getAvailableTickets = useCallback((eventId: string) => {
    const event = events.find((e) => e.id === eventId);
    return event ? event.available_tickets : 0;
  }, [events]);

  return {
    events,
    loading,
    error,
    refetch: fetchEvents,
    getAvailableTickets,
  };
}
