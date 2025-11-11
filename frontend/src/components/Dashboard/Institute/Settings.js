import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './Settings.css';
const Settings = ({ institute, onUpdate }) => {
  const [activeTab, setActiveTab] = useState('profile');
  const [loading, setLoading] = useState(false);

  // Profile Settings State
  const [profileData, setProfileData] = useState({
    instituteName: institute?.name || 'ABC Educational Institute',
    email: institute?.email || 'contact@abcinstitute.edu',
    phone: institute?.phone || '+91 9876543210',
    address: institute?.address || '123 Education Street, Learning City, 560001',
    website: institute?.website || 'www.abcinstitute.edu',
    description: institute?.description || 'A premier educational institution focused on providing quality education and holistic development.',
    establishedYear: institute?.establishedYear || '2005',
    accreditation: institute?.accreditation || 'NAAC A+ Grade'
  });

  // Notification Settings State
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    newEnquiryAlerts: true,
    reviewAlerts: true,
    monthlyReports: true,
    promotionEmails: false
  });

  // Security Settings State
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAuth: false,
    sessionTimeout: 30,
    loginAlerts: true
  });

  // Appearance Settings State
  const [appearanceSettings, setAppearanceSettings] = useState({
    theme: 'light',
    language: 'english',
    timezone: 'IST',
    dateFormat: 'DD/MM/YYYY'
  });

  const handleProfileChange = (field, value) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field) => {
    setNotificationSettings(prev => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSecurityChange = (field, value) => {
    setSecuritySettings(prev => ({ ...prev, [field]: value }));
  };

  const handleAppearanceChange = (field, value) => {
    setAppearanceSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveSettings = async (section) => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`${section} settings updated successfully!`);
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to update settings');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'profile', label: '🏫 Profile', icon: '🏫' },
    { id: 'notifications', label: '🔔 Notifications', icon: '🔔' },
    { id: 'security', label: '🔒 Security', icon: '🔒' },
    { id: 'appearance', label: '🎨 Appearance', icon: '🎨' },
    { id: 'billing', label: '💳 Billing', icon: '💳' },
    { id: 'integrations', label: '🔗 Integrations', icon: '🔗' }
  ];

  return (
    <div className="settings">
      <div className="section-header">
        <div>
          <h2>Institute Settings</h2>
          <p>Manage your institute profile, preferences, and security settings</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-outline">
            📥 Export Settings
          </button>
        </div>
      </div>

      <div className="settings-container">
        {/* Sidebar Navigation */}
        <div className="settings-sidebar">
          <nav className="settings-nav">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
              >
                <span className="nav-icon">{tab.icon}</span>
                <span className="nav-label">{tab.label}</span>
              </button>
            ))}
          </nav>

          <div className="sidebar-footer">
            <div className="storage-info">
              <div className="storage-header">
                <span>Storage Usage</span>
                <span>65%</span>
              </div>
              <div className="storage-bar">
                <div className="storage-fill" style={{ width: '65%' }}></div>
              </div>
              <p>15.2 GB of 25 GB used</p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="settings-content">
          {/* Profile Settings */}
          {activeTab === 'profile' && (
            <div className="settings-section">
              <div className="section-header">
                <h3>Institute Profile</h3>
                <p>Update your institute information and contact details</p>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Institute Name *</label>
                  <input
                    type="text"
                    value={profileData.instituteName}
                    onChange={(e) => handleProfileChange('instituteName', e.target.value)}
                    className="form-control"
                    placeholder="Enter institute name"
                  />
                </div>

                <div className="form-group">
                  <label>Established Year</label>
                  <input
                    type="number"
                    value={profileData.establishedYear}
                    onChange={(e) => handleProfileChange('establishedYear', e.target.value)}
                    className="form-control"
                    placeholder="e.g., 2005"
                  />
                </div>

                <div className="form-group">
                  <label>Email Address *</label>
                  <input
                    type="email"
                    value={profileData.email}
                    onChange={(e) => handleProfileChange('email', e.target.value)}
                    className="form-control"
                    placeholder="contact@institute.edu"
                  />
                </div>

                <div className="form-group">
                  <label>Phone Number</label>
                  <input
                    type="tel"
                    value={profileData.phone}
                    onChange={(e) => handleProfileChange('phone', e.target.value)}
                    className="form-control"
                    placeholder="+91 9876543210"
                  />
                </div>

                <div className="form-group">
                  <label>Website</label>
                  <input
                    type="url"
                    value={profileData.website}
                    onChange={(e) => handleProfileChange('website', e.target.value)}
                    className="form-control"
                    placeholder="www.institute.edu"
                  />
                </div>

                <div className="form-group">
                  <label>Accreditation</label>
                  <input
                    type="text"
                    value={profileData.accreditation}
                    onChange={(e) => handleProfileChange('accreditation', e.target.value)}
                    className="form-control"
                    placeholder="e.g., NAAC A+ Grade"
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Institute Address</label>
                <textarea
                  value={profileData.address}
                  onChange={(e) => handleProfileChange('address', e.target.value)}
                  rows="3"
                  className="form-control"
                  placeholder="Enter complete address"
                />
              </div>

              <div className="form-group">
                <label>Institute Description</label>
                <textarea
                  value={profileData.description}
                  onChange={(e) => handleProfileChange('description', e.target.value)}
                  rows="4"
                  className="form-control"
                  placeholder="Describe your institute, vision, mission, and key features"
                />
                <div className="char-count">
                  {profileData.description.length}/500 characters
                </div>
              </div>

              <div className="form-actions">
                <button 
                  onClick={() => handleSaveSettings('Profile')}
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? '🔄 Saving...' : '💾 Save Profile'}
                </button>
                <button className="btn btn-outline">
                  🔄 Reset Changes
                </button>
              </div>
            </div>
          )}

          {/* Notification Settings */}
          {activeTab === 'notifications' && (
            <div className="settings-section">
              <div className="section-header">
                <h3>Notification Preferences</h3>
                <p>Manage how and when you receive notifications</p>
              </div>

              <div className="settings-list">
                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Email Notifications</h4>
                    <p>Receive important updates via email</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.emailNotifications}
                      onChange={() => handleNotificationChange('emailNotifications')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>SMS Notifications</h4>
                    <p>Get urgent alerts via SMS</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.smsNotifications}
                      onChange={() => handleNotificationChange('smsNotifications')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>New Enquiry Alerts</h4>
                    <p>Get notified when new enquiries arrive</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.newEnquiryAlerts}
                      onChange={() => handleNotificationChange('newEnquiryAlerts')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Review Alerts</h4>
                    <p>Notifications for new reviews and ratings</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.reviewAlerts}
                      onChange={() => handleNotificationChange('reviewAlerts')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Monthly Reports</h4>
                    <p>Receive monthly performance reports</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.monthlyReports}
                      onChange={() => handleNotificationChange('monthlyReports')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Promotional Emails</h4>
                    <p>Updates about new features and promotions</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={notificationSettings.promotionEmails}
                      onChange={() => handleNotificationChange('promotionEmails')}
                    />
                    <span className="slider"></span>
                  </label>
                </div>
              </div>

              <div className="form-actions">
                <button 
                  onClick={() => handleSaveSettings('Notification')}
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? '🔄 Saving...' : '💾 Save Preferences'}
                </button>
              </div>
            </div>
          )}

          {/* Security Settings */}
          {activeTab === 'security' && (
            <div className="settings-section">
              <div className="section-header">
                <h3>Security Settings</h3>
                <p>Manage your account security and privacy</p>
              </div>

              <div className="settings-list">
                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Two-Factor Authentication</h4>
                    <p>Add an extra layer of security to your account</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={securitySettings.twoFactorAuth}
                      onChange={(e) => handleSecurityChange('twoFactorAuth', e.target.checked)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Login Alerts</h4>
                    <p>Get notified of new sign-ins from unknown devices</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={securitySettings.loginAlerts}
                      onChange={(e) => handleSecurityChange('loginAlerts', e.target.checked)}
                    />
                    <span className="slider"></span>
                  </label>
                </div>

                <div className="setting-item">
                  <div className="setting-info">
                    <h4>Session Timeout</h4>
                    <p>Automatically log out after period of inactivity</p>
                  </div>
                  <select
                    value={securitySettings.sessionTimeout}
                    onChange={(e) => handleSecurityChange('sessionTimeout', e.target.value)}
                    className="form-control"
                  >
                    <option value="15">15 minutes</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                  </select>
                </div>
              </div>

              <div className="security-actions">
                <button className="btn btn-outline">
                  🔑 Change Password
                </button>
                <button className="btn btn-outline">
                  📱 Manage Devices
                </button>
                <button className="btn btn-outline danger">
                  🚫 Deactivate Account
                </button>
              </div>

              <div className="form-actions">
                <button 
                  onClick={() => handleSaveSettings('Security')}
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? '🔄 Saving...' : '💾 Save Security Settings'}
                </button>
              </div>
            </div>
          )}

          {/* Appearance Settings */}
          {activeTab === 'appearance' && (
            <div className="settings-section">
              <div className="section-header">
                <h3>Appearance & Language</h3>
                <p>Customize the look and feel of your dashboard</p>
              </div>

              <div className="form-grid">
                <div className="form-group">
                  <label>Theme</label>
                  <select
                    value={appearanceSettings.theme}
                    onChange={(e) => handleAppearanceChange('theme', e.target.value)}
                    className="form-control"
                  >
                    <option value="light">Light Mode</option>
                    <option value="dark">Dark Mode</option>
                    <option value="auto">Auto (System)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Language</label>
                  <select
                    value={appearanceSettings.language}
                    onChange={(e) => handleAppearanceChange('language', e.target.value)}
                    className="form-control"
                  >
                    <option value="english">English</option>
                    <option value="hindi">Hindi</option>
                    <option value="spanish">Spanish</option>
                    <option value="french">French</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Timezone</label>
                  <select
                    value={appearanceSettings.timezone}
                    onChange={(e) => handleAppearanceChange('timezone', e.target.value)}
                    className="form-control"
                  >
                    <option value="IST">India Standard Time (IST)</option>
                    <option value="EST">Eastern Standard Time (EST)</option>
                    <option value="PST">Pacific Standard Time (PST)</option>
                    <option value="GMT">Greenwich Mean Time (GMT)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Date Format</label>
                  <select
                    value={appearanceSettings.dateFormat}
                    onChange={(e) => handleAppearanceChange('dateFormat', e.target.value)}
                    className="form-control"
                  >
                    <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                    <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                    <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button 
                  onClick={() => handleSaveSettings('Appearance')}
                  disabled={loading}
                  className="btn btn-primary"
                >
                  {loading ? '🔄 Saving...' : '💾 Save Preferences'}
                </button>
              </div>
            </div>
          )}

          {/* Placeholder Tabs */}
          {(activeTab === 'billing' || activeTab === 'integrations') && (
            <div className="settings-section">
              <div className="coming-soon">
                <div className="coming-soon-icon">
                  {activeTab === 'billing' ? '💳' : '🔗'}
                </div>
                <h3>
                  {activeTab === 'billing' ? 'Billing & Subscription' : 'Integrations'}
                </h3>
                <p>
                  {activeTab === 'billing' 
                    ? 'Manage your subscription plan, billing information, and payment methods.' 
                    : 'Connect with third-party services and manage API integrations.'
                  }
                </p>
                <div className="coming-soon-features">
                  <h4>Coming Soon Features:</h4>
                  <ul>
                    {activeTab === 'billing' ? (
                      <>
                        <li>💳 Multiple payment methods</li>
                        <li>📊 Usage analytics and billing history</li>
                        <li>🔄 Plan upgrade/downgrade</li>
                        <li>🧾 Invoice management</li>
                      </>
                    ) : (
                      <>
                        <li>🔗 Google Analytics integration</li>
                        <li>📧 Email marketing tools</li>
                        <li>💬 CRM system connections</li>
                        <li>📱 Social media integrations</li>
                      </>
                    )}
                  </ul>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Settings;