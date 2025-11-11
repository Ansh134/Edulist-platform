// src/pages/CompareInstitutes.js
import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './CompareInstitutes.css';

const CompareInstitutes = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [institutes, setInstitutes] = useState([]);
  const [selectedInstitutes, setSelectedInstitutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [comparisonData, setComparisonData] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');

  // Mock institutes data for comparison
  const mockInstitutes = [
    {
      id: '3',
      name: 'IIT Bombay',
      category: 'engineering',
      type: 'Engineering College',
      description: 'Premier engineering institute known for its research and academic excellence in technical education.',
      location: 'Mumbai, Maharashtra',
      rating: 4.9,
      totalReviews: 200,
      fees: {
        tuition: 220000,
        hostel: 80000,
        total: 300000
      },
      students: 11000,
      established: 1958,
      accreditation: 'A++',
      placement: {
        rate: 92,
        average: 1250000,
        highest: 4500000,
        topRecruiters: ['Microsoft', 'Google', 'Amazon', 'Goldman Sachs']
      },
      facilities: ['Hostel', 'Library', 'Sports Complex', 'Research Center', 'Incubation Center'],
      courses: ['B.Tech Computer Science', 'B.Tech Mechanical', 'M.Tech', 'PhD'],
      faculty: {
        total: 650,
        phd: 95,
        studentRatio: 17
      },
      infrastructure: {
        campusArea: '550 acres',
        labs: 45,
        hostels: 15,
        libraries: 3
      },
      image: '🔬',
      tags: ['Top Ranked', 'IIT', 'Research Focus'],
      ranking: '1st in Engineering'
    },
    {
      id: '10',
      name: 'AIIMS Delhi',
      category: 'medical',
      type: 'Medical College',
      description: 'Premier medical institute and hospital, consistently ranked as India\'s best medical college with world-class facilities.',
      location: 'New Delhi, Delhi',
      rating: 4.9,
      totalReviews: 160,
      fees: {
        tuition: 15000,
        hostel: 50000,
        total: 65000
      },
      students: 1200,
      established: 1956,
      accreditation: 'A++',
      placement: {
        rate: 98,
        average: 0,
        highest: 0,
        topRecruiters: ['Government Hospitals', 'Research Institutes', 'Private Hospitals']
      },
      facilities: ['Hospital', 'Research Center', 'Library', 'Hostel', 'Sports Complex'],
      courses: ['MBBS', 'MD', 'MS', 'DM', 'MCh'],
      faculty: {
        total: 450,
        phd: 90,
        studentRatio: 3
      },
      infrastructure: {
        campusArea: '150 acres',
        labs: 35,
        hostels: 8,
        libraries: 2
      },
      image: '🏥',
      tags: ['Government', 'Medical', 'Research'],
      ranking: '1st in Medical'
    },
    {
      id: '4',
      name: 'Christ University',
      category: 'university',
      type: 'Private University',
      description: 'Renowned private university offering professional courses with excellent placement records and international collaborations.',
      location: 'Bangalore, Karnataka',
      rating: 4.5,
      totalReviews: 150,
      fees: {
        tuition: 195000,
        hostel: 85000,
        total: 280000
      },
      students: 18000,
      established: 1969,
      accreditation: 'A+',
      placement: {
        rate: 85,
        average: 650000,
        highest: 2200000,
        topRecruiters: ['Infosys', 'TCS', 'Deloitte', 'Accenture']
      },
      facilities: ['Hostel', 'Library', 'Sports', 'Auditorium', 'Computer Center'],
      courses: ['BBA', 'BCA', 'B.Com', 'MBA', 'MCA'],
      faculty: {
        total: 800,
        phd: 70,
        studentRatio: 22
      },
      infrastructure: {
        campusArea: '25 acres',
        labs: 25,
        hostels: 12,
        libraries: 2
      },
      image: '✝️',
      tags: ['Private', 'International', 'Placements'],
      ranking: 'Top 10 Private Universities'
    },
    {
      id: '6',
      name: 'Symbiosis International University',
      category: 'university',
      type: 'Deemed University',
      description: 'Multidisciplinary university known for its diverse courses and international collaborations with global universities.',
      location: 'Pune, Maharashtra',
      rating: 4.4,
      totalReviews: 180,
      fees: {
        tuition: 350000,
        hostel: 120000,
        total: 470000
      },
      students: 25000,
      established: 1971,
      accreditation: 'A+',
      placement: {
        rate: 88,
        average: 850000,
        highest: 2800000,
        topRecruiters: ['Microsoft', 'IBM', 'Capgemini', 'Wipro']
      },
      facilities: ['Hostel', 'Library', 'Sports Complex', 'Medical Center', 'Auditorium'],
      courses: ['Management', 'Law', 'Design', 'Health Sciences', 'Engineering'],
      faculty: {
        total: 1200,
        phd: 65,
        studentRatio: 21
      },
      infrastructure: {
        campusArea: '300 acres',
        labs: 40,
        hostels: 18,
        libraries: 4
      },
      image: '🌍',
      tags: ['International', 'Diverse', 'Campus'],
      ranking: 'Top 15 Deemed Universities'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setInstitutes(mockInstitutes);
      
      // Get institutes from URL parameters or use first 4 as default
      const urlInstitutes = searchParams.get('institutes');
      let initialSelection = [];
      
      if (urlInstitutes) {
        const instituteIds = urlInstitutes.split(',');
        initialSelection = mockInstitutes.filter(inst => instituteIds.includes(inst.id));
      } else {
        initialSelection = mockInstitutes.slice(0, 3);
      }
      
      setSelectedInstitutes(initialSelection);
      setLoading(false);
    }, 1000);
  }, [searchParams]);

  useEffect(() => {
    if (selectedInstitutes.length > 0) {
      generateComparisonData();
    }
  }, [selectedInstitutes, activeTab]);

  const generateComparisonData = () => {
    const data = [
      {
        category: 'Basic Information',
        fields: [
          { label: 'Institute Name', key: 'name', type: 'text' },
          { label: 'Type', key: 'type', type: 'text' },
          { label: 'Location', key: 'location', type: 'text' },
          { label: 'Established', key: 'established', type: 'text' },
          { label: 'Accreditation', key: 'accreditation', type: 'badge' },
          { label: 'Overall Rating', key: 'rating', type: 'rating' }
        ]
      },
      {
        category: 'Fees & Costs',
        fields: [
          { label: 'Tuition Fees', key: 'fees.tuition', type: 'currency' },
          { label: 'Hostel Fees', key: 'fees.hostel', type: 'currency' },
          { label: 'Total Annual Cost', key: 'fees.total', type: 'currency' }
        ]
      },
      {
        category: 'Placements',
        fields: [
          { label: 'Placement Rate', key: 'placement.rate', type: 'percentage' },
          { label: 'Average Package', key: 'placement.average', type: 'currency' },
          { label: 'Highest Package', key: 'placement.highest', type: 'currency' },
          { label: 'Top Recruiters', key: 'placement.topRecruiters', type: 'list' }
        ]
      },
      {
        category: 'Infrastructure',
        fields: [
          { label: 'Campus Area', key: 'infrastructure.campusArea', type: 'text' },
          { label: 'Labs', key: 'infrastructure.labs', type: 'number' },
          { label: 'Hostels', key: 'infrastructure.hostels', type: 'number' },
          { label: 'Libraries', key: 'infrastructure.libraries', type: 'number' }
        ]
      },
      {
        category: 'Faculty',
        fields: [
          { label: 'Total Faculty', key: 'faculty.total', type: 'number' },
          { label: 'PhD Faculty %', key: 'faculty.phd', type: 'percentage' },
          { label: 'Student-Faculty Ratio', key: 'faculty.studentRatio', type: 'ratio' }
        ]
      },
      {
        category: 'Facilities',
        fields: [
          { label: 'Available Facilities', key: 'facilities', type: 'list' }
        ]
      }
    ];
    
    setComparisonData(data);
  };

  const handleAddInstitute = (institute) => {
    if (selectedInstitutes.length < 4 && !selectedInstitutes.find(inst => inst.id === institute.id)) {
      setSelectedInstitutes(prev => [...prev, institute]);
    }
  };

  const handleRemoveInstitute = (instituteId) => {
    setSelectedInstitutes(prev => prev.filter(inst => inst.id !== instituteId));
  };

  const getValueByPath = (obj, path) => {
    return path.split('.').reduce((current, key) => current?.[key], obj);
  };

  const renderFieldValue = (institute, field) => {
    const value = getValueByPath(institute, field.key);
    
    switch (field.type) {
      case 'rating':
        return (
          <div className="rating-display">
            <span className="rating-value">{value}</span>
            <div className="rating-stars">
              {[...Array(5)].map((_, index) => (
                <span key={index} className={`star ${index < Math.floor(value) ? 'filled' : ''}`}>
                  {index < Math.floor(value) ? '★' : '☆'}
                </span>
              ))}
            </div>
          </div>
        );
      
      case 'currency':
        return value > 0 ? `₹${value.toLocaleString()}` : 'Not Applicable';
      
      case 'percentage':
        return `${value}%`;
      
      case 'badge':
        return <span className={`badge ${value === 'A++' ? 'excellent' : value === 'A+' ? 'good' : 'average'}`}>{value}</span>;
      
      case 'list':
        return Array.isArray(value) ? (
          <div className="list-values">
            {value.slice(0, 3).map((item, index) => (
              <span key={index} className="list-item">{item}</span>
            ))}
            {value.length > 3 && <span className="more-items">+{value.length - 3} more</span>}
          </div>
        ) : value;
      
      case 'number':
      case 'text':
      default:
        return value || 'N/A';
    }
  };

  const findBestValue = (field, type) => {
    const values = selectedInstitutes.map(inst => getValueByPath(inst, field.key));
    
    if (type === 'currency' || type === 'number') {
      // For fees, lower is better; for packages, higher is better
      if (field.key.includes('fees')) {
        return Math.min(...values.filter(v => v > 0));
      } else {
        return Math.max(...values.filter(v => v > 0));
      }
    } else if (type === 'percentage' || type === 'rating') {
      return Math.max(...values);
    }
    
    return null;
  };

  const getCategoryIcon = (category) => {
    const icons = {
      'Basic Information': '📋',
      'Fees & Costs': '💰',
      'Placements': '💼',
      'Infrastructure': '🏢',
      'Faculty': '👨‍🏫',
      'Facilities': '⚙️'
    };
    return icons[category] || '📊';
  };

  if (loading) {
    return (
      <div className="compare-institutes loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading comparison data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="compare-institutes">
      {/* Header Section */}
      <div className="compare-header">
        <div className="header-content">
          <button onClick={() => navigate('/user/dashboard')} className="back-button">
            ← Back to Dashboard
          </button>
          <div className="header-main">
            <div className="header-text">
              <h1>Compare Institutes ⚖️</h1>
              <p>Side-by-side comparison to help you make the best educational decision</p>
            </div>
            <div className="header-stats">
              <div className="stat-card">
                <div className="stat-icon">🏫</div>
                <div className="stat-content">
                  <h3>{selectedInstitutes.length}</h3>
                  <p>Institutes</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-content">
                  <h3>{comparisonData.length}</h3>
                  <p>Categories</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-content">
                  <h3>
                    {selectedInstitutes.length > 0 
                      ? (selectedInstitutes.reduce((sum, inst) => sum + inst.rating, 0) / selectedInstitutes.length).toFixed(1)
                      : '0.0'
                    }
                  </h3>
                  <p>Avg Rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Institute Selection */}
      <div className="institute-selection">
        <div className="selection-header">
          <h3>Selected Institutes ({selectedInstitutes.length}/4)</h3>
          <p>Choose up to 4 institutes to compare</p>
        </div>
        
        <div className="selected-institutes">
          {selectedInstitutes.map(institute => (
            <div key={institute.id} className="selected-institute">
              <div className="institute-card">
                <button 
                  className="remove-btn"
                  onClick={() => handleRemoveInstitute(institute.id)}
                  title="Remove from comparison"
                >
                  ✕
                </button>
                <div className="institute-image">
                  {institute.image}
                </div>
                <h4>{institute.name}</h4>
                <p className="institute-type">{institute.type}</p>
                <div className="institute-rating">
                  <span className="rating">{institute.rating}</span>
                  <span className="reviews">({institute.totalReviews} reviews)</span>
                </div>
              </div>
            </div>
          ))}
          
          {selectedInstitutes.length < 4 && (
            <div className="add-institute">
              <div className="add-card" onClick={() => navigate('/user/favorites')}>
                <div className="add-icon">+</div>
                <p>Add Institute</p>
                <span>From Favorites</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Comparison Tabs */}
      <div className="comparison-tabs">
        <button 
          className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          📊 Overview
        </button>
        <button 
          className={`tab-button ${activeTab === 'fees' ? 'active' : ''}`}
          onClick={() => setActiveTab('fees')}
        >
          💰 Fees & Costs
        </button>
        <button 
          className={`tab-button ${activeTab === 'placements' ? 'active' : ''}`}
          onClick={() => setActiveTab('placements')}
        >
          💼 Placements
        </button>
        <button 
          className={`tab-button ${activeTab === 'infrastructure' ? 'active' : ''}`}
          onClick={() => setActiveTab('infrastructure')}
        >
          🏢 Infrastructure
        </button>
      </div>

      {/* Comparison Table */}
      {selectedInstitutes.length > 0 ? (
        <div className="comparison-table">
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th className="category-column">Comparison Criteria</th>
                  {selectedInstitutes.map(institute => (
                    <th key={institute.id} className="institute-column">
                      <div className="institute-header">
                        <div className="institute-image">{institute.image}</div>
                        <h4>{institute.name}</h4>
                        <button 
                          className="view-details-btn"
                          onClick={() => navigate(`/institute/${institute.id}`)}
                        >
                          View Details
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparisonData
                  .filter(category => 
                    activeTab === 'overview' || 
                    category.category.toLowerCase().includes(activeTab)
                  )
                  .map(category => (
                    <React.Fragment key={category.category}>
                      <tr className="category-row">
                        <td colSpan={selectedInstitutes.length + 1} className="category-header">
                          <span className="category-icon">
                            {getCategoryIcon(category.category)}
                          </span>
                          {category.category}
                        </td>
                      </tr>
                      {category.fields.map(field => {
                        const bestValue = findBestValue(field, field.type);
                        return (
                          <tr key={field.label} className="data-row">
                            <td className="field-label">{field.label}</td>
                            {selectedInstitutes.map(institute => {
                              const value = getValueByPath(institute, field.key);
                              const isBest = value === bestValue && bestValue !== null;
                              return (
                                <td key={institute.id} className={`field-value ${isBest ? 'best-value' : ''}`}>
                                  {renderFieldValue(institute, field)}
                                  {isBest && <span className="best-badge">Best</span>}
                                </td>
                              );
                            })}
                          </tr>
                        );
                      })}
                    </React.Fragment>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="empty-comparison">
          <div className="empty-content">
            <div className="empty-icon">⚖️</div>
            <h3>No Institutes Selected</h3>
            <p>Add institutes to start comparing their features, fees, and placements</p>
            <div className="empty-actions">
              <button 
                className="btn btn-primary"
                onClick={() => navigate('/user/favorites')}
              >
                📚 Choose from Favorites
              </button>
              <button 
                className="btn btn-outline"
                onClick={() => navigate('/search')}
              >
                🔍 Explore More Institutes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Quick Insights */}
      {selectedInstitutes.length >= 2 && (
        <div className="quick-insights">
          <h3>Quick Insights 💡</h3>
          <div className="insights-grid">
            <div className="insight-card">
              <div className="insight-icon">💰</div>
              <div className="insight-content">
                <h4>Most Affordable</h4>
                <p>
                  {selectedInstitutes.reduce((min, inst) => 
                    inst.fees.total < min.fees.total ? inst : min
                  ).name}
                </p>
              </div>
            </div>
            <div className="insight-card">
              <div className="insight-icon">⭐</div>
              <div className="insight-content">
                <h4>Highest Rated</h4>
                <p>
                  {selectedInstitutes.reduce((max, inst) => 
                    inst.rating > max.rating ? inst : max
                  ).name}
                </p>
              </div>
            </div>
            <div className="insight-card">
              <div className="insight-icon">💼</div>
              <div className="insight-content">
                <h4>Best Placements</h4>
                <p>
                  {selectedInstitutes.filter(inst => inst.placement.average > 0)
                    .reduce((max, inst) => 
                      inst.placement.average > max.placement.average ? inst : max
                    ).name}
                </p>
              </div>
            </div>
            <div className="insight-card">
              <div className="insight-icon">🎓</div>
              <div className="insight-content">
                <h4>Best Faculty Ratio</h4>
                <p>
                  {selectedInstitutes.reduce((best, inst) => 
                    inst.faculty.studentRatio < best.faculty.studentRatio ? inst : best
                  ).name}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Action Section */}
      <div className="action-section">
        <div className="action-content">
          <div className="action-text">
            <h3>Ready to make your decision?</h3>
            <p>Based on your comparison, take the next step in your educational journey</p>
          </div>
          <div className="action-buttons">
            <button 
              className="btn btn-primary"
              onClick={() => navigate('/search')}
            >
              🔍 Explore More Options
            </button>
            <button 
              className="btn btn-outline"
              onClick={() => navigate('/user/favorites')}
            >
              📚 Manage Favorites
            </button>
            <button 
              className="btn btn-secondary"
              onClick={() => window.print()}
            >
              🖨️ Print Comparison
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompareInstitutes;