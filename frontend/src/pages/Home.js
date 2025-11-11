import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { instituteService } from '../services/instituteService';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchTerm) params.append('search', searchTerm);
    if (location) params.append('city', location);
    if (category) params.append('category', category);
    
    navigate(`/institutes?${params.toString()}`);
  };

  const categories = [
    { name: 'Schools', value: 'school', icon: '🏫', count: '5,000+' },
    { name: 'Colleges', value: 'college', icon: '🎓', count: '2,000+' },
    { name: 'Universities', value: 'university', icon: '🏛️', count: '500+' },
    { name: 'Coaching Centers', value: 'coaching', icon: '📚', count: '3,000+' },
    { name: 'Preschools', value: 'preschool', icon: '👶', count: '1,500+' },
  ];

  const features = [
    {
      icon: '🔍',
      title: 'Smart Search',
      description: 'Find the perfect institute with advanced filters and search options.'
    },
    {
      icon: '⭐',
      title: 'Verified Reviews',
      description: 'Read genuine reviews from students and parents to make informed decisions.'
    },
    {
      icon: '📊',
      title: 'Detailed Profiles',
      description: 'Comprehensive information about courses, facilities, fees, and more.'
    },
    {
      icon: '💬',
      title: 'Direct Contact',
      description: 'Connect directly with institutes through enquiries and messages.'
    }
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Find Your Perfect
              <span className="gradient-text"> Educational Institute</span>
            </h1>
            <p className="hero-description">
              Discover thousands of schools, colleges, and coaching centers with verified reviews, 
              detailed information, and direct contact options. Your educational journey starts here.
            </p>
            
            {/* Search Form */}
            <form onSubmit={handleSearch} className="search-form">
              <div className="search-input-group">
                <div className="search-input">
                  <span className="search-icon">🔍</span>
                  <input
                    type="text"
                    placeholder="Search by institute name, course, or board..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="search-input">
                  <span className="search-icon">📍</span>
                  <input
                    type="text"
                    placeholder="City or location..."
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>
                <div className="search-input">
                  <span className="search-icon">🏫</span>
                  <select 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)}
                  >
                    <option value="">All Categories</option>
                    <option value="school">School</option>
                    <option value="college">College</option>
                    <option value="university">University</option>
                    <option value="coaching">Coaching Center</option>
                    <option value="preschool">Preschool</option>
                  </select>
                </div>
                <button type="submit" className="btn btn-primary btn-lg search-btn">
                  Search Institutes
                </button>
              </div>
            </form>

            <div className="hero-stats">
              <div className="stat">
                <strong>10,000+</strong>
                <span>Institutes</span>
              </div>
              <div className="stat">
                <strong>50,000+</strong>
                <span>Reviews</span>
              </div>
              <div className="stat">
                <strong>100+</strong>
                <span>Cities</span>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-background">
          <div className="floating-shape shape-1"></div>
          <div className="floating-shape shape-2"></div>
          <div className="floating-shape shape-3"></div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">Browse by Category</h2>
          <p className="section-description">
            Explore educational institutes across different categories
          </p>
          <div className="categories-grid">
            {categories.map((category) => (
              <Link 
                key={category.value} 
                to={`/institutes?category=${category.value}`}
                className="category-card"
              >
                <div className="category-icon">{category.icon}</div>
                <h3>{category.name}</h3>
                <p>{category.count} Institutes</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose EduList?</h2>
          <p className="section-description">
            We make finding the right educational institute simple and reliable
          </p>
          <div className="features-grid">
            {features.map((feature, index) => (
              <div key={index} className="feature-card">
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Find Your Perfect Institute?</h2>
            <p>Join thousands of students and parents who have found their ideal educational path with EduList.</p>
            <div className="cta-buttons">
              <Link to="/institutes" className="btn btn-primary btn-lg">
                Browse Institutes
              </Link>
              <Link to="/register" className="btn btn-outline btn-lg">
                Register Your Institute
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;