// src/components/Dashboard/Admin/InstituteManagement.js
import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import { institutesData } from '../../../data/institutesData';
import'./manage.css';
const InstituteManagement = ({ stats, onUpdate }) => {
  const [institutes, setInstitutes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: 'all',
    type: 'all',
    location: 'all',
    search: ''
  });

  useEffect(() => {
    
    fetchInstitutes();
  }, [filters]);

  const fetchInstitutes = async () => {
    try {
      // Use the imported data
      let filteredInstitutes = institutesData;

      // Apply filters
      if (filters.status !== 'all') {
        filteredInstitutes = filteredInstitutes.filter(inst => inst.status === filters.status);
      }
      
      if (filters.type !== 'all') {
        filteredInstitutes = filteredInstitutes.filter(inst => inst.type === filters.type);
      }
      
      if (filters.location !== 'all') {
        filteredInstitutes = filteredInstitutes.filter(inst => inst.location === filters.location);
      }

      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredInstitutes = filteredInstitutes.filter(inst => 
          inst.name.toLowerCase().includes(searchLower) ||
          inst.courses.some(course => course.toLowerCase().includes(searchLower))
        );
      }

      setInstitutes(filteredInstitutes);
    } catch (error) {
      toast.error('Failed to load institutes');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (instituteId, status) => {
    try {
      setInstitutes(prev => prev.map(inst =>
        inst.id === instituteId ? { ...inst, status } : inst
      ));
      toast.success(`Institute ${status} successfully`);
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to update institute status');
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Get unique types and locations for filters
  const instituteTypes = [...new Set(institutesData.map(inst => inst.type))];
  const locations = [...new Set(institutesData.map(inst => inst.location))];

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading institutes...</p>
      </div>
    );
  }

  return (
    <div className="institute-management">
      <div className="section-header">
        <div>
          <h2>Institute Management</h2>
          <p>Manage and review all registered educational institutes</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-primary">
            📥 Export Institutes
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#667eea20', color: '#667eea' }}>
            🏫
          </div>
          <div className="stat-content">
            <h3>{institutes.length}</h3>
            <p>Total Institutes</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#10b98120', color: '#10b981' }}>
            ✅
          </div>
          <div className="stat-content">
            <h3>{institutes.filter(inst => inst.status === 'approved').length}</h3>
            <p>Approved</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#f59e0b20', color: '#f59e0b' }}>
            ⏳
          </div>
          <div className="stat-content">
            <h3>{institutes.filter(inst => inst.status === 'pending').length}</h3>
            <p>Pending Review</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon" style={{ backgroundColor: '#ef444420', color: '#ef4444' }}>
            📊
          </div>
          <div className="stat-content">
            <h3>{(institutes.reduce((sum, inst) => sum + inst.rating, 0) / institutes.length).toFixed(1)}</h3>
            <p>Avg Rating</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters-section">
        <div className="filter-group">
          <input
            type="text"
            placeholder="Search institutes..."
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
          </select>
          <select
            value={filters.type}
            onChange={(e) => handleFilterChange('type', e.target.value)}
            className="form-control"
          >
            <option value="all">All Types</option>
            {instituteTypes.map(type => (
              <option key={type} value={type}>{type}</option>
            ))}
          </select>
          <select
            value={filters.location}
            onChange={(e) => handleFilterChange('location', e.target.value)}
            className="form-control"
          >
            <option value="all">All Locations</option>
            {locations.map(location => (
              <option key={location} value={location}>{location}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Institutes List */}
      <div className="institutes-grid">
        {institutes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🏫</div>
            <h3>No institutes found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        ) : (
          institutes.map((institute) => (
            <div key={institute.id} className="institute-card">
              <div className="institute-header">
                <div className="institute-avatar">
                  {institute.image}
                </div>
                <div className="institute-info">
                  <h3>{institute.name}</h3>
                  <div className="institute-meta">
                    <span className="institute-type">{institute.type}</span>
                    <span className="institute-location">📍 {institute.location}</span>
                    <span className="institute-rating">
                      {'★'.repeat(Math.floor(institute.rating))}
                      ({institute.rating})
                    </span>
                  </div>
                </div>
                <div className="institute-status">
                  <span className={`status-badge ${institute.status}`}>
                    {institute.status === 'approved' ? '✅ Approved' : '⏳ Pending'}
                  </span>
                </div>
              </div>

              <div className="institute-body">
                <p className="institute-description">{institute.description}</p>
                
                <div className="institute-details">
                  <div className="detail-item">
                    <span className="detail-label">Established:</span>
                    <span>{institute.established}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Students:</span>
                    <span>{institute.students?.toLocaleString()}</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Annual Fees:</span>
                    <span>₹{institute.fees?.toLocaleString()}</span>
                  </div>
                </div>

                <div className="courses-list">
                  <strong>Courses:</strong>
                  <div className="course-tags">
                    {institute.courses.map((course, index) => (
                      <span key={index} className="course-tag">{course}</span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="institute-actions">
                {institute.status === 'pending' && (
                  <>
                    <button 
                      onClick={() => handleStatusUpdate(institute.id, 'approved')}
                      className="btn btn-success btn-sm"
                    >
                      ✅ Approve
                    </button>
                    <button 
                      onClick={() => handleStatusUpdate(institute.id, 'rejected')}
                      className="btn btn-danger btn-sm"
                    >
                      ❌ Reject
                    </button>
                  </>
                )}
                <button className="btn btn-outline btn-sm">
                  👁️ View Details
                </button>
                <button className="btn btn-outline btn-sm">
                  ✏️ Edit
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default InstituteManagement;