import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/auth';

export function useStreak() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['streak', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('streak_count, last_check_in')
        .eq('id', user!.id)
        .single();
      if (error) throw error;
      return data as { streak_count: number; last_check_in: string | null };
    },
    enabled: !!user?.id && !user.id.startsWith('demo'),
    // Show cached streak instantly from auth context
    placeholderData: {
      streak_count: user?.streak_count ?? 0,
      last_check_in: user?.last_check_in ?? null,
    },
  });
}

export function useCheckIn() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      const today = new Date().toISOString().split('T')[0];
      const { data, error } = await supabase
        .from('profiles')
        .update({
          last_check_in: today,
          streak_count: (user?.streak_count ?? 0) + 1,
        })
        .eq('id', user!.id)
        .select('streak_count, last_check_in')
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['streak', user?.id] });
      qc.invalidateQueries({ queryKey: ['profile', user?.id] });
    },
  });
}
