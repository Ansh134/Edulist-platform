import React, { useState } from 'react';
import { toast } from 'react-toastify';

const SystemSettings = () => {
  const [settings, setSettings] = useState({
    siteName: 'EduList',
    siteDescription: 'Find the best educational institutions',
    contactEmail: 'admin@edulist.com',
    supportEmail: 'support@edulist.com',
    autoApproveInstitutes: false,
    autoApproveReviews: false,
    maxReviewsPerUser: 10,
    enableEmailNotifications: true,
    maintenanceMode: false
  });

  const [loading, setLoading] = useState(false);

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveSettings = async () => {
    setLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Settings saved successfully!');
    } catch (error) {
      toast.error('Failed to save settings');
    } finally {
      setLoading(false);
    }
  };

  const handleResetSettings = () => {
    if (window.confirm('Are you sure you want to reset all settings to default?')) {
      setSettings({
        siteName: 'EduList',
        siteDescription: 'Find the best educational institutions',
        contactEmail: 'admin@edulist.com',
        supportEmail: 'support@edulist.com',
        autoApproveInstitutes: false,
        autoApproveReviews: false,
        maxReviewsPerUser: 10,
        enableEmailNotifications: true,
        maintenanceMode: false
      });
      toast.info('Settings reset to default');
    }
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to clear all data? This cannot be undone.')) {
      // Simulate clear data operation
      setTimeout(() => {
        toast.warn('All data cleared successfully!');
      }, 500);
    }
  };

  return (
    <div className="system-settings">
      <div className="section-header">
        <h2>System Settings</h2>
        <p>Configure platform-wide settings and preferences</p>
      </div>

      <div className="settings-grid">
        {/* General Settings */}
        <div className="settings-section">
          <h3>General Settings</h3>
          <div className="settings-form">
            <div className="form-group">
              <label>Site Name</label>
              <input
                type="text"
                value={settings.siteName}
                onChange={(e) => handleSettingChange('siteName', e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group">
              <label>Site Description</label>
              <textarea
                value={settings.siteDescription}
                onChange={(e) => handleSettingChange('siteDescription', e.target.value)}
                className="form-control"
                rows="3"
              />
            </div>
            <div className="form-group">
              <label>Contact Email</label>
              <input
                type="email"
                value={settings.contactEmail}
                onChange={(e) => handleSettingChange('contactEmail', e.target.value)}
                className="form-control"
              />
            </div>
            <div className="form-group">
              <label>Support Email</label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={(e) => handleSettingChange('supportEmail', e.target.value)}
                className="form-control"
              />
            </div>
          </div>
        </div>

        {/* Moderation Settings */}
        <div className="settings-section">
          <h3>Moderation Settings</h3>
          <div className="settings-form">
            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.autoApproveInstitutes}
                  onChange={(e) => handleSettingChange('autoApproveInstitutes', e.target.checked)}
                />
                <span>Auto-approve new institutes</span>
              </label>
              <p className="form-text">When enabled, new institute registrations will be automatically approved</p>
            </div>

            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.autoApproveReviews}
                  onChange={(e) => handleSettingChange('autoApproveReviews', e.target.checked)}
                />
                <span>Auto-approve reviews</span>
              </label>
              <p className="form-text">When enabled, user reviews will be published without moderation</p>
            </div>

            <div className="form-group">
              <label>Max Reviews Per User</label>
              <input
                type="number"
                value={settings.maxReviewsPerUser}
                onChange={(e) => handleSettingChange('maxReviewsPerUser', parseInt(e.target.value))}
                className="form-control"
                min="1"
                max="50"
              />
              <p className="form-text">Maximum number of reviews a single user can submit</p>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-section">
          <h3>Notification Settings</h3>
          <div className="settings-form">
            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.enableEmailNotifications}
                  onChange={(e) => handleSettingChange('enableEmailNotifications', e.target.checked)}
                />
                <span>Enable Email Notifications</span>
              </label>
              <p className="form-text">Send email notifications for important events</p>
            </div>
          </div>
        </div>

        {/* System Controls */}
        <div className="settings-section">
          <h3>System Controls</h3>
          <div className="settings-form">
            <div className="form-group checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={settings.maintenanceMode}
                  onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                />
                <span>Maintenance Mode</span>
              </label>
              <p className="form-text">When enabled, the site will be temporarily unavailable to users</p>
            </div>

            <div className="danger-zone">
              <h4>Danger Zone</h4>
              <div className="danger-actions">
                <button
                  onClick={handleResetSettings}
                  className="btn btn-warning"
                >
                  🔄 Reset to Default
                </button>
                <button
                  onClick={handleClearData}
                  className="btn btn-danger"
                >
                  🗑️ Clear All Data
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Save Actions */}
      <div className="settings-actions">
        <button
          onClick={handleSaveSettings}
          disabled={loading}
          className="btn btn-primary"
        >
          {loading ? (
            <>
              <div className="spinner-small"></div>
              Saving...
            </>
          ) : (
            '💾 Save Settings'
          )}
        </button>
        <button
          onClick={handleResetSettings}
          className="btn btn-outline"
        >
          🔄 Reset
        </button>
      </div>

      {/* System Information */}
      <div className="system-info">
        <h3>System Information</h3>
        <div className="info-grid">
          <div className="info-item">
            <span className="info-label">Platform Version</span>
            <span className="info-value">v1.0.0</span>
          </div>
          <div className="info-item">
            <span className="info-label">Last Backup</span>
            <span className="info-value">2 hours ago</span>
          </div>
          <div className="info-item">
            <span className="info-label">Database Size</span>
            <span className="info-value">45.2 MB</span>
          </div>
          <div className="info-item">
            <span className="info-label">Active Sessions</span>
            <span className="info-value">127</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemSettings;
