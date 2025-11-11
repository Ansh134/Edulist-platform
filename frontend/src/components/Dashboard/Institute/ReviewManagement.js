import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './ReviewManagement.css';

const ReviewManagement = ({ institute, onUpdate }) => {
  const [reviews, setReviews] = useState([
    {
      id: 1,
      userName: 'Amit Kumar',
      userAvatar: 'AK',
      rating: 5,
      reviewText: 'Excellent faculty and infrastructure. My child is very happy here. The teachers are very supportive and the campus is amazing.',
      date: '2024-01-15',
      status: 'approved',
      instituteResponse: 'Thank you for your kind words! We are committed to providing the best education experience.',
      helpfulCount: 12,
      course: 'B.Sc. Computer Science'
    },
    {
      id: 2,
      userName: 'Priya Sharma',
      userAvatar: 'PS',
      rating: 4,
      reviewText: 'Good education quality but sports facilities need improvement. The library is well-stocked though.',
      date: '2024-01-14',
      status: 'approved',
      instituteResponse: '',
      helpfulCount: 8,
      course: 'MBA'
    },
    {
      id: 3,
      userName: 'Rahul Verma',
      userAvatar: 'RV',
      rating: 3,
      reviewText: 'Average experience. Campus placement could be better. Need more industry connections.',
      date: '2024-01-12',
      status: 'pending',
      instituteResponse: '',
      helpfulCount: 5,
      course: 'B.Tech Mechanical'
    },
    {
      id: 4,
      userName: 'Sneha Patel',
      userAvatar: 'SP',
      rating: 5,
      reviewText: 'Outstanding faculty! The computer labs are well-equipped and the curriculum is industry-relevant.',
      date: '2024-01-10',
      status: 'approved',
      instituteResponse: 'We appreciate your feedback! Our labs are regularly updated with latest technology.',
      helpfulCount: 15,
      course: 'B.Sc. Computer Science'
    },
    {
      id: 5,
      userName: 'Vikram Singh',
      userAvatar: 'VS',
      rating: 2,
      reviewText: 'Not satisfied with the hostel facilities. Food quality needs improvement and rooms are not well-maintained.',
      date: '2024-01-08',
      status: 'pending',
      instituteResponse: '',
      helpfulCount: 3,
      course: 'B.Com'
    }
  ]);

  const [filters, setFilters] = useState({
    status: 'all',
    rating: 'all',
    search: ''
  });

  const [selectedReview, setSelectedReview] = useState(null);
  const [responseText, setResponseText] = useState('');
  const [showResponseModal, setShowResponseModal] = useState(false);

  // Filter reviews based on current filters
  const filteredReviews = reviews.filter(review => {
    const matchesStatus = filters.status === 'all' || review.status === filters.status;
    const matchesRating = filters.rating === 'all' || review.rating === parseInt(filters.rating);
    const matchesSearch = filters.search === '' || 
      review.userName.toLowerCase().includes(filters.search.toLowerCase()) ||
      review.reviewText.toLowerCase().includes(filters.search.toLowerCase()) ||
      review.course.toLowerCase().includes(filters.search.toLowerCase());
    
    return matchesStatus && matchesRating && matchesSearch;
  });

  const handleStatusUpdate = (reviewId, status) => {
    setReviews(prev => prev.map(review =>
      review.id === reviewId ? { ...review, status } : review
    ));
    toast.success(`Review ${status}`);
  };

  const handleRespond = (review) => {
    setSelectedReview(review);
    setResponseText(review.instituteResponse || '');
    setShowResponseModal(true);
  };

  const handleSendResponse = () => {
    if (!responseText.trim()) {
      toast.error('Please enter a response message');
      return;
    }

    setReviews(prev => prev.map(review =>
      review.id === selectedReview.id
        ? { ...review, instituteResponse: responseText }
        : review
    ));

    toast.success('Response published successfully!');
    setShowResponseModal(false);
    setSelectedReview(null);
    setResponseText('');
    onUpdate?.();
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      approved: { label: '✅ Approved', class: 'success' },
      pending: { label: '⏳ Pending', class: 'warning' },
      rejected: { label: '❌ Rejected', class: 'danger' }
    };
    const config = statusConfig[status] || { label: status, class: 'secondary' };
    return <span className={`status-badge ${config.class}`}>{config.label}</span>;
  };

  const renderStars = (rating) => {
    return (
      <div className="rating-stars">
        {[...Array(5)].map((_, index) => (
          <span key={index} className={index < rating ? 'star filled' : 'star'}>
            {index < rating ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  // Calculate statistics
  const stats = {
    total: reviews.length,
    averageRating: (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1),
    pending: reviews.filter(r => r.status === 'pending').length,
    approved: reviews.filter(r => r.status === 'approved').length
  };

  return (
    <div className="review-management">
      <div className="section-header">
        <div>
          <h2>Review Management</h2>
          <p>Monitor and respond to student reviews and feedback</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline">
            📊 Export Reviews
          </button>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#667eea20', color: '#667eea' }}>
            ⭐
          </div>
          <div className="stat-content">
            <h3>{stats.total}</h3>
            <p>Total Reviews</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#10b98120', color: '#10b981' }}>
            📈
          </div>
          <div className="stat-content">
            <h3>{stats.averageRating}</h3>
            <p>Average Rating</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f59e0b20', color: '#f59e0b' }}>
            ⏳
          </div>
          <div className="stat-content">
            <h3>{stats.pending}</h3>
            <p>Pending Review</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#ef444420', color: '#ef4444' }}>
            🔍
          </div>
          <div className="stat-content">
            <h3>{filteredReviews.length}</h3>
            <p>Filtered Results</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search reviews..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="form-control"
          />
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="form-control"
          >
            <option value="all">All Status</option>
            <option value="approved">Approved</option>
            <option value="pending">Pending</option>
            <option value="rejected">Rejected</option>
          </select>
          <select
            value={filters.rating}
            onChange={(e) => handleFilterChange('rating', e.target.value)}
            className="form-control"
          >
            <option value="all">All Ratings</option>
            <option value="5">5 Stars</option>
            <option value="4">4 Stars</option>
            <option value="3">3 Stars</option>
            <option value="2">2 Stars</option>
            <option value="1">1 Star</option>
          </select>
        </div>
      </div>

      {/* Reviews List */}
      <div className="reviews-list">
        {filteredReviews.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No reviews found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        ) : (
          filteredReviews.map((review) => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {review.userAvatar}
                  </div>
                  <div>
                    <h4>{review.userName}</h4>
                    <div className="review-meta">
                      {renderStars(review.rating)}
                      <span className="review-date">{review.date}</span>
                      <span className="course-badge">{review.course}</span>
                    </div>
                  </div>
                </div>
                <div className="review-actions">
                  {getStatusBadge(review.status)}
                  <select
                    value={review.status}
                    onChange={(e) => handleStatusUpdate(review.id, e.target.value)}
                    className="status-select"
                  >
                    <option value="pending">Pending</option>
                    <option value="approved">Approve</option>
                    <option value="rejected">Reject</option>
                  </select>
                </div>
              </div>

              <div className="review-content">
                <p>{review.reviewText}</p>
                <div className="review-stats">
                  <span className="helpful-count">
                    👍 {review.helpfulCount} people found this helpful
                  </span>
                </div>
              </div>

              {review.instituteResponse && (
                <div className="institute-response">
                  <div className="response-header">
                    <strong>Institute Response:</strong>
                  </div>
                  <p>{review.instituteResponse}</p>
                </div>
              )}

              <div className="review-footer">
                <button 
                  onClick={() => handleRespond(review)}
                  className="btn btn-outline btn-sm"
                >
                  {review.instituteResponse ? '✏️ Edit Response' : '💬 Respond'}
                </button>
                <div className="action-buttons">
                  <button className="btn-icon" title="Mark as helpful">
                    👍
                  </button>
                  <button className="btn-icon" title="Report review">
                    🚩
                  </button>
                  <button className="btn-icon" title="Share review">
                    📤
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Response Modal */}
      {showResponseModal && selectedReview && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Respond to Review</h3>
              <button onClick={() => setShowResponseModal(false)} className="btn-close">×</button>
            </div>
            <div className="modal-body">
              <div className="review-preview">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {selectedReview.userAvatar}
                  </div>
                  <div>
                    <strong>{selectedReview.userName}</strong>
                    {renderStars(selectedReview.rating)}
                  </div>
                </div>
                <p>{selectedReview.reviewText}</p>
              </div>
              
              <div className="form-group">
                <label>Your Response *</label>
                <textarea
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  rows="4"
                  className="form-control"
                  placeholder="Write a professional response to this review. This will be visible to all visitors."
                  required
                />
              </div>

              <div className="response-tips">
                <h4>💡 Response Tips:</h4>
                <ul>
                  <li>Be professional and courteous</li>
                  <li>Address specific concerns mentioned</li>
                  <li>Thank the reviewer for their feedback</li>
                  <li>Highlight positive improvements being made</li>
                </ul>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowResponseModal(false)} className="btn btn-outline">
                Cancel
              </button>
              <button onClick={handleSendResponse} className="btn btn-primary">
                📧 Publish Response
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReviewManagement;