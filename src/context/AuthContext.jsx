import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

const STORAGE_KEY = 'netflix_user';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed?.email) setUser(parsed);
      } catch (_) {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
    setIsReady(true);
  }, []);

  const login = (email, password) => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return { success: false, error: 'No account found. Please sign up.' };
    try {
      const parsed = JSON.parse(stored);
      if (parsed.email !== email) return { success: false, error: 'Invalid email or password.' };
      if (parsed.password !== password) return { success: false, error: 'Invalid email or password.' };
      setUser(parsed);
      return { success: true };
    } catch (_) {
      return { success: false, error: 'Invalid credentials.' };
    }
  };

  const signup = (email, password, name) => {
    const userData = { email, password, name: name || email.split('@')[0] };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    setUser(userData);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = { user, isReady, login, signup, logout, isAuthenticated: !!user };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
