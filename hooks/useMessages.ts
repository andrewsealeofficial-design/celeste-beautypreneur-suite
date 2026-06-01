import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/auth';

export function useMessages() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['messages', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('messages')
        .select('*')
        .eq('recipient_id', user!.id)
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && !user.id.startsWith('demo'),
    refetchInterval: 1000 * 30, // Poll every 30s for new messages
  });
}

export function useMarkMessageRead() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async (messageId: string) => {
      const { error } = await supabase
        .from('messages')
        .update({ is_read: true })
        .eq('id', messageId)
        .eq('recipient_id', user!.id);
      if (error) throw error;
    },
    // Optimistic update — mark as read instantly in UI
    onMutate: async (messageId) => {
      await qc.cancelQueries({ queryKey: ['messages', user?.id] });
      const previous = qc.getQueryData(['messages', user?.id]);
      qc.setQueryData(['messages', user?.id], (old: any[]) =>
        old?.map(m => m.id === messageId ? { ...m, is_read: true } : m)
      );
      return { previous };
    },
    onError: (_err, _vars, ctx) => {
      qc.setQueryData(['messages', user?.id], ctx?.previous);
    },
  });
}

export function useSendMessage() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ recipientId, content }: { recipientId: string; content: string }) => {
      const { data, error } = await supabase
        .from('messages')
        .insert({
          sender_id: user!.id,
          recipient_id: recipientId,
          sender_name: user!.full_name,
          sender_role: user!.role,
          content,
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['messages'] });
    },
  });
}
