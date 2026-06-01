import React, { createContext, useContext, useState, useEffect } from 'react';
import { Session } from '@supabase/supabase-js';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { queryClient } from '../lib/queryClient';

export type UserRole = 'student' | 'professional' | 'admin';

export interface User {
  id: string;
  email: string;
  full_name: string;
  role: UserRole;
  streak_count: number;
  beautypreneur_score: number;
  exam_date: string | null;
  last_check_in: string | null;
}

interface AuthContextType {
  user: User | null;
  session: Session | null;
  selectedRole: UserRole | null;
  loading: boolean;
  setSelectedRole: (role: UserRole) => void;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string, fullName: string) => Promise<{ error: string | null }>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// Mock users for demo mode (no Supabase credentials)
const DEMO_USERS: Record<UserRole, User> = {
  student: {
    id: 'demo-student', email: 'student@cba.com', full_name: 'Maya Johnson',
    role: 'student', streak_count: 7, beautypreneur_score: 0, exam_date: null, last_check_in: null,
  },
  professional: {
    id: 'demo-pro', email: 'pro@cba.com', full_name: 'Priya Williams',
    role: 'professional', streak_count: 4, beautypreneur_score: 72, exam_date: null, last_check_in: null,
  },
  admin: {
    id: 'demo-admin', email: 'admin@cba.com', full_name: 'Celeste Admin',
    role: 'admin', streak_count: 0, beautypreneur_score: 0, exam_date: null, last_check_in: null,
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

    // Check for existing session on app start
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      if (session) {
        fetchProfile(session.user.id);
      } else {
        setLoading(false);
      }
    });

    // Listen for sign in / sign out / token refresh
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
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (data && !error) {
      setUser(data as User);
    }
    setLoading(false);
  };

  const signIn = async (email: string, password: string) => {
    // Demo mode: no Supabase credentials yet
    if (!isSupabaseConfigured) {
      const role = selectedRole ?? 'student';
      setUser({ ...DEMO_USERS[role], email: email || DEMO_USERS[role].email });
      return { error: null };
    }

    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error?.message ?? null };
  };

  const signUp = async (email: string, password: string, fullName: string) => {
    if (!isSupabaseConfigured) {
      return { error: 'Supabase is not configured yet.' };
    }

    const role = selectedRole ?? 'student';
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: fullName, role },
      },
    });
    return { error: error?.message ?? null };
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

  return (
    <AuthContext.Provider value={{
      user, session, selectedRole, loading,
      setSelectedRole, signIn, signUp, logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
