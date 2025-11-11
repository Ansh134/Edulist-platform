import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { institutesData } from '../../data/institutesData';
import { toast } from 'react-toastify';

const InstituteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [enquiryData, setEnquiryData] = useState({
    name: '',
    email: '',
    phone: '',
    courseInterest: '',
    message: ''
  });
  const [reviewData, setReviewData] = useState({
    rating: 5,
    title: '',
    comment: ''
  });

  // Ensure id is a number and find institute safely
  const instituteId = Number(id);
  const institute = institutesData.find(inst => inst.id === instituteId);

  if (!institute) {
    return (
      <div className="institute-not-found">
        <div className="empty-state">
          <div className="empty-icon">🏫</div>
          <h3>Institute not found</h3>
          <p>The institute you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/user/dashboard/search')} className="btn btn-primary">
            Back to Search
          </button>
        </div>
      </div>
    );
  }

  const handleEnquirySubmit = (e) => {
    e.preventDefault();
    toast.success('Enquiry submitted successfully! The institute will contact you soon.');
    setShowEnquiryForm(false);
    setEnquiryData({ name: '', email: '', phone: '', courseInterest: '', message: '' });
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    toast.success('Review submitted successfully! It will be visible after approval.');
    setShowReviewForm(false);
    setReviewData({ rating: 5, title: '', comment: '' });
  };

  const renderStars = (rating, interactive = false, onRatingChange = null) => {
    return (
      <div className="rating-stars">
        {[...Array(5)].map((_, index) => (
          <span
            key={index}
            className={`star ${index < rating ? 'filled' : ''} ${interactive ? 'interactive' : ''}`}
            onClick={() => interactive && onRatingChange(index + 1)}
          >
            {index < rating ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'courses', label: 'Courses' },
    { id: 'facilities', label: 'Facilities' },
    { id: 'reviews', label: 'Reviews' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="institute-detail">
      {/* Header Section */}
      <div className="institute-header">
        <button onClick={() => navigate(-1)} className="btn btn-outline back-btn">
          ← Back
        </button>
        <div className="header-content">
          <div className="institute-avatar large">
            {institute.image || '🏫'}
          </div>
          <div className="header-info">
            <h1>{institute.name}</h1>
            <div className="institute-meta">
              <span className="type-badge large">{institute.type}</span>
              <span className="location">📍 {institute.location}</span>
              <span className="established">Est. {institute.established}</span>
            </div>
            {renderStars(institute.rating || 0)}
            <div className="header-actions">
              <button onClick={() => setShowEnquiryForm(true)} className="btn btn-primary">
                📧 Enquire Now
              </button>
              <button onClick={() => setShowReviewForm(true)} className="btn btn-outline">
                ⭐ Write Review
              </button>
              <button className="btn btn-outline">
                ❤️ Add to Favorites
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="detail-tabs">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="tab-panel">
            <div className="overview-grid">
              <div className="overview-card">
                <h3>About Institute</h3>
                <p>{institute.description || 'No description available.'}</p>
              </div>
              <div className="stats-grid">
                <div className="stat-card">
                  <div className="stat-icon">👨‍🎓</div>
                  <div className="stat-content">
                    <h3>{institute.students?.toLocaleString() || 0}</h3>
                    <p>Students</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">💰</div>
                  <div className="stat-content">
                    <h3>₹{institute.fees?.toLocaleString() || 0}</h3>
                    <p>Annual Fees</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">⭐</div>
                  <div className="stat-content">
                    <h3>{institute.rating || 0}</h3>
                    <p>Rating</p>
                  </div>
                </div>
                <div className="stat-card">
                  <div className="stat-icon">📅</div>
                  <div className="stat-content">
                    <h3>{institute.established || '-'}</h3>
                    <p>Established</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Courses Tab */}
        {activeTab === 'courses' && (
          <div className="tab-panel">
            <h3>Available Courses</h3>
            <div className="courses-list">
              {(institute.courses || []).map((course, index) => (
                <div key={index} className="course-item">
                  <div className="course-icon">📚</div>
                  <div className="course-info">
                    <h4>{course}</h4>
                    <p>Comprehensive program with industry-relevant curriculum</p>
                  </div>
                  <button className="btn btn-outline btn-sm">
                    Learn More
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Facilities Tab */}
        {activeTab === 'facilities' && (
          <div className="tab-panel">
            <h3>Campus Facilities</h3>
            <div className="facilities-grid">
              {['Library', 'Sports Complex', 'Hostels', 'Cafeteria', 'Computer Labs', 'Auditorium', 'Medical Facilities', 'Transport'].map(facility => (
                <div key={facility} className="facility-item">
                  <div className="facility-icon">🏢</div>
                  <span>{facility}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Reviews Tab */}
        {activeTab === 'reviews' && (
          <div className="tab-panel">
            <div className="reviews-header">
              <div className="rating-summary">
                <h3>Student Reviews</h3>
                <div className="average-rating">
                  <span className="rating-number">{institute.rating || 0}</span>
                  {renderStars(institute.rating || 0)}
                  <span className="rating-count">Based on 124 reviews</span>
                </div>
              </div>
              <button onClick={() => setShowReviewForm(true)} className="btn btn-primary">
                Write Review
              </button>
            </div>

            <div className="reviews-list">
              {/* Sample reviews */}
              {[
                { id: 1, name: 'Amit Kumar', rating: 5, comment: 'Excellent faculty and infrastructure!', date: '2024-01-15' },
                { id: 2, name: 'Priya Sharma', rating: 4, comment: 'Good education quality but sports facilities need improvement.', date: '2024-01-14' },
                { id: 3, name: 'Rahul Verma', rating: 3, comment: 'Average experience. Campus placement could be better.', date: '2024-01-12' }
              ].map(review => (
                <div key={review.id} className="review-item">
                  <div className="reviewer-avatar">
                    {review.name.charAt(0)}
                  </div>
                  <div className="review-content">
                    <div className="review-header">
                      <h4>{review.name}</h4>
                      {renderStars(review.rating)}
                      <span className="review-date">{review.date}</span>
                    </div>
                    <p>{review.comment}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Contact Tab */}
        {activeTab === 'contact' && (
          <div className="tab-panel">
            <h3>Contact Information</h3>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon">📍</span>
                <div>
                  <strong>Address</strong>
                  <p>{institute.address || `123 Education Street, ${institute.location}, 560001`}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <p>{institute.phone || '+91 9876543210'}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">📧</span>
                <div>
                  <strong>Email</strong>
                  <p>{institute.email || `contact@${institute.name.toLowerCase().replace(/\s+/g, '')}.edu`}</p>
                </div>
              </div>
              <div className="contact-item">
                <span className="contact-icon">🌐</span>
                <div>
                  <strong>Website</strong>
                  <p>{institute.website || `www.${institute.name.toLowerCase().replace(/\s+/g, '')}.edu`}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Enquiry Modal */}
      {showEnquiryForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Enquire About {institute.name}</h3>
              <button onClick={() => setShowEnquiryForm(false)} className="btn-close" aria-label="Close">×</button>
            </div>
            <form onSubmit={handleEnquirySubmit} className="modal-body">
              <div className="form-grid">
                <div className="form-group">
                  <label>Full Name *</label>
                  <input
                    type="text"
                    value={enquiryData.name}
                    onChange={(e) => setEnquiryData(prev => ({ ...prev, name: e.target.value }))}
                    required
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label>Email *</label>
                  <input
                    type="email"
                    value={enquiryData.email}
                    onChange={(e) => setEnquiryData(prev => ({ ...prev, email: e.target.value }))}
                    required
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={enquiryData.phone}
                    onChange={(e) => setEnquiryData(prev => ({ ...prev, phone: e.target.value }))}
                    className="form-control"
                  />
                </div>
                <div className="form-group">
                  <label>Course Interest</label>
                  <select
                    value={enquiryData.courseInterest}
                    onChange={(e) => setEnquiryData(prev => ({ ...prev, courseInterest: e.target.value }))}
                    className="form-control"
                  >
                    <option value="">Select a course</option>
                    {(institute.courses || []).map(course => (
                      <option key={course} value={course}>{course}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>Message *</label>
                <textarea
                  value={enquiryData.message}
                  onChange={(e) => setEnquiryData(prev => ({ ...prev, message: e.target.value }))}
                  rows="4"
                  required
                  className="form-control"
                  placeholder="Tell us about your requirements and questions..."
                />
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowEnquiryForm(false)} className="btn btn-outline">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  📧 Send Enquiry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Review Modal */}
      {showReviewForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Write a Review for {institute.name}</h3>
              <button onClick={() => setShowReviewForm(false)} className="btn-close" aria-label="Close">×</button>
            </div>
            <form onSubmit={handleReviewSubmit} className="modal-body">
              <div className="form-group">
                <label>Your Rating *</label>
                <div className="rating-input">
                  {renderStars(reviewData.rating, true, (rating) => setReviewData(prev => ({ ...prev, rating })))}
                  <span className="rating-text">{reviewData.rating} out of 5 stars</span>
                </div>
              </div>
              <div className="form-group">
                <label>Review Title</label>
                <input
                  type="text"
                  value={reviewData.title}
                  onChange={(e) => setReviewData(prev => ({ ...prev, title: e.target.value }))}
                  className="form-control"
                  placeholder="Summarize your experience"
                />
              </div>
              <div className="form-group">
                <label>Your Review *</label>
                <textarea
                  value={reviewData.comment}
                  onChange={(e) => setReviewData(prev => ({ ...prev, comment: e.target.value }))}
                  rows="5"
                  required
                  className="form-control"
                  placeholder="Share your experience with this institute..."
                />
              </div>
              <div className="modal-footer">
                <button type="button" onClick={() => setShowReviewForm(false)} className="btn btn-outline">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  ⭐ Submit Review
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default InstituteDetail;
