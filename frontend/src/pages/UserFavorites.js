// src/pages/UserFavorites.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './UserFavorites.css';

const UserFavorites = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedInstitutes, setSelectedInstitutes] = useState([]);
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [sortBy, setSortBy] = useState('name'); // 'name', 'rating', 'fees'
  const [filterCategory, setFilterCategory] = useState('all');

  // Mock favorites data with real institute data
  const mockFavorites = [
    {
      id: '1',
      instituteId: '3',
      name: 'IIT Bombay',
      category: 'engineering',
      type: 'Engineering College',
      description: 'Premier engineering institute known for its research and academic excellence in technical education.',
      location: 'Mumbai, Maharashtra',
      rating: 4.9,
      totalReviews: 200,
      fees: 220000,
      students: 11000,
      established: 1958,
      facilities: ['Hostel', 'Library', 'Sports Complex', 'Research Center'],
      courses: ['B.Tech Computer Science', 'B.Tech Mechanical', 'M.Tech', 'PhD'],
      image: '🔬',
      tags: ['Top Ranked', 'IIT', 'Research Focus'],
      savedDate: '2024-01-15'
    },
    {
      id: '2',
      instituteId: '10',
      name: 'AIIMS Delhi',
      category: 'medical',
      type: 'Medical College',
      description: 'Premier medical institute and hospital, consistently ranked as India\'s best medical college with world-class facilities.',
      location: 'New Delhi, Delhi',
      rating: 4.9,
      totalReviews: 160,
      fees: 15000,
      students: 1200,
      established: 1956,
      facilities: ['Hospital', 'Research Center', 'Library', 'Hostel'],
      courses: ['MBBS', 'MD', 'MS', 'DM'],
      image: '🏥',
      tags: ['Government', 'Medical', 'Research'],
      savedDate: '2024-01-12'
    },
    {
      id: '3',
      instituteId: '4',
      name: 'Christ University',
      category: 'university',
      type: 'Private University',
      description: 'Renowned private university offering professional courses with excellent placement records and international collaborations.',
      location: 'Bangalore, Karnataka',
      rating: 4.5,
      totalReviews: 150,
      fees: 195000,
      students: 18000,
      established: 1969,
      facilities: ['Hostel', 'Library', 'Sports', 'Auditorium'],
      courses: ['BBA', 'BCA', 'B.Com', 'MBA'],
      image: '✝️',
      tags: ['Private', 'International', 'Placements'],
      savedDate: '2024-01-10'
    },
    {
      id: '4',
      instituteId: '1',
      name: 'Delhi Public School',
      category: 'school',
      type: 'School',
      description: 'One of the leading schools in the city with excellent academic records and state-of-the-art infrastructure.',
      location: 'New Delhi, Delhi',
      rating: 4.5,
      totalReviews: 120,
      fees: 85000,
      students: 4200,
      established: 1949,
      facilities: ['Library', 'Sports', 'Laboratory', 'Computer Lab'],
      courses: ['CBSE Primary', 'Science Stream', 'Commerce Stream'],
      image: '🏫',
      tags: ['CBSE', 'Co-ed', 'Infrastructure'],
      savedDate: '2024-01-08'
    },
    {
      id: '5',
      instituteId: '6',
      name: 'Symbiosis International University',
      category: 'university',
      type: 'Deemed University',
      description: 'Multidisciplinary university known for its diverse courses and international collaborations with global universities.',
      location: 'Pune, Maharashtra',
      rating: 4.4,
      totalReviews: 180,
      fees: 350000,
      students: 25000,
      established: 1971,
      facilities: ['Hostel', 'Library', 'Sports Complex', 'Medical Center'],
      courses: ['Management', 'Law', 'Design', 'Health Sciences'],
      image: '🌍',
      tags: ['International', 'Diverse', 'Campus'],
      savedDate: '2024-01-05'
    },
    {
      id: '6',
      instituteId: '9',
      name: 'National Law School of India University',
      category: 'law',
      type: 'Law School',
      description: 'India\'s premier law school known for producing top legal professionals, judges, and legal scholars.',
      location: 'Bangalore, Karnataka',
      rating: 4.8,
      totalReviews: 75,
      fees: 240000,
      students: 800,
      established: 1987,
      facilities: ['Law Library', 'Moot Court', 'Hostel', 'Research Center'],
      courses: ['BA LLB', 'LLM', 'PhD in Law'],
      image: '⚖️',
      tags: ['Law', 'Premier', 'Research'],
      savedDate: '2024-01-03'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setFavorites(mockFavorites);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredAndSortedFavorites = favorites
    .filter(favorite => 
      filterCategory === 'all' || favorite.category === filterCategory
    )
    .sort((a, b) => {
      switch (sortBy) {
        case 'rating':
          return b.rating - a.rating;
        case 'fees':
          return a.fees - b.fees;
        case 'name':
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const handleRemoveFavorite = (favoriteId, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to remove this institute from favorites?')) {
      setFavorites(favorites.filter(fav => fav.id !== favoriteId));
    }
  };

  const handleToggleSelect = (favoriteId, e) => {
    e.stopPropagation();
    setSelectedInstitutes(prev => 
      prev.includes(favoriteId) 
        ? prev.filter(id => id !== favoriteId)
        : [...prev, favoriteId]
    );
  };

  const handleCompare = () => {
    if (selectedInstitutes.length >= 2) {
      const instituteIds = selectedInstitutes.join(',');
      navigate(`/compare?institutes=${instituteIds}`);
    }
  };

  const handleClearSelection = () => {
    setSelectedInstitutes([]);
  };

  const handleViewInstitute = (instituteId) => {
    navigate(`/institute/${instituteId}`);
  };

  const renderStars = (rating) => {
    return (
      <div className="rating-stars">
        {[...Array(5)].map((_, index) => (
          <span 
            key={index} 
            className={`star ${index < Math.floor(rating) ? 'filled' : ''}`}
          >
            {index < Math.floor(rating) ? '★' : '☆'}
          </span>
        ))}
        <span className="rating-value">({rating.toFixed(1)})</span>
      </div>
    );
  };

  const getCategoryIcon = (category) => {
    const categoryIcons = {
      school: '🏫',
      engineering: '🔬',
      medical: '🏥',
      management: '💼',
      law: '⚖️',
      design: '🎨',
      university: '🎓',
      college: '📚'
    };
    return categoryIcons[category] || '🏢';
  };

  const categories = [
    { value: 'all', label: 'All Categories', count: favorites.length },
    { value: 'school', label: 'Schools', count: favorites.filter(f => f.category === 'school').length },
    { value: 'engineering', label: 'Engineering', count: favorites.filter(f => f.category === 'engineering').length },
    { value: 'medical', label: 'Medical', count: favorites.filter(f => f.category === 'medical').length },
    { value: 'university', label: 'Universities', count: favorites.filter(f => f.category === 'university').length },
    { value: 'law', label: 'Law', count: favorites.filter(f => f.category === 'law').length }
  ];

  const stats = {
    total: favorites.length,
    categories: categories.length - 1,
    averageRating: (favorites.reduce((sum, fav) => sum + fav.rating, 0) / favorites.length).toFixed(1)
  };

  if (loading) {
    return (
      <div className="user-favorites loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your favorites...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-favorites">
      {/* Header Section */}
      <div className="favorites-header">
        <div className="header-content">
          <button onClick={() => navigate('/user/dashboard')} className="back-button">
            ← Back to Dashboard
          </button>
          <div className="header-main">
            <div className="header-text">
              <h1>My Favorites ❤️</h1>
              <p>Your saved institutes - compare, explore, and make informed decisions</p>
            </div>
            <div className="header-stats">
              <div className="stat-card">
                <div className="stat-icon">❤️</div>
                <div className="stat-content">
                  <h3>{stats.total}</h3>
                  <p>Saved Institutes</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <h3>{stats.categories}</h3>
                  <p>Categories</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-content">
                  <h3>{stats.averageRating}</h3>
                  <p>Avg Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Selection Toolbar */}
      {selectedInstitutes.length > 0 && (
        <div className="selection-toolbar">
          <div className="toolbar-content">
            <div className="selection-info">
              <span className="selected-count">
                {selectedInstitutes.length} institute{selectedInstitutes.length !== 1 ? 's' : ''} selected
              </span>
            </div>
            <div className="toolbar-actions">
              <button 
                className="btn btn-primary"
                onClick={handleCompare}
                disabled={selectedInstitutes.length < 2}
              >
                ⚖️ Compare Selected ({selectedInstitutes.length})
              </button>
              <button 
                className="btn btn-outline"
                onClick={handleClearSelection}
              >
                ✕ Clear Selection
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="favorites-content">
        {/* Controls Section */}
        <div className="controls-section">
          <div className="view-controls">
            <div className="view-toggle">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                ◼️ Grid
              </button>
              <button 
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                ☰ List
              </button>
            </div>
          </div>

          <div className="filter-controls">
            <div className="filter-group">
              <label>Sort by:</label>
              <select 
                value={sortBy} 
                onChange={(e) => setSortBy(e.target.value)}
                className="filter-select"
              >
                <option value="name">Name</option>
                <option value="rating">Rating</option>
                <option value="fees">Fees (Low to High)</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Category:</label>
              <select 
                value={filterCategory} 
                onChange={(e) => setFilterCategory(e.target.value)}
                className="filter-select"
              >
                {categories.map(category => (
                  <option key={category.value} value={category.value}>
                    {category.label} ({category.count})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Category Filters */}
        <div className="category-filters">
          {categories.map(category => (
            <button
              key={category.value}
              className={`category-filter ${filterCategory === category.value ? 'active' : ''}`}
              onClick={() => setFilterCategory(category.value)}
            >
              <span className="category-icon">
                {getCategoryIcon(category.value)}
              </span>
              <span className="category-label">{category.label}</span>
              <span className="category-count">{category.count}</span>
            </button>
          ))}
        </div>

        {/* Favorites Grid/List */}
        <div className={`favorites-container ${viewMode}`}>
          {filteredAndSortedFavorites.length > 0 ? (
            filteredAndSortedFavorites.map(favorite => (
              <div 
                key={favorite.id}
                className={`favorite-card ${selectedInstitutes.includes(favorite.id) ? 'selected' : ''}`}
                onClick={() => handleViewInstitute(favorite.instituteId)}
              >
                {/* Selection Checkbox */}
                <div 
                  className="selection-checkbox"
                  onClick={(e) => handleToggleSelect(favorite.id, e)}
                >
                  <input 
                    type="checkbox" 
                    checked={selectedInstitutes.includes(favorite.id)}
                    onChange={() => {}} // Handled by onClick
                  />
                  <span className="checkmark"></span>
                </div>

                {/* Remove Button */}
                <button 
                  className="remove-btn"
                  onClick={(e) => handleRemoveFavorite(favorite.id, e)}
                  title="Remove from favorites"
                >
                  ❤️
                </button>

                {/* Institute Image/Icon */}
                <div className="institute-image">
                  <div className="image-placeholder">
                    {favorite.image}
                  </div>
                  <div className="category-badge">
                    {getCategoryIcon(favorite.category)}
                  </div>
                </div>

                {/* Institute Info */}
                <div className="institute-info">
                  <h3>{favorite.name}</h3>
                  <p className="institute-type">{favorite.type}</p>
                  <p className="institute-location">📍 {favorite.location}</p>
                  
                  <div className="institute-rating">
                    {renderStars(favorite.rating)}
                    <span className="review-count">({favorite.totalReviews} reviews)</span>
                  </div>

                  <p className="institute-description">
                    {favorite.description}
                  </p>

                  <div className="institute-details">
                    <div className="detail-item">
                      <span className="detail-label">🎓 Students:</span>
                      <span className="detail-value">{favorite.students.toLocaleString()}</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">💰 Fees:</span>
                      <span className="detail-value">₹{favorite.fees?.toLocaleString()}/year</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-label">📅 Est:</span>
                      <span className="detail-value">{favorite.established}</span>
                    </div>
                  </div>

                  <div className="institute-tags">
                    {favorite.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>

                  <div className="institute-facilities">
                    {favorite.facilities.slice(0, 3).map((facility, index) => (
                      <span key={index} className="facility-tag">🏢 {facility}</span>
                    ))}
                    {favorite.facilities.length > 3 && (
                      <span className="facility-more">+{favorite.facilities.length - 3} more</span>
                    )}
                  </div>

                  <div className="saved-date">
                    Saved on {new Date(favorite.savedDate).toLocaleDateString()}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="action-buttons">
                  <button 
                    className="btn btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewInstitute(favorite.instituteId);
                    }}
                  >
                    View Details
                  </button>
                  <button 
                    className="btn btn-outline"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Add to compare functionality
                      handleToggleSelect(favorite.id, e);
                    }}
                  >
                    {selectedInstitutes.includes(favorite.id) ? 'Selected' : 'Compare'}
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">
              <div className="empty-icon">❤️</div>
              <h3>No favorites found</h3>
              <p>
                {filterCategory === 'all' 
                  ? "You haven't saved any institutes yet. Start exploring to build your favorites list!"
                  : `You don't have any ${filterCategory} institutes in your favorites.`
                }
              </p>
              <div className="empty-actions">
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/search')}
                >
                  🔍 Explore Institutes
                </button>
                {filterCategory !== 'all' && (
                  <button 
                    className="btn btn-outline"
                    onClick={() => setFilterCategory('all')}
                  >
                    View All Favorites
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions Sidebar */}
        <div className="favorites-sidebar">
          <div className="sidebar-card">
            <h3>Quick Actions</h3>
            <div className="action-buttons-vertical">
              <button 
                className="btn btn-primary full-width"
                onClick={() => navigate('/search')}
              >
                🔍 Find More Institutes
              </button>
              <button 
                className="btn btn-outline full-width"
                onClick={handleCompare}
                disabled={selectedInstitutes.length < 2}
              >
                ⚖️ Compare Selected
              </button>
              <button 
                className="btn btn-outline full-width"
                onClick={() => navigate('/user/dashboard')}
              >
                📊 Back to Dashboard
              </button>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Favorites Tips</h3>
            <div className="tips-list">
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Select 2-4 institutes to compare features side by side</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Use categories to filter institutes by type</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Check reviews and ratings before making decisions</p>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Comparison Stats</h3>
            <div className="comparison-stats">
              <div className="stat-item">
                <span className="stat-label">Institutes Ready to Compare</span>
                <span className="stat-value">
                  {selectedInstitutes.length}/4
                </span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Categories in Favorites</span>
                <span className="stat-value">{stats.categories}</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Total Saved</span>
                <span className="stat-value">{stats.total}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserFavorites;