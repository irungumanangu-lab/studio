'use client';
import type { User } from '@/lib/data';
import { guestUser, sampleUser } from '@/lib/data';
import React, { createContext, useContext, useState, useCallback } from 'react';

type AuthContextType = {
  user: User;
  login: () => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User>(guestUser);

  const login = useCallback(() => {
    setUser(sampleUser);
  }, []);

  const logout = useCallback(() => {
    setUser(guestUser);
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
