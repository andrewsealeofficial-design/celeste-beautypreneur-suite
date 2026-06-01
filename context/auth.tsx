import React, { createContext, useContext, useState, useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { queryClient } from '../lib/queryClient';

export type UserRole = 'student' | 'professional' | 'staff' | 'admin';

export interface User {
  id: string;
  email: string;
  full_name: string;
  display_name: string;
  role: UserRole;
  bio: string | null;
  location: string | null;
  avatar_url: string | null;
  streak_count: number;
  beautypreneur_score: number;
  exam_date: string | null;
  last_check_in: string | null;
  onboarding_complete: boolean;
  approved: boolean;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  selectedRole: UserRole | null;
  loading: boolean;
  setSelectedRole: (role: UserRole) => void;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string, role: UserRole) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

const DEMO_USERS: Record<UserRole, User> = {
  student: {
    id: 'demo-student', email: 'student@cba.com', full_name: 'Maya Johnson', display_name: 'Maya',
    role: 'student', bio: null, location: null, avatar_url: null,
    streak_count: 7, beautypreneur_score: 0, exam_date: null, last_check_in: null,
    onboarding_complete: true, approved: true,
  },
  professional: {
    id: 'demo-pro', email: 'pro@cba.com', full_name: 'Priya Williams', display_name: 'Priya',
    role: 'professional', bio: null, location: null, avatar_url: null,
    streak_count: 4, beautypreneur_score: 72, exam_date: null, last_check_in: null,
    onboarding_complete: true, approved: true,
  },
  staff: {
    id: 'demo-staff', email: 'staff@cba.com', full_name: 'James Chen', display_name: 'James',
    role: 'staff', bio: null, location: null, avatar_url: null,
    streak_count: 0, beautypreneur_score: 0, exam_date: null, last_check_in: null,
    onboarding_complete: true, approved: true,
  },
  admin: {
    id: 'demo-admin', email: 'admin@cba.com', full_name: 'Celeste Admin', display_name: 'Admin',
    role: 'admin', bio: null, location: null, avatar_url: null,
    streak_count: 0, beautypreneur_score: 0, exam_date: null, last_check_in: null,
    onboarding_complete: true, approved: true,
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        setSession(session);
        if (session) {
          await fetchProfile(session.user.id);
        } else {
          setUser(null);
          setLoading(false);
          queryClient.clear();
        }
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const fetchProfile = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .single();

      if (error) {
        console.error('[Auth] Profile fetch error:', error.message);
        setLoading(false);
        return;
      }

      if (data) {
        setUser(data as User);
      }
    } catch (err) {
      console.error('[Auth] Unexpected profile fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      const role = selectedRole ?? 'student';
      setUser({ ...DEMO_USERS[role], email });
      return { error: null };
    }

    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      return { error: error?.message ?? null };
    } catch (err) {
      console.error('[Auth] Sign in error:', err);
      return { error: 'Sign in failed. Please try again.' };
    }
  };

  const signUp = async (email: string, password: string, fullName: string, role: UserRole) => {
    if (!isSupabaseConfigured) {
      const user = { ...DEMO_USERS[role], email, full_name: fullName };
      setUser(user);
      return { error: null };
    }

    try {
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: { full_name: fullName, role, display_name: fullName.split(' ')[0] },
        },
      });
      return { error: error?.message ?? null };
    } catch (err) {
      console.error('[Auth] Sign up error:', err);
      return { error: 'Sign up failed. Please try again.' };
    }
  };

  const logout = async () => {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut();
    }
    setUser(null);
    setSession(null);
    setSelectedRole(null);
    queryClient.clear();
  };

  const refreshProfile = async () => {
    if (session?.user) {
      await fetchProfile(session.user.id);
    }
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (!user) return;
    if (!isSupabaseConfigured || user.id.startsWith('demo')) {
      setUser({ ...user, ...updates });
      return;
    }

    try {
      await supabase.from('profiles').update(updates).eq('id', user.id);
      setUser({ ...user, ...updates });
    } catch (err) {
      console.error('[Auth] Profile update error:', err);
    }
  };

  return (
    <AuthContext.Provider value={{
      user, session, selectedRole, loading,
      setSelectedRole, signIn, signUp, logout, refreshProfile, updateProfile,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
