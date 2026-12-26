import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { AUTH_TOKEN_KEY } from '../services/api';
import { getMyProfile, login as loginRequest } from '../services/authService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const token = sessionStorage.getItem(AUTH_TOKEN_KEY);
    if (!token) {
      setLoading(false);
      return undefined;
    }

    getMyProfile()
      .then((profile) => active && setUser(profile))
      .catch(() => {
        sessionStorage.removeItem(AUTH_TOKEN_KEY);
        if (active) setUser(null);
      })
      .finally(() => active && setLoading(false));

    return () => { active = false; };
  }, []);

  useEffect(() => {
    const handleUnauthorized = () => setUser(null);
    window.addEventListener('sms:unauthorized', handleUnauthorized);
    return () => window.removeEventListener('sms:unauthorized', handleUnauthorized);
  }, []);

  const value = useMemo(() => ({
    user,
    loading,
    isAuthenticated: Boolean(user),
    async login(credentials) {
      const response = await loginRequest(credentials);
      sessionStorage.setItem(AUTH_TOKEN_KEY, response.accessToken);
      setUser(response.user);
      return response.user;
    },
    setUser,
    logout() {
      sessionStorage.removeItem(AUTH_TOKEN_KEY);
      setUser(null);
    },
  }), [user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used inside AuthProvider');
  return context;
}
