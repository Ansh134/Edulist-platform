import React from 'react';
import { Link } from 'react-router-dom';
import './InstituteOverview.css';

const InstituteOverview = ({ institute, stats, onUpdate }) => {
  const recentEnquiries = [
    {
      id: 1,
      name: 'Raj Sharma',
      email: 'raj@example.com',
      phone: '+91 9876543210',
      message: 'Interested in admission for my son in 11th grade.',
      status: 'new',
      date: '2024-01-15',
      courseInterest: 'Science Stream - 11th & 12th'
    },
    {
      id: 2,
      name: 'Priya Patel',
      email: 'priya@example.com',
      phone: '+91 9876543211',
      message: 'Looking for information about science courses.',
      status: 'contacted',
      date: '2024-01-14',
      courseInterest: 'CBSE Primary Education'
    }
  ];

  const recentReviews = [
    {
      id: 1,
      userName: 'Amit Kumar',
      rating: 5,
      reviewText: 'Excellent faculty and infrastructure. My child is very happy here.',
      date: '2024-01-10',
      status: 'approved'
    },
    {
      id: 2,
      userName: 'Neha Singh',
      rating: 4,
      reviewText: 'Good education quality but sports facilities need improvement.',
      date: '2024-01-08',
      status: 'approved'
    }
  ];

  const quickActions = [
    {
      title: 'Update Profile',
      description: 'Keep your institute information current',
      icon: '✏️',
      link: '/institute/dashboard/profile',
      color: '#667eea'
    },
    {
      title: 'Manage Courses',
      description: 'Add or update course offerings',
      icon: '📚',
      link: '/institute/dashboard/courses',
      color: '#10b981'
    },
    {
      title: 'View Enquiries',
      description: 'Respond to student enquiries',
      icon: '📧',
      link: '/institute/dashboard/enquiries',
      color: '#f59e0b'
    },
    {
      title: 'Check Reviews',
      description: 'Monitor and respond to reviews',
      icon: '⭐',
      link: '/institute/dashboard/reviews',
      color: '#ef4444'
    }
  ];

  return (
    <div className="overview">
      {/* Welcome Section */}
      <div className="welcome-section">
        <div className="welcome-content">
          <h1>Welcome to Your Institute Dashboard</h1>
          <p>Manage your institute profile, respond to enquiries, and monitor reviews.</p>
        </div>
        <div className="welcome-actions">
          <button onClick={onUpdate} className="btn btn-outline">
            🔄 Refresh Data
          </button>
          <Link to="/institute/dashboard/profile" className="btn btn-primary">
            ✏️ Edit Profile
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#667eea20', color: '#667eea' }}>
            📧
          </div>
          <div className="stat-content">
            <h3>{stats.totalEnquiries}</h3>
            <p>Total Enquiries</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#10b98120', color: '#10b981' }}>
            🆕
          </div>
          <div className="stat-content">
            <h3>{stats.newEnquiries}</h3>
            <p>New Enquiries</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f59e0b20', color: '#f59e0b' }}>
            ⭐
          </div>
          <div className="stat-content">
            <h3>{stats.totalReviews}</h3>
            <p>Total Reviews</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#ef444420', color: '#ef4444' }}>
            📊
          </div>
          <div className="stat-content">
            <h3>{stats.averageRating.toFixed(1)}</h3>
            <p>Average Rating</p>
          </div>
        </div>
      </div>

      <div className="overview-content">
        <div className="overview-main">
          {/* Quick Actions */}
          <div className="section">
            <h2>Quick Actions</h2>
            <div className="quick-actions-grid">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  to={action.link}
                  className="quick-action-card"
                >
                  <div 
                    className="action-icon"
                    style={{ backgroundColor: action.color }}
                  >
                    {action.icon}
                  </div>
                  <div className="action-content">
                    <h4>{action.title}</h4>
                    <p>{action.description}</p>
                  </div>
                  <div className="action-arrow">→</div>
                </Link>
              ))}
            </div>
          </div>

          {/* Recent Enquiries */}
          <div className="section">
            <div className="section-header">
              <h2>Recent Enquiries</h2>
              <Link to="/institute/dashboard/enquiries" className="btn-link">
                View All →
              </Link>
            </div>
            <div className="enquiries-list">
              {recentEnquiries.map((enquiry) => (
                <div key={enquiry.id} className="enquiry-item">
                  <div className="enquiry-icon">📧</div>
                  <div className="enquiry-content">
                    <div className="enquiry-header">
                      <h4>{enquiry.name}</h4>
                      <span className={`status-badge ${enquiry.status}`}>
                        {enquiry.status}
                      </span>
                    </div>
                    <p>{enquiry.message}</p>
                    <div className="enquiry-meta">
                      <span>Course: {enquiry.courseInterest}</span>
                      <span className="enquiry-date">{enquiry.date}</span>
                    </div>
                  </div>
                  <div className="enquiry-actions">
                    <button className="btn btn-primary btn-sm">
                     
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="overview-sidebar">
          {/* Profile Completion */}
          <div className="sidebar-card">
            <h3>Profile Completion</h3>
            <div className="completion-progress">
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: '75%' }}
                ></div>
              </div>
              <span className="progress-text">75% Complete</span>
            </div>
            <p>Complete your profile to get more visibility</p>
            <Link to="/institute/dashboard/profile" className="btn btn-outline btn-sm w-100">
              Complete Profile
            </Link>
          </div>

          {/* Recent Reviews */}
          <div className="sidebar-card">
            <div className="section-header">
              <h3>Recent Reviews</h3>
              <Link to="/institute/dashboard/reviews" className="btn-link">
                View All
              </Link>
            </div>
            <div className="reviews-list">
              {recentReviews.map((review) => (
                <div key={review.id} className="review-item">
                  <div className="review-header">
                    <div className="reviewer-avatar">
                      {review.userName.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <strong>{review.userName}</strong>
                      <div className="rating-stars">
                        {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                      </div>
                    </div>
                  </div>
                  <p className="review-text">{review.reviewText}</p>
                  <span className="review-date">{review.date}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Tips */}
          <div className="sidebar-card">
            <h3>Quick Tips</h3>
            <div className="tips-list">
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Respond to enquiries within 24 hours for better conversion</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Keep your course information up to date</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Add high-quality photos to increase engagement</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstituteOverview;