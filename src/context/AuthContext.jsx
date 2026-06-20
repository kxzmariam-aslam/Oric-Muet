import { createContext, useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('oric_user');
    if (stored) {
      setUser(JSON.parse(stored));
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  const validateEmail = (email) => {
    const domains = ['@students.muet.edu.pk', '@faculty.muet.edu.pk', '@admin.muet.edu.pk'];
    return domains.some(d => email.includes(d));
  };

  const getRoleFromEmail = (email) => {
    if (email.includes('phd') && email.includes('students')) return 'phd';
    if (email.includes('me') && email.includes('students')) return 'masters';
    if (email.includes('students')) return 'bachelor';
    if (email.includes('faculty')) return 'faculty';
    if (email.includes('admin')) return 'admin';
    return 'student';
  };

  const getRoleName = (role) => {
    const names = {
      bachelor: "Bachelor's Student",
      masters: "Master's Student",
      phd: "PhD Student",
      faculty: "Faculty Member",
      admin: "Administrator"
    };
    return names[role] || 'Student';
  };

  const login = useCallback((email, password, isNewUser = false) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!validateEmail(normalizedEmail)) {
      return {
        success: false,
        message: 'Invalid email! Use @students.muet.edu.pk, @faculty.muet.edu.pk, or @admin.muet.edu.pk',
      };
    }

    const users = JSON.parse(localStorage.getItem('oric_users') || '[]');

    if (isNewUser) {
      const existingUser = users.find((u) => u.email.toLowerCase() === normalizedEmail);
      if (existingUser) {
        return {
          success: false,
          message: 'An account with this email already exists. Please sign in.',
        };
      }

      const role = getRoleFromEmail(normalizedEmail);
      const newUser = {
        id: Date.now(),
        email: normalizedEmail,
        name: normalizedEmail.split('@')[0],
        password,
        role,
        roleName: getRoleName(role),
        firstLogin: true,
      };

      users.push(newUser);
      localStorage.setItem('oric_users', JSON.stringify(users));

      return {
        success: true,
        user: newUser,
        isNewUser: true,
      };
    }

    const userData = users.find((u) => u.email.toLowerCase() === normalizedEmail);

    if (!userData) {
      return {
        success: false,
        message: 'No account found for this email. Please create an account first.',
      };
    }

    if (userData.password !== password) {
      return {
        success: false,
        message: 'Invalid password! Please check your password and try again.',
      };
    }

    const { password: _password, ...userWithoutPassword } = userData;
    setUser(userWithoutPassword);
    setIsAuthenticated(true);
    localStorage.setItem('oric_user', JSON.stringify(userWithoutPassword));
    return { success: true, user: userWithoutPassword };
  }, []);

  const changePassword = useCallback((oldPassword, newPassword) => {
    if (!user) return false;

    const users = JSON.parse(localStorage.getItem('oric_users') || '[]');
    const userIndex = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());

    if (userIndex === -1) {
      toast.error('Account not found');
      return false;
    }

    if (users[userIndex].password !== oldPassword) {
      toast.error('Current password is incorrect');
      return false;
    }

    users[userIndex].password = newPassword;
    users[userIndex].firstLogin = false;
    localStorage.setItem('oric_users', JSON.stringify(users));

    const updatedUser = { ...user, firstLogin: false };
    setUser(updatedUser);
    localStorage.setItem('oric_user', JSON.stringify(updatedUser));
    return true;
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