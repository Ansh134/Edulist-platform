// src/pages/UserProfile.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './UserProfile.css';

const UserProfile = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('personal');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Form states
  const [personalInfo, setPersonalInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    pincode: ''
  });

  const [educationInfo, setEducationInfo] = useState({
    currentEducation: '',
    interestedField: '',
    preferredLocation: '',
    budget: '',
    examPreparing: ''
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    smsNotifications: false,
    newsletter: true,
    recommendationEmails: true,
    courseUpdates: true,
    instituteAlerts: true
  });

  const [security, setSecurity] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  // Mock user data
  const mockUserData = {
    personal: {
      firstName: 'Aarav',
      lastName: 'Sharma',
      email: 'aarav.sharma@example.com',
      phone: '+91 98765 43210',
      dateOfBirth: '2000-05-15',
      gender: 'male',
      address: '123 Main Street, Andheri West',
      city: 'Mumbai',
      state: 'Maharashtra',
      pincode: '400053'
    },
    education: {
      currentEducation: '12th Grade',
      interestedField: 'engineering',
      preferredLocation: 'metro',
      budget: '500000',
      examPreparing: 'JEE Main'
    },
    preferences: {
      emailNotifications: true,
      smsNotifications: false,
      newsletter: true,
      recommendationEmails: true,
      courseUpdates: true,
      instituteAlerts: true
    }
  };

  useEffect(() => {
    // Simulate loading user data
    setLoading(true);
    setTimeout(() => {
      setPersonalInfo(mockUserData.personal);
      setEducationInfo(mockUserData.education);
      setPreferences(mockUserData.preferences);
      setLoading(false);
    }, 1000);
  }, []);

  const handlePersonalInfoChange = (field, value) => {
    setPersonalInfo(prev => ({ ...prev, [field]: value }));
  };

  const handleEducationInfoChange = (field, value) => {
    setEducationInfo(prev => ({ ...prev, [field]: value }));
  };

  const handlePreferencesChange = (field) => {
    setPreferences(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSecurityChange = (field, value) => {
    setSecurity(prev => ({ ...prev, [field]: value }));
  };

  const handleSavePersonalInfo = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    // Simulate API call
    setTimeout(() => {
      setSaving(false);
      showSuccess('Personal information updated successfully!');
    }, 1500);
  };

  const handleSaveEducationInfo = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    setTimeout(() => {
      setSaving(false);
      showSuccess('Education preferences updated successfully!');
    }, 1500);
  };

  const handleSavePreferences = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    setTimeout(() => {
      setSaving(false);
      showSuccess('Notification preferences updated successfully!');
    }, 1500);
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    
    if (security.newPassword !== security.confirmPassword) {
      alert('New passwords do not match!');
      return;
    }

    if (security.newPassword.length < 6) {
      alert('Password must be at least 6 characters long!');
      return;
    }

    setSaving(true);
    
    setTimeout(() => {
      setSaving(false);
      setSecurity({ currentPassword: '', newPassword: '', confirmPassword: '' });
      showSuccess('Password changed successfully!');
    }, 1500);
  };

  const showSuccess = (message) => {
    setSuccessMessage(message);
    setTimeout(() => setSuccessMessage(''), 5000);
  };

  const educationLevels = [
    '10th Grade',
    '11th Grade',
    '12th Grade',
    'Undergraduate',
    'Graduate',
    'Working Professional'
  ];

  const interestedFields = [
    'engineering',
    'medical',
    'management',
    'law',
    'design',
    'arts',
    'science',
    'commerce'
  ];

  const preferredLocations = [
    'metro',
    'tier1',
    'tier2',
    'tier3',
    'any'
  ];

  const exams = [
    'JEE Main',
    'JEE Advanced',
    'NEET',
    'CAT',
    'CLAT',
    'NIFT',
    'Other'
  ];

  const budgetRanges = [
    { value: '100000', label: '₹1 Lakh' },
    { value: '250000', label: '₹2.5 Lakhs' },
    { value: '500000', label: '₹5 Lakhs' },
    { value: '1000000', label: '₹10 Lakhs' },
    { value: '2000000', label: '₹20 Lakhs+' }
  ];

  if (loading) {
    return (
      <div className="user-profile loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-profile">
      {/* Header Section */}
      <div className="profile-header">
        <div className="header-content">
          <button onClick={() => navigate('/user/dashboard')} className="back-button">
            ← Back to Dashboard
          </button>
          <div className="header-main">
            <div className="header-text">
              <h1>Profile Settings ⚙️</h1>
              <p>Manage your account, preferences, and personal information</p>
            </div>
            <div className="profile-stats">
              <div className="stat-card">
                <div className="stat-icon">👤</div>
                <div className="stat-content">
                  <h3>Active</h3>
                  <p>Account Status</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📅</div>
                <div className="stat-content">
                  <h3>6 mo</h3>
                  <p>Member Since</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🔒</div>
                <div className="stat-content">
                  <h3>Verified</h3>
                  <p>Email & Phone</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Message */}
      {successMessage && (
        <div className="success-message">
          <span>✅ {successMessage}</span>
        </div>
      )}

      <div className="profile-content">
        {/* Sidebar Navigation */}
        <div className="profile-sidebar">
          <div className="sidebar-card">
            <div className="user-summary">
              <div className="user-avatar">
                {personalInfo.firstName?.charAt(0)}{personalInfo.lastName?.charAt(0)}
              </div>
              <div className="user-details">
                <h3>{personalInfo.firstName} {personalInfo.lastName}</h3>
                <p>{personalInfo.email}</p>
                <span className="user-status">🎯 Active Student</span>
              </div>
            </div>
          </div>

          <nav className="sidebar-nav">
            <button 
              className={`nav-item ${activeTab === 'personal' ? 'active' : ''}`}
              onClick={() => setActiveTab('personal')}
            >
              👤 Personal Information
            </button>
            <button 
              className={`nav-item ${activeTab === 'education' ? 'active' : ''}`}
              onClick={() => setActiveTab('education')}
            >
              🎓 Education Preferences
            </button>
            <button 
              className={`nav-item ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              🔔 Notifications
            </button>
            <button 
              className={`nav-item ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              🔒 Security
            </button>
            <button 
              className={`nav-item ${activeTab === 'privacy' ? 'active' : ''}`}
              onClick={() => setActiveTab('privacy')}
            >
              🛡️ Privacy
            </button>
          </nav>

          <div className="sidebar-card">
            <h4>Quick Actions</h4>
            <div className="quick-actions">
              <button className="action-btn" onClick={() => navigate('/user/dashboard')}>
                📊 View Dashboard
              </button>
              <button className="action-btn" onClick={() => navigate('/user/favorites')}>
                ❤️ My Favorites
              </button>
              <button className="action-btn" onClick={() => navigate('/user/reviews')}>
                ⭐ My Reviews
              </button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="profile-main">
          {/* Personal Information Tab */}
          {activeTab === 'personal' && (
            <div className="tab-content">
              <div className="tab-header">
                <h2>👤 Personal Information</h2>
                <p>Update your basic personal details and contact information</p>
              </div>
              
              <form onSubmit={handleSavePersonalInfo} className="profile-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name *</label>
                    <input
                      type="text"
                      id="firstName"
                      value={personalInfo.firstName}
                      onChange={(e) => handlePersonalInfoChange('firstName', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name *</label>
                    <input
                      type="text"
                      id="lastName"
                      value={personalInfo.lastName}
                      onChange={(e) => handlePersonalInfoChange('lastName', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input
                      type="email"
                      id="email"
                      value={personalInfo.email}
                      onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                      required
                    />
                    <span className="verified-badge">✓ Verified</span>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="phone">Phone Number *</label>
                    <input
                      type="tel"
                      id="phone"
                      value={personalInfo.phone}
                      onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                      required
                    />
                    <span className="verified-badge">✓ Verified</span>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="dateOfBirth">Date of Birth</label>
                    <input
                      type="date"
                      id="dateOfBirth"
                      value={personalInfo.dateOfBirth}
                      onChange={(e) => handlePersonalInfoChange('dateOfBirth', e.target.value)}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="gender">Gender</label>
                    <select
                      id="gender"
                      value={personalInfo.gender}
                      onChange={(e) => handlePersonalInfoChange('gender', e.target.value)}
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                      <option value="prefer-not-to-say">Prefer not to say</option>
                    </select>
                  </div>
                </div>
                
                <div className="form-group full-width">
                  <label htmlFor="address">Address</label>
                  <input
                    type="text"
                    id="address"
                    value={personalInfo.address}
                    onChange={(e) => handlePersonalInfoChange('address', e.target.value)}
                    placeholder="Street address"
                  />
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input
                      type="text"
                      id="city"
                      value={personalInfo.city}
                      onChange={(e) => handlePersonalInfoChange('city', e.target.value)}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="state">State</label>
                    <input
                      type="text"
                      id="state"
                      value={personalInfo.state}
                      onChange={(e) => handlePersonalInfoChange('state', e.target.value)}
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="pincode">PIN Code</label>
                    <input
                      type="text"
                      id="pincode"
                      value={personalInfo.pincode}
                      onChange={(e) => handlePersonalInfoChange('pincode', e.target.value)}
                    />
                  </div>
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? '🔄 Saving...' : '💾 Save Changes'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => navigate('/user/dashboard')}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Education Preferences Tab */}
          {activeTab === 'education' && (
            <div className="tab-content">
              <div className="tab-header">
                <h2>🎓 Education Preferences</h2>
                <p>Tell us about your educational goals to get better recommendations</p>
              </div>
              
              <form onSubmit={handleSaveEducationInfo} className="profile-form">
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="currentEducation">Current Education Level *</label>
                    <select
                      id="currentEducation"
                      value={educationInfo.currentEducation}
                      onChange={(e) => handleEducationInfoChange('currentEducation', e.target.value)}
                      required
                    >
                      <option value="">Select Education Level</option>
                      {educationLevels.map(level => (
                        <option key={level} value={level}>{level}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="interestedField">Interested Field *</label>
                    <select
                      id="interestedField"
                      value={educationInfo.interestedField}
                      onChange={(e) => handleEducationInfoChange('interestedField', e.target.value)}
                      required
                    >
                      <option value="">Select Field</option>
                      {interestedFields.map(field => (
                        <option key={field} value={field}>
                          {field.charAt(0).toUpperCase() + field.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="preferredLocation">Preferred Location</label>
                    <select
                      id="preferredLocation"
                      value={educationInfo.preferredLocation}
                      onChange={(e) => handleEducationInfoChange('preferredLocation', e.target.value)}
                    >
                      <option value="">Any Location</option>
                      <option value="metro">Metro Cities</option>
                      <option value="tier1">Tier 1 Cities</option>
                      <option value="tier2">Tier 2 Cities</option>
                      <option value="tier3">Tier 3 Cities</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="budget">Annual Budget</label>
                    <select
                      id="budget"
                      value={educationInfo.budget}
                      onChange={(e) => handleEducationInfoChange('budget', e.target.value)}
                    >
                      <option value="">Select Budget</option>
                      {budgetRanges.map(range => (
                        <option key={range.value} value={range.value}>{range.label}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="form-group full-width">
                  <label htmlFor="examPreparing">Exam Preparing For</label>
                  <select
                    id="examPreparing"
                    value={educationInfo.examPreparing}
                    onChange={(e) => handleEducationInfoChange('examPreparing', e.target.value)}
                  >
                    <option value="">Not preparing for any exam</option>
                    {exams.map(exam => (
                      <option key={exam} value={exam}>{exam}</option>
                    ))}
                  </select>
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? '🔄 Saving...' : '💾 Save Preferences'}
                  </button>
                  <button type="button" className="btn btn-outline" onClick={() => navigate('/user/dashboard')}>
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Notifications Tab */}
          {activeTab === 'notifications' && (
            <div className="tab-content">
              <div className="tab-header">
                <h2>🔔 Notification Preferences</h2>
                <p>Choose how you want to be notified about updates and recommendations</p>
              </div>
              
              <form onSubmit={handleSavePreferences} className="preferences-form">
                <div className="preferences-section">
                  <h4>Email Notifications</h4>
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={preferences.emailNotifications}
                        onChange={() => handlePreferencesChange('emailNotifications')}
                      />
                      <span className="checkmark"></span>
                      <div className="preference-content">
                        <strong>Email Notifications</strong>
                        <p>Receive important updates via email</p>
                      </div>
                    </label>
                  </div>
                  
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={preferences.newsletter}
                        onChange={() => handlePreferencesChange('newsletter')}
                      />
                      <span className="checkmark"></span>
                      <div className="preference-content">
                        <strong>Newsletter</strong>
                        <p>Weekly updates about new institutes and courses</p>
                      </div>
                    </label>
                  </div>
                  
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={preferences.recommendationEmails}
                        onChange={() => handlePreferencesChange('recommendationEmails')}
                      />
                      <span className="checkmark"></span>
                      <div className="preference-content">
                        <strong>Personalized Recommendations</strong>
                        <p>Get institute recommendations based on your profile</p>
                      </div>
                    </label>
                  </div>
                </div>
                
                <div className="preferences-section">
                  <h4>Course & Institute Updates</h4>
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={preferences.courseUpdates}
                        onChange={() => handlePreferencesChange('courseUpdates')}
                      />
                      <span className="checkmark"></span>
                      <div className="preference-content">
                        <strong>Course Updates</strong>
                        <p>Notifications about new courses and programs</p>
                      </div>
                    </label>
                  </div>
                  
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={preferences.instituteAlerts}
                        onChange={() => handlePreferencesChange('instituteAlerts')}
                      />
                      <span className="checkmark"></span>
                      <div className="preference-content">
                        <strong>Institute Alerts</strong>
                        <p>Alerts about your saved institutes</p>
                      </div>
                    </label>
                  </div>
                </div>
                
                <div className="preferences-section">
                  <h4>SMS Notifications</h4>
                  <div className="preference-item">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        checked={preferences.smsNotifications}
                        onChange={() => handlePreferencesChange('smsNotifications')}
                      />
                      <span className="checkmark"></span>
                      <div className="preference-content">
                        <strong>SMS Notifications</strong>
                        <p>Receive important alerts via SMS</p>
                      </div>
                    </label>
                  </div>
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? '🔄 Saving...' : '💾 Save Preferences'}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Security Tab */}
          {activeTab === 'security' && (
            <div className="tab-content">
              <div className="tab-header">
                <h2>🔒 Security Settings</h2>
                <p>Manage your password and account security</p>
              </div>
              
              <form onSubmit={handleChangePassword} className="profile-form">
                <div className="form-group full-width">
                  <label htmlFor="currentPassword">Current Password *</label>
                  <input
                    type="password"
                    id="currentPassword"
                    value={security.currentPassword}
                    onChange={(e) => handleSecurityChange('currentPassword', e.target.value)}
                    required
                  />
                </div>
                
                <div className="form-grid">
                  <div className="form-group">
                    <label htmlFor="newPassword">New Password *</label>
                    <input
                      type="password"
                      id="newPassword"
                      value={security.newPassword}
                      onChange={(e) => handleSecurityChange('newPassword', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="confirmPassword">Confirm New Password *</label>
                    <input
                      type="password"
                      id="confirmPassword"
                      value={security.confirmPassword}
                      onChange={(e) => handleSecurityChange('confirmPassword', e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="password-strength">
                  <h4>Password Requirements:</h4>
                  <ul>
                    <li className={security.newPassword.length >= 6 ? 'met' : ''}>
                      {security.newPassword.length >= 6 ? '✅' : '❌'} At least 6 characters
                    </li>
                    <li className={/(?=.*[a-z])/.test(security.newPassword) ? 'met' : ''}>
                      {/(?=.*[a-z])/.test(security.newPassword) ? '✅' : '❌'} One lowercase letter
                    </li>
                    <li className={/(?=.*[A-Z])/.test(security.newPassword) ? 'met' : ''}>
                      {/(?=.*[A-Z])/.test(security.newPassword) ? '✅' : '❌'} One uppercase letter
                    </li>
                    <li className={/(?=.*\d)/.test(security.newPassword) ? 'met' : ''}>
                      {/(?=.*\d)/.test(security.newPassword) ? '✅' : '❌'} One number
                    </li>
                  </ul>
                </div>
                
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary" disabled={saving}>
                    {saving ? '🔄 Updating...' : '🔒 Change Password'}
                  </button>
                </div>
              </form>
              
              <div className="security-section">
                <h4>Account Security</h4>
                <div className="security-item">
                  <div className="security-info">
                    <strong>Two-Factor Authentication</strong>
                    <p>Add an extra layer of security to your account</p>
                  </div>
                  <button className="btn btn-outline">Enable 2FA</button>
                </div>
                
                <div className="security-item">
                  <div className="security-info">
                    <strong>Login Activity</strong>
                    <p>Last login: Today at 14:30 from Mumbai, India</p>
                  </div>
                  <button className="btn btn-outline">View Activity</button>
                </div>
              </div>
            </div>
          )}

          {/* Privacy Tab */}
          {activeTab === 'privacy' && (
            <div className="tab-content">
              <div className="tab-header">
                <h2>🛡️ Privacy Settings</h2>
                <p>Control your privacy and data sharing preferences</p>
              </div>
              
              <div className="privacy-settings">
                <div className="privacy-section">
                  <h4>Data Sharing</h4>
                  <div className="privacy-item">
                    <div className="privacy-info">
                      <strong>Share profile with institutes</strong>
                      <p>Allow institutes to view your basic profile for better recommendations</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  <div className="privacy-item">
                    <div className="privacy-info">
                      <strong>Anonymous usage data</strong>
                      <p>Help us improve by sharing anonymous usage data</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
                
                <div className="privacy-section">
                  <h4>Profile Visibility</h4>
                  <div className="privacy-item">
                    <div className="privacy-info">
                      <strong>Public profile</strong>
                      <p>Make your profile visible to other users</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" />
                      <span className="slider"></span>
                    </label>
                  </div>
                  
                  <div className="privacy-item">
                    <div className="privacy-info">
                      <strong>Show reviews publicly</strong>
                      <p>Display your institute reviews to other users</p>
                    </div>
                    <label className="toggle-switch">
                      <input type="checkbox" defaultChecked />
                      <span className="slider"></span>
                    </label>
                  </div>
                </div>
                
                <div className="privacy-actions">
                  <button className="btn btn-primary">💾 Save Privacy Settings</button>
                  <button className="btn btn-outline">📥 Export My Data</button>
                  <button className="btn btn-danger">🗑️ Delete Account</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;