// ============================================
// LOCAL AUTH CONTEXT
// For demo purposes - works without Supabase
// ============================================

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (email: string, password: string, name: string) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const USERS_KEY = 'ai_factory_users';
const CURRENT_USER_KEY = 'ai_factory_current_user';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const getUsers = (): User[] => {
    const data = localStorage.getItem(USERS_KEY);
    return data ? JSON.parse(data) : [];
  };

  const saveUser = (newUser: User) => {
    const users = getUsers();
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const signIn = async (email: string, password: string) => {
    const users = getUsers();
    const foundUser = users.find(u => u.email === email);
    
    if (!foundUser) {
      return { error: new Error('المستخدم غير موجود') };
    }
    
    // In production, compare hashed passwords
    const savedPassword = localStorage.getItem(`password_${foundUser.id}`);
    if (savedPassword !== password) {
      return { error: new Error('كلمة المرور غير صحيحة') };
    }
    
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(foundUser));
    setUser(foundUser);
    return { error: null };
  };

  const signUp = async (email: string, password: string, name: string) => {
    const users = getUsers();
    
    if (users.find(u => u.email === email)) {
      return { error: new Error('البريد الإلكتروني مستخدم بالفعل') };
    }

    const newUser: User = {
      id: crypto.randomUUID(),
      email,
      name,
      createdAt: new Date().toISOString()
    };

    saveUser(newUser);
    localStorage.setItem(`password_${newUser.id}`, password);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(newUser));
    setUser(newUser);
    
    return { error: null };
  };

  const signOut = async () => {
    localStorage.removeItem(CURRENT_USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
