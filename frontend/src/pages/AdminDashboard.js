import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminService } from '../services/adminService';
import { toast } from 'react-toastify';

// Admin Components
import AdminOverview from '../components/Dashboard/Admin/Overview';
import InstituteManagement from '../components/Dashboard/Admin/InstituteManagement';
import UserManagement from '../components/Dashboard/Admin/UserManagement';
import ReviewManagement from '../components/Dashboard/Admin/ReviewManagement';
import SystemSettings from '../components/Dashboard/Admin/SystemSettings';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const data = await adminService.getDashboardStats();
      setStats(data);
    } catch (error) {
      toast.error('Failed to load dashboard data');
      // Set mock data on error
      setStats({
        stats: {
          totalUsers: 2,
          totalInstitutes: 30,
          pendingInstitutes: 2,
          totalReviews: 5,
          pendingReviews: 2,
          totalEnquiries: 3
        },
        recentInstitutes: [
          {
            _id: '1',
            name: 'New Science College',
            status: 'pending',
            createdAt: new Date().toISOString()
          },
          {
            _id: '2',
            name: 'ABC Coaching Center',
            status: 'pending',
            createdAt: new Date().toISOString()
          }
        ],
        recentReviews: [
          {
            _id: '1',
            user: { name: 'Student A' },
            institute: { name: 'DPS School' },
            approvalStatus: 'pending',
            createdAt: new Date().toISOString()
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  };

  const navigation = [
    { path: '/admin/dashboard', label: '📊 Overview', component: AdminOverview },
    { path: '/admin/dashboard/institutes', label: '🏫 Institutes', component: InstituteManagement },
    { path: '/admin/dashboard/users', label: '👥 Users', component: UserManagement },
    { path: '/admin/dashboard/reviews', label: '⭐ Reviews', component: ReviewManagement },
    { path: '/admin/dashboard/settings', label: '⚙️ Settings', component: SystemSettings },
  ];

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading admin dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {/* Sidebar */}
        <div className="dashboard-sidebar">
          <div className="sidebar-header">
            <div className="admin-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="admin-info">
              <h3>Admin Panel</h3>
              <span className="status-badge verified">Super Admin</span>
            </div>
          </div>

          <nav className="sidebar-nav">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="user-info">
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
              <div className="admin-badge">Administrator</div>
            </div>
            <button onClick={logout} className="btn btn-outline btn-sm w-100 mt-2">
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="dashboard-main">
          <div className="dashboard-header">
            <h1>
              {navigation.find(item => item.path === location.pathname)?.label || 'Admin Dashboard'}
            </h1>
            <div className="header-actions">
              <div className="last-updated">
                Last updated: {new Date().toLocaleTimeString()}
              </div>
              <button className="btn btn-outline btn-sm" onClick={fetchDashboardStats}>
                🔄 Refresh
              </button>
            </div>
          </div>

          <div className="dashboard-content">
            <Routes>
              {navigation.map((item) => (
                <Route
                  key={item.path}
                  path={item.path.replace('/admin/dashboard', '').replace(/^\/+/, '')}
                  element={React.createElement(item.component, { stats, onUpdate: fetchDashboardStats })}
                />
              ))}
              <Route path="/" element={<AdminOverview stats={stats} onUpdate={fetchDashboardStats} />} />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
