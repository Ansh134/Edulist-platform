import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { instituteService } from '../services/instituteService';
import { toast } from 'react-toastify';
import './InstituteDetail.css';

const InstituteDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [institute, setInstitute] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showEnquiryForm, setShowEnquiryForm] = useState(false);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loading, setLoading] = useState(true);

  const [enquiryData, setEnquiryData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    courseInterest: '',
    message: ''
  });

  const [reviewData, setReviewData] = useState({
    rating: 5,
    title: '',
    comment: ''
  });

  useEffect(() => {
    fetchInstituteDetails();
  }, [id]);

  const fetchInstituteDetails = async () => {
    setLoading(true);
    try {
      const instituteData = await instituteService.getInstitute(id);
      if (instituteData) {
        setInstitute(instituteData);
        setIsFavorite(Math.random() > 0.5); // Mock favorite status
      } else {
        setInstitute(null);
      }
    } catch (error) {
      console.error('Error fetching institute details:', error);
      toast.error('Failed to load institute details');
    } finally {
      setLoading(false);
    }
  };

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

  const toggleFavorite = () => {
    setIsFavorite(!isFavorite);
    toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites');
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
    { id: 'overview', label: '📊 Overview' },
    { id: 'courses', label: '📚 Courses' },
    { id: 'facilities', label: '🏢 Facilities' },
    { id: 'reviews', label: '⭐ Reviews' },
    { id: 'contact', label: '📞 Contact' }
  ];

  // Mock reviews data
  const reviews = [
    {
      id: 1,
      userName: 'Amit Kumar',
      rating: 5,
      title: 'Excellent Institute',
      comment: 'Great faculty and infrastructure. My child is very happy here.',
      date: '2024-01-15',
      verified: true
    },
    {
      id: 2,
      userName: 'Priya Sharma',
      rating: 4,
      title: 'Good Education Quality',
      comment: 'Good education quality but sports facilities need improvement.',
      date: '2024-01-14',
      verified: true
    },
    {
      id: 3,
      userName: 'Rahul Verma',
      rating: 3,
      title: 'Average Experience',
      comment: 'Average experience. Campus placement could be better.',
      date: '2024-01-12',
      verified: false
    }
  ];

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading institute details...</p>
      </div>
    );
  }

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

  return (
    <div className="institute-detail">
      {/* Header Section */}
      <div className="institute-header">
        <div className="container">
          <button onClick={() => navigate(-1)} className="btn btn-outline back-btn">
            ← Back
          </button>
          <div className="header-content">
            <div className="institute-avatar large">
              {institute.image}
            </div>
            <div className="header-info">
              <h1>{institute.name}</h1>
              <div className="institute-meta">
                <span className="type-badge large">{institute.type}</span>
                <span className="location">📍 {institute.address.city}, {institute.address.state}</span>
                <span className="established">Est. {institute.established}</span>
              </div>
              <div className="rating-display">
                {renderStars(institute.rating.average)}
                <span className="rating-value">{institute.rating.average} • {institute.rating.count} reviews</span>
              </div>
              <div className="header-actions">
                <button onClick={() => setShowEnquiryForm(true)} className="btn btn-primary">
                  📧 Enquire Now
                </button>
                <button onClick={() => setShowReviewForm(true)} className="btn btn-outline">
                  ⭐ Write Review
                </button>
                <button 
                  onClick={toggleFavorite}
                  className={`btn btn-outline ${isFavorite ? 'favorited' : ''}`}
                >
                  {isFavorite ? '❤️ Saved' : '🤍 Save'}
                </button>
                <button className="btn btn-outline">
                  📤 Share
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="detail-tabs">
        <div className="container">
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
      </div>

      {/* Tab Content */}
      <div className="tab-content">
        <div className="container">
          {/* Overview Tab */}
          {activeTab === 'overview' && (
            <div className="tab-panel">
              <div className="overview-grid">
                <div className="overview-card">
                  <h3>About Institute</h3>
                  <p>{institute.description}</p>
                  
                  <div className="key-features">
                    <h4>Key Features</h4>
                    <div className="features-grid">
                      <div className="feature-item">
                        <span className="feature-icon">🎓</span>
                        <span>Experienced Faculty</span>
                      </div>
                      <div className="feature-item">
                        <span className="feature-icon">🏛️</span>
                        <span>Modern Infrastructure</span>
                      </div>
                      <div className="feature-item">
                        <span className="feature-icon">🌐</span>
                        <span>Industry Connections</span>
                      </div>
                      <div className="feature-item">
                        <span className="feature-icon">🏆</span>
                        <span>Placement Support</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="stats-grid">
                  <div className="stat-card">
                    <div className="stat-icon">👨‍🎓</div>
                    <div className="stat-content">
                      <h3>{institute.students?.toLocaleString()}</h3>
                      <p>Students</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">💰</div>
                    <div className="stat-content">
                      <h3>₹{institute.fees?.toLocaleString()}</h3>
                      <p>Annual Fees</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">⭐</div>
                    <div className="stat-content">
                      <h3>{institute.rating.average}</h3>
                      <p>Rating</p>
                    </div>
                  </div>
                  <div className="stat-card">
                    <div className="stat-icon">📅</div>
                    <div className="stat-content">
                      <h3>{institute.established}</h3>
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
                {institute.courses.map((course, index) => (
                  <div key={index} className="course-item">
                    <div className="course-icon">📚</div>
                    <div className="course-info">
                      <h4>{course}</h4>
                      <p>Comprehensive program with industry-relevant curriculum and hands-on learning experience.</p>
                      <div className="course-details">
                        <span className="detail">⏱️ Duration: 3 years</span>
                        <span className="detail">💰 Fees: ₹{institute.fees?.toLocaleString()}/year</span>
                        <span className="detail">🎯 Eligibility: 10+2 with minimum 60%</span>
                      </div>
                    </div>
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
                {institute.facilities.map((facility, index) => {
                  const facilityIcons = {
                    'Library': '📚',
                    'Sports': '⚽',
                    'Laboratory': '🔬',
                    'Computer Lab': '💻',
                    'Auditorium': '🎭',
                    'Hostel': '🏠',
                    'Cafeteria': '🍽️',
                    'Research Lab': '🔍',
                    'Sports Complex': '🏟️',
                    'Medical Center': '🏥',
                    'Incubation Center': '💡',
                    'Design Studio': '🎨',
                    'Workshop': '⚒️',
                    'Exhibition Space': '🖼️',
                    'Law Library': '⚖️',
                    'Moot Court': '🏛️',
                    'Legal Aid Clinic': '📋',
                    'Hospital': '🏥',
                    'Textile Lab': '🧵',
                    'Fashion Studio': '👗',
                    'Swimming Pool': '🏊',
                    'Equestrian': '🐎',
                    'Arts Center': '🎨',
                    'Science Lab': '🔬',
                    'Activity Center': '🎯',
                    'Smart Classes': '📱',
                    'Beach Access': '🏖️',
                    'Research Center': '🔬',
                    'Innovation Center': '💡',
                    'Boarding': '🏠',
                    'Arts Studio': '🎨'
                  };
                  
                  const icon = facilityIcons[facility] || '🏢';
                  
                  return (
                    <div key={index} className="facility-item">
                      <div className="facility-icon">{icon}</div>
                      <div className="facility-content">
                        <h4>{facility}</h4>
                        <p>State-of-the-art {facility.toLowerCase()} facilities available for students</p>
                      </div>
                    </div>
                  );
                })}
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
                    <span className="rating-number">{institute.rating.average}</span>
                    {renderStars(institute.rating.average)}
                    <span className="rating-count">Based on {institute.rating.count} reviews</span>
                  </div>
                </div>
                <button onClick={() => setShowReviewForm(true)} className="btn btn-primary">
                  Write Review
                </button>
              </div>

              <div className="reviews-list">
                {reviews.map(review => (
                  <div key={review.id} className="review-item">
                    <div className="reviewer-avatar">
                      {review.userName.charAt(0)}
                    </div>
                    <div className="review-content">
                      <div className="review-header">
                        <div>
                          <h4>{review.userName}</h4>
                          {review.verified && <span className="verified-badge">✅ Verified</span>}
                        </div>
                        <div className="review-meta">
                          {renderStars(review.rating)}
                          <span className="review-date">{review.date}</span>
                        </div>
                      </div>
                      <h5>{review.title}</h5>
                      <p>{review.comment}</p>
                      <div className="review-actions">
                        <button className="btn-like">👍 Helpful (12)</button>
                        <button className="btn-reply">💬 Reply</button>
                      </div>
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
                    <p>{institute.address.city}, {institute.address.state} - {institute.address.pincode}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <div>
                    <strong>Phone</strong>
                    <p>{institute.contact.phone}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📧</span>
                  <div>
                    <strong>Email</strong>
                    <p>{institute.contact.email}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🌐</span>
                  <div>
                    <strong>Website</strong>
                    <p>{institute.contact.website}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕒</span>
                  <div>
                    <strong>Office Hours</strong>
                    <p>Monday - Friday: 9:00 AM - 5:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="map-section">
                <h4>Location Map</h4>
                <div className="map-placeholder">
                  <div className="map-icon">🗺️</div>
                  <p>Interactive map showing institute location in {institute.address.city}</p>
                  <button className="btn btn-outline">
                    📍 Get Directions
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Enquiry Modal */}
      {showEnquiryForm && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Enquire About {institute.name}</h3>
              <button onClick={() => setShowEnquiryForm(false)} className="btn-close">×</button>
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
                    placeholder="+91 9876543210"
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
                    {institute.courses.map(course => (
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
              <button onClick={() => setShowReviewForm(false)} className="btn-close">×</button>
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