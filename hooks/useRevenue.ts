import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/auth';

export function useRevenue(month?: string) {
  const { user } = useAuth();
  const currentMonth = month ?? new Date().toISOString().slice(0, 7); // 'YYYY-MM'

  return useQuery({
    queryKey: ['revenue', user?.id, currentMonth],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('revenue_entries')
        .select('*')
        .eq('user_id', user!.id)
        .gte('entry_date', `${currentMonth}-01`)
        .lte('entry_date', `${currentMonth}-31`)
        .order('entry_date', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && !user.id.startsWith('demo'),
  });
}

export function useAddRevenue() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ description, amount, date }: {
      description: string; amount: number; date?: string;
    }) => {
      const { data, error } = await supabase
        .from('revenue_entries')
        .insert({
          user_id: user!.id,
          service_description: description,
          amount,
          entry_date: date ?? new Date().toISOString().split('T')[0],
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['revenue', user?.id] });
    },
  });
}

export function useDeleteRevenue() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (entryId: string) => {
      const { error } = await supabase
        .from('revenue_entries')
        .delete()
        .eq('id', entryId)
        .eq('user_id', user!.id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['revenue', user?.id] });
    },
  });
}
