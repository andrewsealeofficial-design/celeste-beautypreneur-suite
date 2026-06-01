import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'student' | 'professional' | 'admin';

export interface User {
  name: string;
  email: string;
  role: UserRole;
}

interface AuthContextType {
  user: User | null;
  selectedRole: UserRole | null;
  setSelectedRole: (role: UserRole) => void;
  login: (email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);

const MOCK_USERS: Record<UserRole, Omit<User, 'email'>> = {
  student: { name: 'Maya Johnson', role: 'student' },
  professional: { name: 'Priya Williams', role: 'professional' },
  admin: { name: 'Celeste Admin', role: 'admin' },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const login = (email: string) => {
    const role = selectedRole ?? 'student';
    setUser({ ...MOCK_USERS[role], email: email || 'demo@cba.com' });
  };

  const logout = () => {
    setUser(null);
    setSelectedRole(null);
  };

  return (
    <AuthContext.Provider value={{ user, selectedRole, setSelectedRole, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
