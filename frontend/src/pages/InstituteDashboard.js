import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { instituteService } from '../services/instituteService';
import { toast } from 'react-toastify';

// Institute Dashboard Components
import InstituteOverview from '../components/Dashboard/Institute/Overview';
import ProfileManagement from '../components/Dashboard/Institute/ProfileManagement';
import CourseManagement from '../components/Dashboard/Institute/CourseManagement';
import EnquiryManagement from '../components/Dashboard/Institute/EnquiryManagement';
import ReviewManagement from '../components/Dashboard/Institute/ReviewManagement';
import Settings from '../components/Dashboard/Institute/Settings';
import './InstituteDashboard.css';

const InstituteDashboard = () => {
  const { user, logout, loading: authLoading, isInstitute } = useAuth();
  const location = useLocation();
  const [institute, setInstitute] = useState(null);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalEnquiries: 0,
    newEnquiries: 0,
    totalReviews: 0,
    averageRating: 0
  });

  // Route protection: redirect non-institute users
  if (!authLoading && !isInstitute) {
    return <Navigate to="/" replace />;
  }

  useEffect(() => {
    fetchInstituteData();
  }, []);

  const fetchInstituteData = async () => {
    setLoading(true);
    try {
      // TODO: Replace mock data with real API call
      // Example:
      // const data = await instituteService.getInstituteByUser(user.id);
      // setInstitute(data.institute);
      // setStats(data.stats);

      const mockInstitute = {
        id: '1',
        name: user?.name || 'My Institute',
        category: 'school',
        description: 'A leading educational institution committed to excellence in education.',
        contact: {
          phone: '+91 9876543210',
          email: user?.email || 'institute@example.com',
          website: 'https://myinstitute.edu'
        },
        address: {
          street: '123 Education Street',
          city: 'Mumbai',
          state: 'Maharashtra',
          pincode: '400001'
        },
        facilities: ['Library', 'Laboratory', 'Sports Ground', 'Computer Lab'],
        courses: [
          { id: 1, name: 'CBSE Primary Education', duration: '5 years', fees: 50000 },
          { id: 2, name: 'Science Stream - 11th & 12th', duration: '2 years', fees: 75000 }
        ],
        verified: true,
        status: 'approved',
        rating: {
          average: 4.3,
          count: 8
        }
      };

      setInstitute(mockInstitute);

      setStats({
        totalEnquiries: 15,
        newEnquiries: 2,
        totalReviews: 8,
        averageRating: 4.3
      });
    } catch (error) {
      console.error(error);
      toast.error('Failed to load institute data');
    } finally {
      setLoading(false);
    }
  };

  const navigation = [
    { path: '/institute/dashboard', label: '📊 Overview', component: InstituteOverview },
    { path: '/institute/dashboard/profile', label: '🏫 Profile', component: ProfileManagement },
    { path: '/institute/dashboard/courses', label: '📚 Courses', component: CourseManagement },
    { path: '/institute/dashboard/enquiries', label: '📧 Enquiries', component: EnquiryManagement },
    { path: '/institute/dashboard/reviews', label: '⭐ Reviews', component: ReviewManagement },
    { path: '/institute/dashboard/settings', label: '⚙️ Settings', component: Settings },
  ];

  if (loading || authLoading) {
    return (
      <div className="dashboard-loading">
        <div className="spinner"></div>
        <p>Loading institute dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-container">
        {/* Sidebar */}
        <div className="dashboard-sidebar">
          <div className="sidebar-header">
            <div className="institute-info">
              <h3>{institute?.name}</h3>
              <span className={`status-badge ${institute?.verified ? 'verified' : 'pending'}`}>
                {institute?.verified ? '✅ Verified' : '⏳ Pending Verification'}
              </span>
            </div>
          </div>

          <nav className="sidebar-nav">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="user-info">
              <strong>{user?.name}</strong>
              <span>{user?.email}</span>
              <div className="role-badge">Institute Admin</div>
            </div>
            <button 
              onClick={logout} 
              className="btn btn-outline btn-sm w-100 mt-2"
            >
              🚪 Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="dashboard-main">
          <div className="dashboard-header">
            <h1>
              {navigation.find(item => item.path === location.pathname)?.label || 'Institute Dashboard'}
            </h1>
            <div className="header-actions">
              <div className="institute-rating">
                <span className="rating-stars">
                  {'★'.repeat(Math.floor(stats.averageRating))}
                  {'☆'.repeat(5 - Math.floor(stats.averageRating))}
                </span>
                <span className="rating-value">({stats.averageRating.toFixed(1)})</span>
              </div>
              {/* Refresh Button */}
              <button className="btn btn-outline btn-sm" onClick={fetchInstituteData}>
                🔄 Refresh
              </button>
            </div>
          </div>

          <div className="dashboard-content">
            <Routes>
              {navigation.map((item) => (
                <Route
                  key={item.path}
                  path={item.path.replace('/institute/dashboard', '')}
                  element={<item.component institute={institute} stats={stats} onUpdate={fetchInstituteData} />}
                />
              ))}
              <Route 
                path="/" 
                element={<InstituteOverview institute={institute} stats={stats} onUpdate={fetchInstituteData} />} 
              />
            </Routes>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstituteDashboard;
