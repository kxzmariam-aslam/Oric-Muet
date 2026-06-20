import { useState, useEffect, useCallback } from 'react';
import { AuthContext } from './AuthContext';
import { validateEmail } from '../utils/emailValidation';
import { mockUsers } from '../data/mockUsers';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStoredUser = () => {
      try {
        const storedUser = localStorage.getItem('oric_user');
        if (storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);
          setIsAuthenticated(true);
        }
      } catch (error) {
        console.error('Error loading user:', error);
        localStorage.removeItem('oric_user');
      } finally {
        setLoading(false);
      }
    };
    loadStoredUser();
  }, []);

  const login = useCallback((email, password) => {
    if (!validateEmail(email)) {
      return { 
        success: false, 
        message: 'Invalid email domain. Use @students.muet.edu.pk, @faculty.muet.edu.pk, @research.muet.edu.pk, @admin.muet.edu.pk, or @industry.muet.edu.pk' 
      };
    }

    const mockUser = mockUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (mockUser && mockUser.password === password) {
      const userData = {
        id: mockUser.id,
        name: mockUser.name,
        email: mockUser.email,
        role: mockUser.role,
        firstLogin: mockUser.firstLogin || false
      };
      setUser(userData);
      setIsAuthenticated(true);
      localStorage.setItem('oric_user', JSON.stringify(userData));
      return { success: true, user: userData };
    }
    
    return { success: false, message: 'Invalid email or password' };
  }, []);

  // Fixed: Removed the unused parameter
  const changePassword = useCallback(() => {
    if (user) {
      const updatedUser = { ...user, firstLogin: false };
      setUser(updatedUser);
      localStorage.setItem('oric_user', JSON.stringify(updatedUser));
      return true;
    }
    return false;
  }, [user]);

  const logout = useCallback(() => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('oric_user');
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, logout, changePassword }}>
      {children}
    </AuthContext.Provider>
  );
};