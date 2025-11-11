import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { toast } from 'react-toastify';

const ReviewManagement = ({ onUpdate }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    page: 1,
    limit: 10
  });
  const [pagination, setPagination] = useState({});

  useEffect(() => {
    fetchReviews();
  }, [filters]);

  const fetchReviews = async () => {
    try {
      const data = await adminService.getReviews(filters);
      setReviews(data.reviews);
      setPagination({
        currentPage: data.currentPage,
        totalPages: data.totalPages,
        total: data.total
      });
    } catch (error) {
      toast.error('Failed to load reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (reviewId, status) => {
    try {
      await adminService.updateReviewStatus(reviewId, status);
      toast.success(`Review ${status} successfully`);
      fetchReviews();
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to update review status');
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value, page: 1 }));
  };

  const handlePageChange = (newPage) => {
    setFilters(prev => ({ ...prev, page: newPage }));
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { label: '⏳ Pending', class: 'warning' },
      approved: { label: '✅ Approved', class: 'success' },
      rejected: { label: '❌ Rejected', class: 'danger' }
    };
    const config = statusConfig[status] || { label: status, class: 'secondary' };
    return <span className={`status-badge ${config.class}`}>{config.label}</span>;
  };

  const renderStars = (rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading reviews...</p>
      </div>
    );
  }

  return (
    <div className="review-management">
      <div className="section-header">
        <div>
          <h2>Review Management</h2>
          <p>Moderate and manage user reviews</p>
        </div>
        <div className="header-actions">
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="form-control"
            style={{ width: '200px' }}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="approved">Approved</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="stats-summary">
        <div className="stat-item">
          <span className="stat-number">{pagination.total}</span>
          <span className="stat-label">Total Reviews</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {reviews.filter(r => r.status === 'pending').length}
          </span>
          <span className="stat-label">Pending Moderation</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {reviews.filter(r => r.status === 'approved').length}
          </span>
          <span className="stat-label">Approved</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {reviews.filter(r => r.isFlagged).length}
          </span>
          <span className="stat-label">Flagged</span>
        </div>
      </div>

      {/* Reviews List */}
      <div className="reviews-list">
        {reviews.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">⭐</div>
            <p>No reviews found</p>
          </div>
        ) : (
          reviews.map((review) => (
            <div key={review._id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  <div className="reviewer-avatar">
                    {review.user?.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h4>{review.user?.name}</h4>
                    <div className="review-meta">
                      <span className="rating-stars">
                        {renderStars(review.rating)}
                      </span>
                      <span className="review-date">
                        {new Date(review.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="review-status">
                  {getStatusBadge(review.approvalStatus)}
                  {review.isFlagged && (
                    <span className="status-badge danger">🚩 Flagged</span>
                  )}
                </div>
              </div>

              <div className="review-body">
                <p>{review.reviewText}</p>
                <div className="institute-info">
                  <strong>Institute:</strong> {review.institute?.name}
                </div>
              </div>

              <div className="review-actions">
                {review.approvalStatus === 'pending' && (
                  <>
                    <button
                      onClick={() => handleStatusUpdate(review._id, 'approved')}
                      className="btn btn-success btn-sm"
                    >
                      ✅ Approve
                    </button>
                    <button
                      onClick={() => handleStatusUpdate(review._id, 'rejected')}
                      className="btn btn-danger btn-sm"
                    >
                      ❌ Reject
                    </button>
                  </>
                )}
                <button className="btn btn-outline btn-sm">
                  👁️ View Details
                </button>
                {review.isFlagged && (
                  <button className="btn btn-warning btn-sm">
                    🚩 Review Flag
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            onClick={() => handlePageChange(filters.page - 1)}
            disabled={filters.page === 1}
            className="btn btn-outline btn-sm"
          >
            ← Previous
          </button>
          
          <span className="pagination-info">
            Page {filters.page} of {pagination.totalPages}
          </span>
          
          <button
            onClick={() => handlePageChange(filters.page + 1)}
            disabled={filters.page === pagination.totalPages}
            className="btn btn-outline btn-sm"
          >
            Next →
          </button>
        </div>
      )}
    </div>
  );
};

export default ReviewManagement;