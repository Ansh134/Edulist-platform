// src/pages/UserReviews.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './UserReviews.css';

const UserReviews = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [editingReview, setEditingReview] = useState(null);
  const [editForm, setEditForm] = useState({ rating: 5, comment: '' });

  // Mock reviews data
  const mockReviews = [
    {
      id: 1,
      instituteId: '1',
      instituteName: 'Delhi Public School',
      instituteType: 'School',
      rating: 5,
      comment: 'Excellent facilities and dedicated teachers. My child has shown remarkable improvement in academics and extracurricular activities.',
      date: '2024-01-15',
      status: 'published',
      likes: 12,
      replies: 3,
      verified: true
    },
    {
      id: 2,
      instituteId: '3',
      instituteName: 'IIT Bombay',
      instituteType: 'Engineering College',
      rating: 4,
      comment: 'Great campus infrastructure and faculty. Placement opportunities are excellent, but the academic pressure is quite high.',
      date: '2024-01-10',
      status: 'published',
      likes: 25,
      replies: 8,
      verified: true
    },
    {
      id: 3,
      instituteId: '4',
      instituteName: 'Christ University',
      instituteType: 'Private University',
      rating: 3,
      comment: 'Good campus life and diverse courses. However, the fee structure is on the higher side compared to similar institutions.',
      date: '2024-01-05',
      status: 'pending',
      likes: 8,
      replies: 2,
      verified: false
    },
    {
      id: 4,
      instituteId: '10',
      instituteName: 'AIIMS Delhi',
      instituteType: 'Medical College',
      rating: 5,
      comment: 'Outstanding medical education and research opportunities. The faculty are experts in their fields and very supportive.',
      date: '2023-12-20',
      status: 'published',
      likes: 45,
      replies: 15,
      verified: true
    },
    {
      id: 5,
      instituteId: '6',
      instituteName: 'Symbiosis International University',
      instituteType: 'Deemed University',
      rating: 4,
      comment: 'Beautiful campus with international exposure. Good industry connections and placement support.',
      date: '2023-12-15',
      status: 'published',
      likes: 18,
      replies: 6,
      verified: true
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setReviews(mockReviews);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredReviews = reviews.filter(review => {
    if (activeTab === 'all') return true;
    if (activeTab === 'published') return review.status === 'published';
    if (activeTab === 'pending') return review.status === 'pending';
    return true;
  });

  const handleEditReview = (review) => {
    setEditingReview(review);
    setEditForm({ rating: review.rating, comment: review.comment });
  };

  const handleUpdateReview = () => {
    if (editingReview) {
      setReviews(reviews.map(review => 
        review.id === editingReview.id 
          ? { ...review, ...editForm, status: 'pending' }
          : review
      ));
      setEditingReview(null);
      setEditForm({ rating: 5, comment: '' });
    }
  };

  const handleDeleteReview = (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      setReviews(reviews.filter(review => review.id !== reviewId));
    }
  };

  const handleViewInstitute = (instituteId) => {
    navigate(`/institute/${instituteId}`);
  };

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
      <div className="rating-stars">
        {[...Array(5)].map((_, index) => (
          <span 
            key={index} 
            className={`star ${index < rating ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
            onClick={() => interactive && onRatingChange && onRatingChange(index + 1)}
          >
            {index < rating ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      published: { label: 'Published', class: 'published' },
      pending: { label: 'Under Review', class: 'pending' },
      rejected: { label: 'Rejected', class: 'rejected' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`status-badge ${config.class}`}>{config.label}</span>;
  };

  const stats = {
    total: reviews.length,
    published: reviews.filter(r => r.status === 'published').length,
    pending: reviews.filter(r => r.status === 'pending').length,
    averageRating: (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1)
  };

  if (loading) {
    return (
      <div className="user-reviews loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your reviews...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-reviews">
      {/* Header Section */}
      <div className="reviews-header">
        <div className="header-content">
          <button onClick={() => navigate('/user/dashboard')} className="back-button">
            ← Back to Dashboard
          </button>
          <div className="header-main">
            <div className="header-text">
              <h1>My Reviews</h1>
              <p>Manage and track all your institute reviews in one place</p>
            </div>
            <div className="header-stats">
              <div className="stat-card">
                <div className="stat-icon">📝</div>
                <div className="stat-content">
                  <h3>{stats.total}</h3>
                  <p>Total Reviews</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-content">
                  <h3>{stats.averageRating}</h3>
                  <p>Average Rating</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <h3>{stats.published}</h3>
                  <p>Published</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="reviews-content">
        {/* Tabs */}
        <div className="reviews-tabs">
          <button 
            className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Reviews ({stats.total})
          </button>
          <button 
            className={`tab-button ${activeTab === 'published' ? 'active' : ''}`}
            onClick={() => setActiveTab('published')}
          >
            Published ({stats.published})
          </button>
          <button 
            className={`tab-button ${activeTab === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveTab('pending')}
          >
            Under Review ({stats.pending})
          </button>
        </div>

        {/* Reviews List */}
        <div className="reviews-list">
          {filteredReviews.length > 0 ? (
            filteredReviews.map(review => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <div className="institute-info">
                    <h3 onClick={() => handleViewInstitute(review.instituteId)}>
                      {review.instituteName}
                    </h3>
                    <span className="institute-type">{review.instituteType}</span>
                    {review.verified && <span className="verified-badge">✓ Verified</span>}
                  </div>
                  <div className="review-meta">
                    {getStatusBadge(review.status)}
                    <span className="review-date">
                      {new Date(review.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  </div>
                </div>

                <div className="review-rating">
                  {renderStars(review.rating)}
                </div>

                <div className="review-comment">
                  <p>{review.comment}</p>
                </div>

                <div className="review-engagement">
                  <div className="engagement-stats">
                    <span className="engagement-item">❤️ {review.likes} likes</span>
                    <span className="engagement-item">💬 {review.replies} replies</span>
                  </div>
                </div>

                <div className="review-actions">
                  <button 
                    className="btn btn-outline"
                    onClick={() => handleEditReview(review)}
                  >
                    ✏️ Edit
                  </button>
                  <button 
                    className="btn btn-outline"
                    onClick={() => handleViewInstitute(review.instituteId)}
                  >
                    🏫 View Institute
                  </button>
                  <button 
                    className="btn btn-danger"
                    onClick={() => handleDeleteReview(review.id)}
                  >
                    🗑️ Delete
                  </button>
                </div>

                {/* Edit Modal */}
                {editingReview?.id === review.id && (
                  <div className="edit-modal">
                    <div className="modal-content">
                      <h4>Edit Your Review</h4>
                      <div className="edit-rating">
                        <label>Rating:</label>
                        {renderStars(editForm.rating, true, (rating) => 
                          setEditForm({ ...editForm, rating })
                        )}
                      </div>
                      <div className="edit-comment">
                        <label>Review:</label>
                        <textarea
                          value={editForm.comment}
                          onChange={(e) => setEditForm({ ...editForm, comment: e.target.value })}
                          placeholder="Share your experience..."
                          rows="4"
                        />
                      </div>
                      <div className="modal-actions">
                        <button 
                          className="btn btn-primary"
                          onClick={handleUpdateReview}
                        >
                          Update Review
                        </button>
                        <button 
                          className="btn btn-outline"
                          onClick={() => setEditingReview(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>No reviews found</h3>
              <p>
                {activeTab === 'all' 
                  ? "You haven't written any reviews yet. Start sharing your experiences with educational institutes!"
                  : `You don't have any ${activeTab} reviews at the moment.`
                }
              </p>
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/search')}
              >
                🔍 Browse Institutes to Review
              </button>
            </div>
          )}
        </div>

        {/* Quick Stats Sidebar */}
        <div className="reviews-sidebar">
          <div className="sidebar-card">
            <h3>Review Tips</h3>
            <div className="tips-list">
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Be specific about your experience with faculty, infrastructure, and placements</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Include both positive aspects and areas for improvement</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Your reviews help other students make informed decisions</p>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Review Statistics</h3>
            <div className="stats-breakdown">
              <div className="stat-item">
                <span className="stat-label">5 Star Reviews</span>
                <span className="stat-value">
                  {reviews.filter(r => r.rating === 5).length}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">4 Star Reviews</span>
                <span className="stat-value">
                  {reviews.filter(r => r.rating === 4).length}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">3 Star Reviews</span>
                <span className="stat-value">
                  {reviews.filter(r => r.rating === 3).length}
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Response Rate</span>
                <span className="stat-value">
                  {Math.round((reviews.filter(r => r.replies > 0).length / reviews.length) * 100)}%
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserReviews;