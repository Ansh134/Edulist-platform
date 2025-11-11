// src/pages/UserDashboard.js
import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { institutesData } from '../data/institutesData';
import { 
  getDashboardStats, 
  getRecentActivity, 
  getSavedInstitutes, 
  getRecentSearches,
  clearSearchHistory,
  logUserActivity,
  handleQuickAction 
} from '../services/dashboardService';
import './UserDashboard.css';

const UserDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    savedInstitutes: 0,
    reviewsWritten: 0,
    enquiriesSent: 0,
    institutesVisited: 0,
    comparisonsMade: 0
  });
  const [recentActivity, setRecentActivity] = useState([]);
  const [savedInstitutes, setSavedInstitutes] = useState([]);
  const [recentSearches, setRecentSearches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      setLoading(true);
      
      // Simulate API calls with realistic delays
      const [statsData, activityData, savedData, searchesData] = await Promise.all([
        getDashboardStats(user?.id || '1'),
        getRecentActivity(user?.id || '1'),
        getSavedInstitutes(user?.id || '1'),
        getRecentSearches(user?.id || '1')
      ]);

      setStats(statsData);
      setRecentActivity(activityData);
      setSavedInstitutes(savedData);
      setRecentSearches(searchesData);
      
      // Log dashboard visit
      logUserActivity(user?.id || '1', 'dashboard_visit', { timestamp: new Date().toISOString() });
      
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClearSearchHistory = async () => {
    if (window.confirm('Are you sure you want to clear your search history?')) {
      try {
        await clearSearchHistory(user?.id || '1');
        setRecentSearches([]);
        // Show success message
        logUserActivity(user?.id || '1', 'search_history_cleared');
      } catch (error) {
        console.error('Error clearing search history:', error);
      }
    }
  };

  const handleReSearch = (searchTerm) => {
    // Navigate to search page with the term
    logUserActivity(user?.id || '1', 're_search', { searchTerm });
    navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
  };

  const quickActions = [
    {
      title: 'Search Institutes',
      description: 'Find your perfect educational institution',
      icon: '🔍',
      action: 'search_institutes',
      color: '#3b82f6'
    },
    {
      title: 'My Reviews',
      description: 'View and manage your reviews',
      icon: '⭐',
      action: 'view_reviews',
      color: '#f59e0b'
    },
    {
      title: 'My Enquiries',
      description: 'Track your institute enquiries',
      icon: '📧',
      action: 'view_enquiries',
      color: '#10b981'
    },
    {
      title: 'Favorites',
      description: 'Your saved institutes',
      icon: '❤️',
      action: 'view_favorites',
      color: '#ef4444'
    },
    {
      title: 'Compare Institutes',
      description: 'Compare up to 4 institutes',
      icon: '⚖️',
      action: 'compare_institutes',
      color: '#8b5cf6'
    },
    {
      title: 'Profile Settings',
      description: 'Update your preferences',
      icon: '⚙️',
      action: 'profile_settings',
      color: '#6b7280'
    }
  ];

  const educationTips = [
    {
      icon: '💡',
      text: 'Compare multiple institutes based on fees, placement, and infrastructure',
      category: 'comparison'
    },
    {
      icon: '📊',
      text: 'Check recent placement statistics and average package details',
      category: 'placements'
    },
    {
      icon: '👥',
      text: 'Connect with alumni for genuine insights about institutes',
      category: 'networking'
    },
    {
      icon: '📅',
      text: 'Track application deadlines and important dates',
      category: 'planning'
    },
    {
      icon: '💰',
      text: 'Explore scholarship opportunities and financial aid options',
      category: 'financial'
    }
  ];

  const renderStars = (rating) => {
    return (
      <div className="rating-stars">
        {[...Array(5)].map((_, index) => (
          <span 
            key={index} 
            className={`star ${index < Math.floor(rating) ? 'filled' : ''} ${
              index === Math.floor(rating) && rating % 1 !== 0 ? 'half-filled' : ''
            }`}
          >
            {index < Math.floor(rating) ? '★' : index === Math.floor(rating) && rating % 1 !== 0 ? '⯨' : '☆'}
          </span>
        ))}
        <span className="rating-value">({rating.toFixed(1)})</span>
      </div>
    );
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const handleQuickActionClick = (action) => {
    logUserActivity(user?.id || '1', 'quick_action_click', { action: action.action });
    handleQuickAction(action.action, navigate);
  };

  const handleViewAllActivity = () => {
    logUserActivity(user?.id || '1', 'view_all_activity');
    navigate('/user/activity');
  };

  const handleViewAllFavorites = () => {
    logUserActivity(user?.id || '1', 'view_all_favorites');
    navigate('/user/favorites');
  };

  if (loading) {
    return (
      <div className="user-dashboard loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-dashboard">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <div className="user-greeting">
            <h1>{getGreeting()}, {user?.name || 'Student'}! 👋</h1>
            <p className="welcome-subtitle">
              {stats.institutesVisited > 0 
                ? `You've explored ${stats.institutesVisited} institutes. Continue your educational journey!`
                : 'Start exploring educational institutes to find your perfect match!'
              }
            </p>
            <div className="welcome-stats">
              <span className="stat-badge">🎯 {stats.savedInstitutes} Saved</span>
              <span className="stat-badge">⭐ {stats.reviewsWritten} Reviews</span>
              <span className="stat-badge">📞 {stats.enquiriesSent} Enquiries</span>
            </div>
          </div>
          <div className="user-avatar-section">
            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'S'}
            </div>
            <div className="user-status">
              <div className="status-indicator"></div>
              <span>Active</span>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Tabs */}
      <div className="dashboard-tabs">
        <button 
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`tab-button ${activeTab === 'activity' ? 'active' : ''}`}
          onClick={() => setActiveTab('activity')}
        >
          
        </button>
        <button 
          className={`tab-button ${activeTab === 'saved' ? 'active' : ''}`}
          onClick={() => setActiveTab('saved')}
        >
        </button>
      </div>

      {/* Stats Overview */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-icon" style={{ backgroundColor: '#dc262620', color: '#dc2626' }}>
              ❤️
            </div>
            <div className="stat-trend positive">+12%</div>
          </div>
          <div className="stat-content">
            <h3>{stats.savedInstitutes}</h3>
            <p>Saved Institutes</p>
            <div className="stat-progress">
              <div className="progress-bar" style={{ width: '75%' }}></div>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-icon" style={{ backgroundColor: '#d9770620', color: '#d97706' }}>
              ⭐
            </div>
            <div className="stat-trend positive">+8%</div>
          </div>
          <div className="stat-content">
            <h3>{stats.reviewsWritten}</h3>
            <p>Reviews Written</p>
            <div className="stat-progress">
              <div className="progress-bar" style={{ width: '60%' }}></div>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-icon" style={{ backgroundColor: '#05966920', color: '#059669' }}>
              📧
            </div>
            <div className="stat-trend positive">+15%</div>
          </div>
          <div className="stat-content">
            <h3>{stats.enquiriesSent}</h3>
            <p>Enquiries Sent</p>
            <div className="stat-progress">
              <div className="progress-bar" style={{ width: '85%' }}></div>
            </div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-header">
            <div className="stat-icon" style={{ backgroundColor: '#7c3aed20', color: '#7c3aed' }}>
              🏫
            </div>
            <div className="stat-trend positive">+20%</div>
          </div>
          <div className="stat-content">
            <h3>{stats.institutesVisited}</h3>
            <p>Institutes Visited</p>
            <div className="stat-progress">
              <div className="progress-bar" style={{ width: '90%' }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions Grid */}
      <div className="section">
        <div className="section-header">
          <h2>Quick Actions</h2>
          <p className="section-subtitle">Frequently used features for faster navigation</p>
        </div>
        <div className="quick-actions-grid">
          {quickActions.map((action, index) => (
            <div
              key={index}
              className="quick-action-card"
              style={{ '--action-color': action.color }}
              onClick={() => handleQuickActionClick(action)}
            >
              <div className="action-icon" style={{ backgroundColor: `${action.color}20`, color: action.color }}>
                {action.icon}
              </div>
              <div className="action-content">
                <h4>{action.title}</h4>
                <p>{action.description}</p>
              </div>
              <div className="action-arrow">→</div>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-content">
        <div className="content-main">
          {/* Recent Activity */}
          <div className="section">
            <div className="section-header">
              <div>
                <h2>Recent Activity</h2>
                <p className="section-subtitle">Your latest interactions and updates</p>
              </div>
              <button className="btn-link" onClick={handleViewAllActivity}>
                View All Activity →
              </button>
            </div>
            <div className="activity-list">
              {recentActivity.length > 0 ? (
                recentActivity.map((activity) => (
                  <div key={activity.id} className="activity-item">
                    <div 
                      className="activity-icon"
                      style={{ backgroundColor: `${activity.color}20`, color: activity.color }}
                    >
                      {activity.icon}
                    </div>
                    <div className="activity-content">
                      <div className="activity-header">
                        <h4>{activity.title}</h4>
                        <span className="activity-time">{activity.time}</span>
                      </div>
                      <p>{activity.description}</p>
                      {activity.metadata && (
                        <div className="activity-meta">
                          {Object.entries(activity.metadata).map(([key, value]) => (
                            <span key={key} className="meta-tag">{value}</span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state">
                  <div className="empty-icon">📝</div>
                  <h4>No recent activity</h4>
                  <p>Your interactions with institutes will appear here</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="content-sidebar">
          {/* Saved Institutes */}
          <div className="sidebar-card">
            <div className="section-header">
              <h3>Saved Institutes</h3>
              <button className="btn-link" onClick={handleViewAllFavorites}>
                View All
              </button>
            </div>
            <div className="saved-institutes-list">
              {savedInstitutes.length > 0 ? (
                savedInstitutes.map((institute) => (
                  <div
                    key={institute.id}
                    className="saved-institute-item"
                    onClick={() => navigate(`/institute/${institute.id}`)}
                  >
                    <div className="institute-avatar">
                      {institute.image || '🏫'}
                    </div>
                    <div className="institute-info">
                      <h5>{institute.name}</h5>
                      <div className="institute-meta">
                        {renderStars(institute.rating)}
                        <span className="institute-location">{institute.location}</span>
                      </div>
                      <div className="institute-tags">
                        {institute.tags?.slice(0, 2).map(tag => (
                          <span key={tag} className="tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state small">
                  <div className="empty-icon">❤️</div>
                  <p>No saved institutes</p>
                </div>
              )}
            </div>
          </div>

          {/* Recent Searches */}
          <div className="sidebar-card">
            <div className="section-header">
              <h3>Recent Searches</h3>
              {recentSearches.length > 0 && (
                <button 
                  className="btn-link text-sm"
                  onClick={handleClearSearchHistory}
                >
                  Clear All
                </button>
              )}
            </div>
            <div className="searches-list">
              {recentSearches.length > 0 ? (
                recentSearches.map((search, index) => (
                  <div key={index} className="search-item">
                    <span className="search-icon">🔍</span>
                    <span 
                      className="search-text"
                      onClick={() => handleReSearch(search.term)}
                    >
                      {search.term}
                    </span>
                    <span className="search-time">{search.time}</span>
                    <button 
                      className="search-action"
                      onClick={() => handleReSearch(search.term)}
                      title="Search again"
                    >
                      ↻
                    </button>
                  </div>
                ))
              ) : (
                <div className="empty-state small">
                  <p>No recent searches</p>
                </div>
              )}
            </div>
          </div>

          {/* Education Tips */}
          <div className="sidebar-card">
            <h3>Education Tips 💡</h3>
            <div className="tips-list">
              {educationTips.map((tip, index) => (
                <div key={index} className="tip-item">
                  <div className="tip-icon">{tip.icon}</div>
                  <p>{tip.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;