import { useEffect, useRef } from 'react';
import { supabase, isSupabaseConfigured } from '../lib/supabase';

let channelSeq = 0;

/**
 * Subscribes to Supabase Realtime postgres_changes on a given table.
 * Fires `onChange` whenever rows are inserted, updated, or deleted.
 */
export function useRealtimeTable(
  table: string,
  onChange: () => void,
  filter?: string
) {
  const onChangeRef = useRef(onChange);
  onChangeRef.current = onChange;

  useEffect(() => {
    if (!isSupabaseConfigured) return;

    channelSeq += 1;
    const channelName = `realtime:${table}:${channelSeq}`;
    let channel: ReturnType<typeof supabase.channel> | null = null;

    try {
      channel = supabase
        .channel(channelName)
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table,
            ...(filter ? { filter } : {}),
          },
          () => {
            onChangeRef.current();
          }
        )
        .subscribe();
    } catch (err) {
      console.warn(`Realtime subscription skipped for ${table}:`, err);
    }

    return () => {
      if (channel) {
        try {
          supabase.removeChannel(channel);
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, [table, filter]);
}
