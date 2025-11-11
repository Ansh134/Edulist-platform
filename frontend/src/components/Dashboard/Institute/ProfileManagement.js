import React, { useState } from 'react';
import { toast } from 'react-toastify';

const ProfileManagement = ({ institute, onUpdate }) => {
  const [formData, setFormData] = useState({
    name: institute?.name || '',
    category: institute?.category || 'school',
    description: institute?.description || '',
    establishedYear: institute?.establishedYear || new Date().getFullYear(),
    affiliation: institute?.affiliation || '',
    contact: {
      phone: institute?.contact?.phone || '',
      email: institute?.contact?.email || '',
      website: institute?.contact?.website || ''
    },
    address: {
      street: institute?.address?.street || '',
      city: institute?.address?.city || '',
      state: institute?.address?.state || '',
      pincode: institute?.address?.pincode || '',
      country: institute?.address?.country || 'India'
    },
    facilities: institute?.facilities || []
  });

  const [loading, setLoading] = useState(false);

  const facilitiesList = [
    'Library', 'Laboratory', 'Sports Ground', 'Computer Lab', 'Cafeteria',
    'Auditorium', 'Hostel', 'Transport', 'WiFi', 'Smart Classes',
    'Playground', 'Swimming Pool', 'Art Room', 'Music Room', 'Dance Studio'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
  };

  const handleFacilityToggle = (facility) => {
    setFormData(prev => ({
      ...prev,
      facilities: prev.facilities.includes(facility)
        ? prev.facilities.filter(f => f !== facility)
        : [...prev.facilities, facility]
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Profile updated successfully!');
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      toast.info('Image upload functionality would be implemented here');
      // In real app, you would upload to cloud storage and get URL
    }
  };

  return (
    <div className="profile-management">
      <div className="section-header">
        <h2>Institute Profile Management</h2>
        <p>Update your institute information and contact details</p>
      </div>

      <form onSubmit={handleSubmit} className="profile-form">
        {/* Basic Information */}
        <div className="form-section">
          <h3>Basic Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Institute Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="form-control"
                required
              />
            </div>
            <div className="form-group">
              <label>Category *</label>
              <select
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="form-control"
                required
              >
                <option value="school">School</option>
                <option value="college">College</option>
                <option value="university">University</option>
                <option value="coaching">Coaching Center</option>
                <option value="preschool">Preschool</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="form-group">
              <label>Established Year</label>
              <input
                type="number"
                name="establishedYear"
                value={formData.establishedYear}
                onChange={handleInputChange}
                className="form-control"
                min="1900"
                max={new Date().getFullYear()}
              />
            </div>
            <div className="form-group">
              <label>Affiliation/Board</label>
              <input
                type="text"
                name="affiliation"
                value={formData.affiliation}
                onChange={handleInputChange}
                className="form-control"
                placeholder="e.g., CBSE, ICSE, State Board"
              />
            </div>
          </div>

          <div className="form-group">
            <label>Description *</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleInputChange}
              rows="4"
              className="form-control"
              placeholder="Describe your institute, achievements, vision, etc."
              required
            />
          </div>
        </div>

        {/* Contact Information */}
        <div className="form-section">
          <h3>Contact Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Phone Number *</label>
              <input
                type="tel"
                name="contact.phone"
                value={formData.contact.phone}
                onChange={handleInputChange}
                className="form-control"
                required
              />
            </div>
            <div className="form-group">
              <label>Email Address *</label>
              <input
                type="email"
                name="contact.email"
                value={formData.contact.email}
                onChange={handleInputChange}
                className="form-control"
                required
              />
            </div>
            <div className="form-group">
              <label>Website</label>
              <input
                type="url"
                name="contact.website"
                value={formData.contact.website}
                onChange={handleInputChange}
                className="form-control"
                placeholder="https://example.com"
              />
            </div>
          </div>
        </div>

        {/* Address Information */}
        <div className="form-section">
          <h3>Address Information</h3>
          <div className="form-grid">
            <div className="form-group">
              <label>Street Address</label>
              <input
                type="text"
                name="address.street"
                value={formData.address.street}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
            <div className="form-group">
              <label>City *</label>
              <input
                type="text"
                name="address.city"
                value={formData.address.city}
                onChange={handleInputChange}
                className="form-control"
                required
              />
            </div>
            <div className="form-group">
              <label>State *</label>
              <input
                type="text"
                name="address.state"
                value={formData.address.state}
                onChange={handleInputChange}
                className="form-control"
                required
              />
            </div>
            <div className="form-group">
              <label>Pincode</label>
              <input
                type="text"
                name="address.pincode"
                value={formData.address.pincode}
                onChange={handleInputChange}
                className="form-control"
              />
            </div>
          </div>
        </div>

        {/* Facilities */}
        <div className="form-section">
          <h3>Facilities & Infrastructure</h3>
          <p>Select all facilities available at your institute</p>
          <div className="facilities-grid">
            {facilitiesList.map(facility => (
              <label key={facility} className="facility-checkbox">
                <input
                  type="checkbox"
                  checked={formData.facilities.includes(facility)}
                  onChange={() => handleFacilityToggle(facility)}
                />
                <span className="checkmark"></span>
                <span>{facility}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Image Upload */}
        <div className="form-section">
          <h3>Institute Photos</h3>
          <p>Upload photos of your campus, classrooms, and facilities</p>
          <div className="image-upload-section">
            <div className="image-upload-placeholder">
              <div className="upload-icon">📷</div>
              <p>Click to upload institute photos</p>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                multiple
                className="image-upload-input"
              />
            </div>
            <div className="uploaded-images">
              <div className="uploaded-image">
                <div className="image-preview">🏫</div>
                <button type="button" className="btn-remove-image">×</button>
              </div>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? '💾 Saving...' : '💾 Save Changes'}
          </button>
          <button type="button" className="btn btn-outline" onClick={() => setFormData({
            name: institute?.name || '',
            category: institute?.category || 'school',
            description: institute?.description || '',
            // ... reset all fields
          })}>
            🔄 Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileManagement;