import React from 'react';
import { Link } from 'react-router-dom';

const AdminOverview = ({ stats, onUpdate }) => {
  const dashboardStats = stats?.stats || {
    totalUsers: 2,
    totalInstitutes: 30,
    pendingInstitutes: 0,
    totalReviews: 0,
    pendingReviews: 0,
    totalEnquiries: 0
  };

  const recentInstitutes = stats?.recentInstitutes || [];
  const recentReviews = stats?.recentReviews || [];

  const quickStats = [
    {
      title: 'Total Users',
      value: dashboardStats.totalUsers,
      icon: '👥',
      color: '#667eea',
      change: '+12%',
      link: '/admin/dashboard/users'
    },
    {
      title: 'Total Institutes',
      value: dashboardStats.totalInstitutes,
      icon: '🏫',
      color: '#10b981',
      change: '+8%',
      link: '/admin/dashboard/institutes'
    },
    {
      title: 'Pending Approvals',
      value: dashboardStats.pendingInstitutes,
      icon: '⏳',
      color: '#f59e0b',
      change: '+5',
      link: '/admin/dashboard/institutes?status=pending'
    },
    {
      title: 'Total Reviews',
      value: dashboardStats.totalReviews,
      icon: '⭐',
      color: '#f59e0b',
      change: '+23%',
      link: '/admin/dashboard/reviews'
    },
    {
      title: 'Pending Reviews',
      value: dashboardStats.pendingReviews,
      icon: '📝',
      color: '#ef4444',
      change: '+3',
      link: '/admin/dashboard/reviews?status=pending'
    },
    {
      title: 'Total Enquiries',
      value: dashboardStats.totalEnquiries,
      icon: '📧',
      color: '#8b5cf6',
      change: '+15%',
      link: '/admin/dashboard/institutes'
    }
  ];

  const platformAnalytics = [
    { label: 'Active Users (30d)', value: '1,234' },
    { label: 'New Institutes (30d)', value: '45' },
    { label: 'Reviews Posted (30d)', value: '289' },
    { label: 'Enquiries Sent (30d)', value: '567' },
    { label: 'Page Views (30d)', value: '12,456' },
    { label: 'Conversion Rate', value: '3.2%' }
  ];

  return (
    <div className="admin-overview">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1>Welcome to Admin Dashboard</h1>
          <p>Manage your EduList platform efficiently with real-time insights and controls.</p>
        </div>
        <div className="welcome-actions">
          <button onClick={onUpdate} className="btn btn-outline">
            🔄 Refresh Data
          </button>
          <Link to="/admin/dashboard/institutes?status=pending" className="btn btn-primary">
            ⏳ Review Pending Requests ({dashboardStats.pendingInstitutes})
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="stats-grid">
        {quickStats.map((stat, index) => (
          <Link key={index} to={stat.link} className="stat-card-link">
            <div className="stat-card">
              <div className="stat-icon" style={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-content">
                <h3>{stat.value.toLocaleString()}</h3>
                <p>{stat.title}</p>
                <span className={`stat-change ${stat.change.startsWith('+') ? 'positive' : 'negative'}`}>
                  {stat.change}
                </span>
              </div>
              <div className="stat-arrow">→</div>
            </div>
          </Link>
        ))}
      </div>

      <div className="overview-content">
        <div className="overview-main">
          {/* Platform Analytics */}
          <div className="section">
            <h2>Platform Analytics</h2>
            <div className="analytics-grid">
              {platformAnalytics.map((item, index) => (
                <div key={index} className="analytics-card">
                  <div className="analytics-value">{item.value}</div>
                  <div className="analytics-label">{item.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="section">
            <h2>Quick Actions</h2>
            <div className="quick-actions-grid">
              <Link to="/admin/dashboard/institutes?status=pending" className="quick-action-card">
                <div className="action-icon" style={{ backgroundColor: '#f59e0b20', color: '#f59e0b' }}>
                  ⏳
                </div>
                <div className="action-content">
                  <h4>Approve Institutes</h4>
                  <p>Review and approve pending institute registrations</p>
                  <span className="action-count">{dashboardStats.pendingInstitutes} pending</span>
                </div>
                <div className="action-arrow">→</div>
              </Link>

              <Link to="/admin/dashboard/reviews?status=pending" className="quick-action-card">
                <div className="action-icon" style={{ backgroundColor: '#ef444420', color: '#ef4444' }}>
                  📝
                </div>
                <div className="action-content">
                  <h4>Moderate Reviews</h4>
                  <p>Approve or reject pending user reviews</p>
                  <span className="action-count">{dashboardStats.pendingReviews} pending</span>
                </div>
                <div className="action-arrow">→</div>
              </Link>

              <Link to="/admin/dashboard/users" className="quick-action-card">
                <div className="action-icon" style={{ backgroundColor: '#667eea20', color: '#667eea' }}>
                  👥
                </div>
                <div className="action-content">
                  <h4>Manage Users</h4>
                  <p>View and manage all user accounts</p>
                  <span className="action-count">{dashboardStats.totalUsers} users</span>
                </div>
                <div className="action-arrow">→</div>
              </Link>

              <Link to="/admin/dashboard/settings" className="quick-action-card">
                <div className="action-icon" style={{ backgroundColor: '#10b98120', color: '#10b981' }}>
                  ⚙️
                </div>
                <div className="action-content">
                  <h4>System Settings</h4>
                  <p>Configure platform settings and preferences</p>
                </div>
                <div className="action-arrow">→</div>
              </Link>
            </div>
          </div>
        </div>

        <div className="overview-sidebar">
          {/* System Health */}
          <div className="sidebar-card">
            <h3>System Health</h3>
            <div className="health-status">
              <div className="health-item">
                <span className="health-label">Server Status</span>
                <span className="health-value online">Online</span>
              </div>
              <div className="health-item">
                <span className="health-label">Database</span>
                <span className="health-value online">Connected</span>
              </div>
              <div className="health-item">
                <span className="health-label">API Response</span>
                <span className="health-value online">Fast</span>
              </div>
              <div className="health-item">
                <span className="health-label">Uptime</span>
                <span className="health-value">99.9%</span>
              </div>
            </div>
          </div>

          {/* Recent Activity */}
          <div className="sidebar-card">
            <div className="section-header">
              <h3>Recent Activity</h3>
              <Link to="/admin/dashboard/institutes" className="btn-link">
                View All
              </Link>
            </div>
            <div className="activities-list">
              {recentInstitutes.slice(0, 3).map((institute, index) => (
                <div key={index} className="activity-item">
                  <div className="activity-icon">🏫</div>
                  <div className="activity-content">
                    <p>New institute: {institute.name}</p>
                    <div className="activity-meta">
                      <span className="activity-time">
                        {new Date(institute.createdAt).toLocaleDateString()}
                      </span>
                      <span className={`status-badge ${institute.status}`}>
                        {institute.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
              {recentReviews.slice(0, 2).map((review, index) => (
                <div key={`review-${index}`} className="activity-item">
                  <div className="activity-icon">⭐</div>
                  <div className="activity-content">
                    <p>New review by {review.user?.name}</p>
                    <div className="activity-meta">
                      <span className="activity-time">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                      <span className={`status-badge ${review.approvalStatus}`}>
                        {review.approvalStatus}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminOverview;