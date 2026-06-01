import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '../lib/supabase';
import { useAuth } from '../context/auth';

export function useCourses() {
  return useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('courses')
        .select('*, lessons(id, title, duration_minutes, order_index, is_lesson_of_day)')
        .eq('is_active', true)
        .order('created_at');
      if (error) throw error;
      return data;
    },
    staleTime: 1000 * 60 * 30, // Courses rarely change — cache for 30 min
  });
}

export function useCourseProgress() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['progress', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('user_progress')
        .select('course_id, lesson_id, completed, completed_at')
        .eq('user_id', user!.id)
        .eq('completed', true);
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && !user.id.startsWith('demo'),
  });
}

export function useLessonOfDay() {
  return useQuery({
    queryKey: ['lesson_of_day'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('lessons')
        .select('*, courses(title, category)')
        .eq('is_lesson_of_day', true)
        .limit(1)
        .single();
      if (error) throw error;
      return data;
    },
    staleTime: 1000 * 60 * 60 * 12, // Lesson of the day changes once daily
  });
}

export function useCompleteLesson() {
  const { user } = useAuth();
  const qc = useQueryClient();

  return useMutation({
    mutationFn: async ({ courseId, lessonId }: { courseId: string; lessonId: string }) => {
      const { data, error } = await supabase
        .from('user_progress')
        .upsert({
          user_id: user!.id,
          course_id: courseId,
          lesson_id: lessonId,
          completed: true,
          completed_at: new Date().toISOString(),
        })
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['progress', user?.id] });
    },
  });
}

export function useExamReadiness() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['exam_readiness', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('exam_readiness')
        .select('topic_name, score')
        .eq('user_id', user!.id)
        .order('score', { ascending: false });
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && !user.id.startsWith('demo'),
  });
}

export function useAttendance() {
  const { user } = useAuth();
  return useQuery({
    queryKey: ['attendance', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('attendance')
        .select('class_name, class_date, status')
        .eq('user_id', user!.id)
        .order('class_date', { ascending: false })
        .limit(20);
      if (error) throw error;
      return data;
    },
    enabled: !!user?.id && !user.id.startsWith('demo'),
  });
}
