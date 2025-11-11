import React, { useState, useEffect } from 'react';
import { toast } from 'react-toastify';
import './EnquiryManagement.css';
const EnquiryManagement = ({ institute, onUpdate }) => {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [showResponseModal, setShowResponseModal] = useState(false);
  const [responseText, setResponseText] = useState('');
  const [filters, setFilters] = useState({
    status: 'all',
    search: ''
  });

  useEffect(() => {
    fetchEnquiries();
  }, [filters]);

  const fetchEnquiries = async () => {
    try {
      // Mock data - in real app, this would come from API
      const mockEnquiries = [
        {
          id: 1,
          name: 'Raj Sharma',
          email: 'raj@example.com',
          phone: '+91 9876543210',
          message: 'Interested in admission for my son in 11th grade. Can you please share the admission procedure and fee structure?',
          courseInterest: 'Science Stream - 11th & 12th',
          status: 'new',
          date: '2024-01-15',
          createdAt: new Date('2024-01-15').toISOString()
        },
        {
          id: 2,
          name: 'Priya Patel',
          email: 'priya@example.com',
          phone: '+91 9876543211',
          message: 'Looking for information about science courses and scholarship opportunities.',
          courseInterest: 'CBSE Primary Education',
          status: 'contacted',
          date: '2024-01-14',
          createdAt: new Date('2024-01-14').toISOString(),
          response: {
            text: 'Thank you for your enquiry. We have sent the course details to your email.',
            respondedAt: new Date('2024-01-14').toISOString()
          }
        },
        {
          id: 3,
          name: 'Amit Kumar',
          email: 'amit@example.com',
          phone: '+91 9876543212',
          message: 'Want to know about hostel facilities and transportation.',
          courseInterest: 'B.Sc. Computer Science',
          status: 'closed',
          date: '2024-01-10',
          createdAt: new Date('2024-01-10').toISOString(),
          response: {
            text: 'Hostel details and transportation information sent. Admission confirmed.',
            respondedAt: new Date('2024-01-12').toISOString()
          }
        }
      ];

      let filteredEnquiries = mockEnquiries;

      // Apply status filter
      if (filters.status !== 'all') {
        filteredEnquiries = filteredEnquiries.filter(enquiry => enquiry.status === filters.status);
      }

      // Apply search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        filteredEnquiries = filteredEnquiries.filter(enquiry => 
          enquiry.name.toLowerCase().includes(searchLower) ||
          enquiry.email.toLowerCase().includes(searchLower) ||
          enquiry.courseInterest.toLowerCase().includes(searchLower)
        );
      }

      setEnquiries(filteredEnquiries);
    } catch (error) {
      toast.error('Failed to load enquiries');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusUpdate = async (enquiryId, status) => {
    try {
      // In real app, this would be an API call
      setEnquiries(prev => prev.map(enquiry =>
        enquiry.id === enquiryId ? { ...enquiry, status } : enquiry
      ));
      toast.success(`Enquiry marked as ${status}`);
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to update enquiry status');
    }
  };

  const handleRespond = (enquiry) => {
    setSelectedEnquiry(enquiry);
    setResponseText(enquiry.response?.text || '');
    setShowResponseModal(true);
  };

  const handleSendResponse = async () => {
    if (!responseText.trim()) {
      toast.error('Please enter a response message');
      return;
    }

    try {
      // In real app, this would send email and save response
      setEnquiries(prev => prev.map(enquiry =>
        enquiry.id === selectedEnquiry.id
          ? {
              ...enquiry,
              status: 'contacted',
              response: {
                text: responseText,
                respondedAt: new Date().toISOString()
              }
            }
          : enquiry
      ));

      toast.success('Response sent successfully!');
      setShowResponseModal(false);
      setSelectedEnquiry(null);
      setResponseText('');
      onUpdate?.();
    } catch (error) {
      toast.error('Failed to send response');
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      new: { label: '🆕 New', class: 'warning' },
      contacted: { label: '💬 Contacted', class: 'success' },
      closed: { label: '✅ Closed', class: 'secondary' }
    };
    const config = statusConfig[status] || { label: status, class: 'secondary' };
    return <span className={`status-badge ${config.class}`}>{config.label}</span>;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading enquiries...</p>
      </div>
    );
  }

  return (
    <div className="enquiry-management">
      <div className="section-header">
        <div>
          <h2>Enquiry Management</h2>
          <p>Manage and respond to student enquiries</p>
        </div>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search enquiries..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="form-control"
            style={{ width: '250px' }}
          />
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="form-control"
          >
            <option value="all">All Status</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="closed">Closed</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="stats-summary">
        <div className="stat-item">
          <span className="stat-number">{enquiries.length}</span>
          <span className="stat-label">Total Enquiries</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {enquiries.filter(e => e.status === 'new').length}
          </span>
          <span className="stat-label">New Enquiries</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {enquiries.filter(e => e.status === 'contacted').length}
          </span>
          <span className="stat-label">Contacted</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {enquiries.filter(e => e.status === 'closed').length}
          </span>
          <span className="stat-label">Closed</span>
        </div>
      </div>

      {/* Enquiries List */}
      <div className="enquiries-list">
        {enquiries.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📧</div>
            <h3>No enquiries found</h3>
            <p>Try adjusting your search criteria</p>
          </div>
        ) : (
          enquiries.map((enquiry) => (
            <div key={enquiry.id} className="enquiry-card">
              <div className="enquiry-header">
                <div className="enquirer-info">
                  <div className="enquirer-avatar">
                    {enquiry.name.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3>{enquiry.name}</h3>
                    <div className="enquirer-contact">
                      <span>📧 {enquiry.email}</span>
                      <span>📞 {enquiry.phone}</span>
                    </div>
                  </div>
                </div>
                <div className="enquiry-meta">
                  {getStatusBadge(enquiry.status)}
                  <span className="enquiry-date">{enquiry.date}</span>
                  <span className="course-interest">{enquiry.courseInterest}</span>
                </div>
              </div>

              <div className="enquiry-body">
                <p>{enquiry.message}</p>
              </div>

              {enquiry.response && (
                <div className="enquiry-response">
                  <div className="response-header">
                    <strong>Your Response:</strong>
                    <span className="response-date">
                      {new Date(enquiry.response.respondedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <p>{enquiry.response.text}</p>
                </div>
              )}

              <div className="enquiry-actions">
                <select
                  value={enquiry.status}
                  onChange={(e) => handleStatusUpdate(enquiry.id, e.target.value)}
                  className="status-select"
                >
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="closed">Closed</option>
                </select>
                
                <button 
                  onClick={() => handleRespond(enquiry)}
                  className="btn btn-primary btn-sm"
                >
                  {enquiry.response ? '✏️ Edit Response' : '💬 Respond'}
                </button>
                
                <button className="btn btn-outline btn-sm">
                  📞 Call
                </button>
                
                <button className="btn btn-outline btn-sm">
                  📧 Email
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Response Modal */}
      {showResponseModal && selectedEnquiry && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>Respond to Enquiry</h3>
              <button onClick={() => setShowResponseModal(false)} className="btn-close">×</button>
            </div>
            <div className="modal-body">
              <div className="enquiry-preview">
                <strong>From: {selectedEnquiry.name}</strong>
                <p>{selectedEnquiry.message}</p>
              </div>
              
              <div className="form-group">
                <label>Your Response *</label>
                <textarea
                  value={responseText}
                  onChange={(e) => setResponseText(e.target.value)}
                  rows="6"
                  className="form-control"
                  placeholder="Type your response here. This will be sent via email to the enquirer."
                  required
                />
              </div>

              <div className="response-templates">
                <label>Quick Response Templates:</label>
                <div className="template-buttons">
                  <button
                    type="button"
                    onClick={() => setResponseText('Thank you for your enquiry. We will get back to you shortly with more information.')}
                    className="btn btn-outline btn-sm"
                  >
                    Basic Acknowledgement
                  </button>
                  <button
                    type="button"
                    onClick={() => setResponseText('Thank you for your interest in our institute. We have sent the detailed course information and fee structure to your email address. Please check your inbox.')}
                    className="btn btn-outline btn-sm"
                  >
                    Course Information Sent
                  </button>
                  <button
                    type="button"
                    onClick={() => setResponseText('We would like to schedule a campus tour for you. Please let us know your convenient date and time.')}
                    className="btn btn-outline btn-sm"
                  >
                    Schedule Campus Tour
                  </button>
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button onClick={() => setShowResponseModal(false)} className="btn btn-outline">
                Cancel
              </button>
              <button onClick={handleSendResponse} className="btn btn-primary">
                📧 Send Response
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default EnquiryManagement;