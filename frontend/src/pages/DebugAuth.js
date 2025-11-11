import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const DebugAuth = () => {
  const { user, isAuthenticated, isAdmin, isInstitute, loading } = useAuth();

  // Local state for simulating role changes
  const [mockUser, setMockUser] = useState(null);

  const setAdmin = () => {
    const adminUser = {
      id: '1',
      name: 'System Administrator',
      email: 'admin@edulist.com',
      phone: '1234567890',
      role: 'admin'
    };
    setMockUser(adminUser);
  };

  const setInstitute = () => {
    const instituteUser = {
      id: '2',
      name: 'Test Institute',
      email: 'institute@edulist.com',
      phone: '9876543210',
      role: 'institute'
    };
    setMockUser(instituteUser);
  };

  const setUser = () => {
    const normalUser = {
      id: '3',
      name: 'Test User',
      email: 'user@edulist.com',
      phone: '1122334455',
      role: 'user'
    };
    setMockUser(normalUser);
  };

  const logout = () => {
    // Still clears real auth info for safety
    localStorage.removeItem('edulist_user');
    localStorage.removeItem('edulist_token');
    window.location.reload();
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  // Use mockUser if set, otherwise real user
  const displayUser = mockUser || user;

  return (
    <div style={{ padding: '2rem', fontFamily: 'Arial, sans-serif' }}>
      <h1>Authentication Debug Page (Production-Safe)</h1>
      
      <div style={{ marginBottom: '2rem', padding: '1rem', background: '#f5f5f5', borderRadius: '8px' }}>
        <h2>Current Auth State:</h2>
        <pre>
          {JSON.stringify({
            isAuthenticated,
            isAdmin,
            isInstitute,
            user: displayUser
          }, null, 2)}
        </pre>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2>Quick Set Role (Simulation Only):</h2>
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
          <button onClick={setAdmin} style={{ padding: '0.5rem 1rem', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }}>
            Set as Admin
          </button>
          <button onClick={setInstitute} style={{ padding: '0.5rem 1rem', background: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }}>
            Set as Institute
          </button>
          <button onClick={setUser} style={{ padding: '0.5rem 1rem', background: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
            Set as User
          </button>
          <button onClick={logout} style={{ padding: '0.5rem 1rem', background: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <h2>Test Links:</h2>
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <a href="/admin/dashboard" style={{ padding: '0.5rem 1rem', background: '#dc3545', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
            Go to Admin Panel
          </a>
          <a href="/institute/dashboard" style={{ padding: '0.5rem 1rem', background: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
            Go to Institute Dashboard
          </a>
          <a href="/user/dashboard" style={{ padding: '0.5rem 1rem', background: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
            Go to User Dashboard
          </a>
          <a href="/" style={{ padding: '0.5rem 1rem', background: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '4px' }}>
            Go to Home
          </a>
        </div>
      </div>

      <div>
        <h2>LocalStorage Contents:</h2>
        <pre>
          {JSON.stringify({
            edulist_user: localStorage.getItem('edulist_user'),
            edulist_token: localStorage.getItem('edulist_token')
          }, null, 2)}
        </pre>
      </div>
    </div>
  );
};

export default DebugAuth;
