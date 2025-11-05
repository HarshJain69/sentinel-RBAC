
"use client";

import React, { createContext, useContext } from 'react';
import { SessionPayload } from '@/lib/auth';
import { can as rbacCan, Role } from '@/lib/permissions';
import type { IPost } from '@/lib/models/post.model';

interface AuthContextType {
  session: SessionPayload | null;
  isAuthenticated: boolean;
  can: (action: any, context?: { post?: IPost, userId?: string }) => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export default function AuthProvider({
  children,
  session,
}: {
  children: React.ReactNode;
  session: SessionPayload | null;
}) {
  const isAuthenticated = !!session;

  const can = (action: any, context?: { post?: IPost, userId?: string }) => {
    if (!session) return false;
    return rbacCan(session.role as Role).do(action, { ...context, userId: session.userId });
  };
  
  return (
    <AuthContext.Provider value={{ session, isAuthenticated, can }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
