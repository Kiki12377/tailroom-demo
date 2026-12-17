// TailRoom 演示版登录：任意用户名/密码即可进入，不连接任何账号系统。
import React, { createContext, useContext, useState } from 'react';
import type { Profile } from '@/types/types';

export interface DemoUser { id: string; email: string; username: string }
interface AuthContextType {
  user: DemoUser | null;
  profile: Profile | null;
  session: null;
  loading: boolean;
  signIn: (username: string, password: string) => Promise<void>;
  signUp: (username: string, password: string, displayName?: string) => Promise<void>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const now = new Date().toISOString();
const makeUser = (username: string, displayName?: string): { user: DemoUser; profile: Profile } => ({
  user: { id: 'demo-user', email: `${username}@tailroom.local`, username },
  profile: { id: 'demo-user', username, display_name: displayName || '演示守护者', bio: 'TailRoom 演示账号', role: 'admin', created_at: now, updated_at: now },
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initial = makeUser('demo_guardian');
  const [user, setUser] = useState<DemoUser | null>(initial.user);
  const [profile, setProfile] = useState<Profile | null>(initial.profile);

  const signIn = async (username: string, _password: string) => {
    const u = makeUser(username || 'demo_guardian'); setUser(u.user); setProfile(u.profile);
  };
  const signUp = async (username: string, _password: string, displayName?: string) => {
    const u = makeUser(username || 'demo_guardian', displayName); setUser(u.user); setProfile(u.profile);
  };
  const signOut = async () => { setUser(null); setProfile(null); };
  const refreshProfile = async () => {};

  return (
    <AuthContext.Provider value={{ user, profile, session: null, loading: false, signIn, signUp, signOut, refreshProfile, isAdmin: profile?.role === 'admin' }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
