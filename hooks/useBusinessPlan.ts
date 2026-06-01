import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/auth';

const DEFAULT_SECTIONS = [
  'Executive Summary',
  'Business Description',
  'Market Research',
  'Services & Pricing',
  'Marketing Strategy',
  'Operations Plan',
  'Financial Projections',
  'Goals & Milestones',
];

export function useBusinessPlan() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['business_plan', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('business_plan_sections')
        .select('*')
        .eq('user_id', user!.id)
        .order('section_name');
      if (error) throw error;

      // Merge DB rows with default section list so all 8 sections always appear
      return DEFAULT_SECTIONS.map(name => {
        const existing = data?.find(s => s.section_name === name);
        return existing ?? { section_name: name, content: null, is_complete: false };
      });
    },
    enabled: !!user?.id && !user.id.startsWith('demo'),
  });
}

export function useUpdatePlanSection() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ sectionName, content, isComplete }: {
      sectionName: string; content: string; isComplete: boolean;
    }) => {
      const { data, error } = await supabase
        .from('business_plan_sections')
        .upsert({
          user_id: user!.id,
          section_name: sectionName,
          content,
          is_complete: isComplete,
          updated_at: new Date().toISOString(),
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    // Optimistic update — show change instantly, sync in background
    onMutate: async ({ sectionName, isComplete }) => {
      await qc.cancelQueries({ queryKey: ['business_plan', user?.id] });
      const previous = qc.getQueryData(['business_plan', user?.id]);
      qc.setQueryData(['business_plan', user?.id], (old: any[]) =>
        old?.map(s => s.section_name === sectionName ? { ...s, is_complete: isComplete } : s)
      );
      return { previous };
    },
    onError: (_err, _vars, context) => {
      qc.setQueryData(['business_plan', user?.id], context?.previous);
    },
    onSettled: () => {
      qc.invalidateQueries({ queryKey: ['business_plan', user?.id] });
      qc.invalidateQueries({ queryKey: ['profile', user?.id] }); // Score may update
    },
  });
}
