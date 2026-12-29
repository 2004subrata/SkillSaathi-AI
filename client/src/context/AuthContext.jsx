import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    restoreSession();
  }, []);

  // Restore session from HttpOnly cookie on mount via backend me endpoint
  const restoreSession = async () => {
    try {
      const res = await axios.get('/api/v1/auth/me', {
        withCredentials: true
      });
      setUser(res.data.user);
      setStatus('authenticated');
    } catch (error) {
      setStatus('idle');
    }
  };

  const login = async (email, password) => {
    const res = await axios.post('/api/v1/auth/login', { email, password }, {
      withCredentials: true
    });
    setUser(res.data.user);
    setStatus('authenticated');
  };

  const register = async (userData) => {
    const res = await axios.post('/api/v1/auth/register', userData, {
      withCredentials: true
    });
    setUser(res.data.user);
    setStatus('authenticated');
  };

  const logout = () => {
    axios.post('/api/v1/auth/logout', {}, {
      withCredentials: true
    });
    setUser(null);
    setStatus('idle');
  };

  return (
    <AuthContext.Provider value={{ user, status, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);