import React, { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data
    const storedUser = localStorage.getItem('edulist_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user:', error);
        localStorage.removeItem('edulist_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      console.log('Login attempt for:', email);
      
      // Mock login - determine role based on email
      let role = 'user';
      let name = 'Test User';
      
      if (email.includes('admin')) {
        role = 'admin';
        name = 'System Administrator';
      } else if (email.includes('institute')) {
        role = 'institute';
        name = 'Test Institute';
      }

      const mockUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        phone: '1234567890',
        role: role
      };

      console.log('Setting user with role:', role);
      
      localStorage.setItem('edulist_user', JSON.stringify(mockUser));
      localStorage.setItem('edulist_token', 'mock-jwt-token');
      setUser(mockUser);

      return { success: true, user: mockUser };
    } catch (error) {
      console.error('Login error:', error);
      return { 
        success: false, 
        error: 'Login failed. Please try again.' 
      };
    }
  };

  const register = async (userData) => {
    try {
      const mockUser = {
        id: Date.now().toString(),
        name: userData.name,
        email: userData.email,
        phone: userData.phone,
        role: userData.role || 'user'
      };

      localStorage.setItem('edulist_user', JSON.stringify(mockUser));
      localStorage.setItem('edulist_token', 'mock-jwt-token');
      setUser(mockUser);

      return { success: true, user: mockUser };
    } catch (error) {
      return { 
        success: false, 
        error: 'Registration failed. Please try again.' 
      };
    }
  };

  const logout = () => {
    localStorage.removeItem('edulist_user');
    localStorage.removeItem('edulist_token');
    setUser(null);
    window.location.href = '/';
  };

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user,
    isInstitute: user?.role === 'institute',
    isAdmin: user?.role === 'admin'
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};