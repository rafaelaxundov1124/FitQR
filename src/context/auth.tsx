import { createContext, useContext, useState, ReactNode } from 'react';

export type User = {
  ad: string;
  email: string;
  ceki: number;
  boy: number;
  yas: number;
  cins: 'kisi' | 'qadin';
};

type StoredUser = User & { sifre: string };

type AuthContextType = {
  user: User | null;
  login: (email: string, sifre: string) => boolean;
  register: (data: StoredUser) => void;
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [hesablar, setHesablar] = useState<StoredUser[]>([
    { id: 'test-1', ad: 'Test', email: 'test@gmail.com', sifre: '123456', ceki: 75, boy: 1.75, yas: 25, cins: 'kisi' },
  ]);

  function register(data: StoredUser) {
    setHesablar(prev => [...prev, data]);
    const { sifre: _, ...userData } = data;
    setUser(userData);
  }

  function login(email: string, sifre: string): boolean {
    const tapildi = hesablar.find(h => h.email === email && h.sifre === sifre);
    if (tapildi) {
      const { sifre: _, ...userData } = tapildi;
      setUser(userData);
      return true;
    }
    return false;
  }

  function logout() {
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth AuthProvider içindən istifadə edilməlidir');
  return ctx;
}
