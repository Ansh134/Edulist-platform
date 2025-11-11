import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { instituteService } from '../services/instituteService';
import './Institutes.css';

const Institutes = () => {
  const [institutes, setInstitutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    city: '',
    minRating: ''
  });

  // Fetch institutes whenever filters change (with debounce)
  useEffect(() => {
    const timeout = setTimeout(fetchInstitutes, 500); // wait 500ms after last change
    return () => clearTimeout(timeout);
  }, [filters]);

  const fetchInstitutes = async () => {
    setLoading(true);
    try {
      console.log('Fetching institutes with filters:', filters);
      const data = await instituteService.getInstitutes(filters);
      console.log('Received institutes:', data.institutes?.length || 0);
      setInstitutes(data.institutes || []);
    } catch (error) {
      console.error('Error fetching institutes:', error);
      setInstitutes([]);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      search: '',
      category: '',
      city: '',
      minRating: ''
    });
  };

  // Quick filter options
  const quickFilters = [
    { label: '🏫 Schools', category: 'school' },
    { label: '🎓 Colleges', category: 'college' },
    { label: '🏛️ Universities', category: 'university' },
    { label: '⚕️ Medical', category: 'medical' },
    { label: '🔧 Engineering', category: 'engineering' },
    { label: '💼 Management', category: 'management' }
  ];

  const handleQuickFilter = (category) => {
    setFilters(prev => ({ ...prev, category }));
  };

  const handleSaveInstitute = (id) => {
    // Toggle favorite locally (you can connect to API here)
    setInstitutes(prev =>
      prev.map(inst =>
        inst._id === id ? { ...inst, isFavorite: !inst.isFavorite } : inst
      )
    );
  };

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading institutes...</p>
      </div>
    );
  }

  return (
    <div className="institutes-page">
      <div className="container">
        <div className="page-header">
          <h1>Find Educational Institutes</h1>
          <p>Discover the best schools, colleges, and universities across India</p>
        </div>

        {/* Quick Filters */}
        <div className="quick-filters">
          <h3>Browse by Category</h3>
          <div className="quick-filter-buttons">
            {quickFilters.map((filter, index) => (
              <button
                key={index}
                onClick={() => handleQuickFilter(filter.category)}
                className={`quick-filter-btn ${filters.category === filter.category ? 'active' : ''}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Search and Filters */}
        <div className="search-filters-section">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="search-form"
          >
            <div className="search-input-group">
              <input
                type="text"
                placeholder="Search by name, location, or course..."
                value={filters.search}
                onChange={(e) => handleFilterChange('search', e.target.value)}
                className="search-input"
              />
              <button type="submit" className="btn btn-primary search-btn">
                🔍 Search
              </button>
            </div>
          </form>

          <div className="filter-options">
            <div className="filter-group">
              <label>Category</label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="form-control"
              >
                <option value="">All Categories</option>
                <option value="school">School</option>
                <option value="college">College</option>
                <option value="university">University</option>
                <option value="engineering">Engineering</option>
                <option value="medical">Medical</option>
                <option value="management">Management</option>
                <option value="law">Law</option>
                <option value="design">Design</option>
              </select>
            </div>

            <div className="filter-group">
              <label>City</label>
              <input
                type="text"
                placeholder="Enter city..."
                value={filters.city}
                onChange={(e) => handleFilterChange('city', e.target.value)}
                className="form-control"
              />
            </div>

            <div className="filter-group">
              <label>Minimum Rating</label>
              <select
                value={filters.minRating}
                onChange={(e) => handleFilterChange('minRating', e.target.value)}
                className="form-control"
              >
                <option value="">Any Rating</option>
                <option value="4.5">4.5+ Stars</option>
                <option value="4">4+ Stars</option>
                <option value="3">3+ Stars</option>
              </select>
            </div>

            <button 
              type="button" 
              onClick={clearFilters}
              className="btn btn-outline clear-filters-btn"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Results Summary */}
        <div className="results-summary">
          <h2>
            {institutes.length} Institute{institutes.length !== 1 ? 's' : ''} Found
            {filters.search && ` for "${filters.search}"`}
            {filters.category && ` in ${filters.category}`}
            {filters.city && ` near ${filters.city}`}
            {filters.minRating && ` with ${filters.minRating}+ rating`}
          </h2>
        </div>

        {/* Institutes Grid */}
        <div className="institutes-grid">
          {institutes.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🏫</div>
              <h3>No institutes found</h3>
              <p>Try adjusting your search criteria or clearing the filters</p>
              <button onClick={clearFilters} className="btn btn-primary">
                Clear All Filters
              </button>
            </div>
          ) : (
            institutes.map((institute) => (
              <InstituteCard
                key={institute._id}
                institute={institute}
                handleSave={handleSaveInstitute}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

// Institute Card Component
const InstituteCard = ({ institute, handleSave }) => {
  const renderStars = (rating) => {
    return (
      <div className="rating-stars">
        {[...Array(5)].map((_, index) => (
          <span
            key={index}
            className={`star ${index < rating ? 'filled' : ''}`}
          >
            {index < rating ? '★' : '☆'}
          </span>
        ))}
      </div>
    );
  };

  return (
    <div className="institute-card">
      <div className="card-image">
        <img 
          src={institute.photos?.[0] || 'https://images.unsplash.com/photo-1562774053-701939374585?ixlib=rb-4.0.3&auto=format&fit=crop&w=2064&q=80'} 
          alt={institute.name}
        />
        <div className="card-badge">{institute.type}</div>
        {institute.verified && <div className="verified-badge">✅ Verified</div>}
      </div>
      
      <div className="card-content">
        <h3 className="institute-name">{institute.name}</h3>
        <p className="institute-category">{institute.category}</p>
        <p className="institute-location">
          📍 {institute.address?.city}, {institute.address?.state}
        </p>
        
        <div className="institute-rating">
          {renderStars(Math.floor(institute.rating?.average || 0))}
          <span className="rating-value">
            {institute.rating?.average?.toFixed(1) || '0.0'} 
            <span className="rating-count"> ({institute.rating?.count || 0})</span>
          </span>
        </div>
        
        <p className="institute-description">
          {institute.description?.substring(0, 120)}...
        </p>
        
        <div className="card-tags">
          {institute.courses.slice(0, 3).map((course, index) => (
            <span key={index} className="tag">{course}</span>
          ))}
          {institute.courses.length > 3 && (
            <span className="tag-more">+{institute.courses.length - 3} more</span>
          )}
        </div>
        
        <div className="institute-actions">
          <Link to={`/institute/${institute._id}`} className="btn btn-primary">
            View Details
          </Link>
          <button
            className={`btn btn-outline ${institute.isFavorite ? 'favorited' : ''}`}
            onClick={() => handleSave(institute._id)}
          >
            {institute.isFavorite ? '❤️ Saved' : '🤍 Save'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Institutes;

