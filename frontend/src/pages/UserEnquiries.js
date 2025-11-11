// src/pages/UserEnquiries.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './UserEnquiries.css';

const UserEnquiries = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [newMessage, setNewMessage] = useState('');

  // Mock enquiries data
  const mockEnquiries = [
    {
      id: 1,
      instituteId: '3',
      instituteName: 'IIT Bombay',
      instituteType: 'Engineering College',
      subject: 'Admission Query - B.Tech Computer Science',
      message: 'I would like to know about the admission process for B.Tech Computer Science for the academic year 2024-25. Could you please share the important dates, eligibility criteria, and selection process?',
      status: 'replied',
      priority: 'high',
      date: '2024-01-15T10:30:00',
      lastUpdated: '2024-01-16T14:20:00',
      responses: [
        {
          id: 1,
          sender: 'IIT Bombay Admissions',
          message: 'Thank you for your interest in IIT Bombay. The admission process for B.Tech programs is through JEE Advanced. Important dates for 2024-25 will be announced in March 2024. Please check our website regularly for updates.',
          timestamp: '2024-01-16T14:20:00',
          isInstitute: true
        }
      ],
      category: 'admission'
    },
    {
      id: 2,
      instituteId: '10',
      instituteName: 'AIIMS Delhi',
      instituteType: 'Medical College',
      subject: 'MBBS Entrance Exam Preparation',
      message: 'What is the best way to prepare for the AIIMS MBBS entrance exam? Are there any specific books or coaching institutes you would recommend?',
      status: 'pending',
      priority: 'medium',
      date: '2024-01-12T15:45:00',
      lastUpdated: '2024-01-12T15:45:00',
      responses: [],
      category: 'exam'
    },
    {
      id: 3,
      instituteId: '4',
      instituteName: 'Christ University',
      instituteType: 'Private University',
      subject: 'Scholarship Opportunities for MBA',
      message: 'I am interested in applying for the MBA program. Could you provide information about available scholarships, eligibility criteria, and application deadlines?',
      status: 'replied',
      priority: 'high',
      date: '2024-01-10T09:15:00',
      lastUpdated: '2024-01-11T11:30:00',
      responses: [
        {
          id: 1,
          sender: 'Christ University Admissions',
          message: 'We offer various scholarships based on academic performance, sports achievements, and financial need. The application deadline for scholarships is usually 2 weeks after the admission process begins. Please visit our scholarships page for detailed information.',
          timestamp: '2024-01-11T11:30:00',
          isInstitute: true
        },
        {
          id: 2,
          sender: 'You',
          message: 'Thank you for the information. I will check the scholarships page and apply accordingly.',
          timestamp: '2024-01-11T16:45:00',
          isInstitute: false
        }
      ],
      category: 'scholarship'
    },
    {
      id: 4,
      instituteId: '6',
      instituteName: 'Symbiosis International University',
      instituteType: 'Deemed University',
      subject: 'Hostel Facilities and Fees',
      message: 'Could you provide details about hostel facilities, including room types, amenities, and fee structure for international students?',
      status: 'replied',
      priority: 'medium',
      date: '2024-01-08T14:20:00',
      lastUpdated: '2024-01-09T10:15:00',
      responses: [
        {
          id: 1,
          sender: 'Symbiosis Hostel Administration',
          message: 'We offer AC and non-AC hostel rooms with single, double, and triple occupancy options. Facilities include Wi-Fi, laundry, common rooms, and 24/7 security. Fees range from ₹80,000 to ₹1,50,000 per semester depending on room type.',
          timestamp: '2024-01-09T10:15:00',
          isInstitute: true
        }
      ],
      category: 'facilities'
    },
    {
      id: 5,
      instituteId: '1',
      instituteName: 'Delhi Public School',
      instituteType: 'School',
      subject: 'Admission for Grade 11 Science Stream',
      message: 'I would like to inquire about the admission process for Grade 11 Science stream. What are the required documents and admission test details?',
      status: 'in-progress',
      priority: 'high',
      date: '2024-01-05T11:00:00',
      lastUpdated: '2024-01-06T09:30:00',
      responses: [
        {
          id: 1,
          sender: 'DPS Admissions',
          message: 'We have received your enquiry and are reviewing your request. Our admission team will contact you within 2-3 working days with detailed information about the admission process.',
          timestamp: '2024-01-06T09:30:00',
          isInstitute: true
        }
      ],
      category: 'admission'
    },
    {
      id: 6,
      instituteId: '8',
      instituteName: 'Vellore Institute of Technology',
      instituteType: 'Deemed University',
      subject: 'Placement Statistics for Computer Science',
      message: 'Could you share the placement statistics for B.Tech Computer Science graduates from the last academic year? Including average package, top recruiters, and placement percentage.',
      status: 'replied',
      priority: 'medium',
      date: '2024-01-03T16:40:00',
      lastUpdated: '2024-01-04T13:25:00',
      responses: [
        {
          id: 1,
          sender: 'VIT Placement Cell',
          message: 'For the 2022-23 academic year, B.Tech Computer Science had 92% placement rate with average package of ₹12.5 LPA and highest package of ₹45 LPA. Top recruiters include Microsoft, Google, Amazon, and Infosys.',
          timestamp: '2024-01-04T13:25:00',
          isInstitute: true
        }
      ],
      category: 'placement'
    }
  ];

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setEnquiries(mockEnquiries);
      setLoading(false);
    }, 1000);
  }, []);

  const filteredEnquiries = enquiries.filter(enquiry => {
    if (activeTab === 'all') return true;
    return enquiry.status === activeTab;
  });

  const handleViewInstitute = (instituteId) => {
    navigate(`/institute/${instituteId}`);
  };

  const handleSendMessage = (enquiryId) => {
    if (newMessage.trim()) {
      const updatedEnquiries = enquiries.map(enquiry => {
        if (enquiry.id === enquiryId) {
          const newResponse = {
            id: enquiry.responses.length + 1,
            sender: 'You',
            message: newMessage,
            timestamp: new Date().toISOString(),
            isInstitute: false
          };
          return {
            ...enquiry,
            status: 'in-progress',
            lastUpdated: new Date().toISOString(),
            responses: [...enquiry.responses, newResponse]
          };
        }
        return enquiry;
      });
      setEnquiries(updatedEnquiries);
      setNewMessage('');
    }
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      replied: { label: 'Replied', class: 'replied', icon: '✅' },
      'in-progress': { label: 'In Progress', class: 'in-progress', icon: '🔄' },
      pending: { label: 'Pending', class: 'pending', icon: '⏳' },
      closed: { label: 'Closed', class: 'closed', icon: '🔒' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return (
      <span className={`status-badge ${config.class}`}>
        {config.icon} {config.label}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const priorityConfig = {
      high: { label: 'High', class: 'high' },
      medium: { label: 'Medium', class: 'medium' },
      low: { label: 'Low', class: 'low' }
    };
    
    const config = priorityConfig[priority] || priorityConfig.medium;
    return <span className={`priority-badge ${config.class}`}>{config.label}</span>;
  };

  const getCategoryIcon = (category) => {
    const categoryIcons = {
      admission: '🎓',
      scholarship: '💰',
      facilities: '🏢',
      placement: '💼',
      exam: '📝',
      general: '❓'
    };
    return categoryIcons[category] || categoryIcons.general;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const stats = {
    total: enquiries.length,
    replied: enquiries.filter(e => e.status === 'replied').length,
    pending: enquiries.filter(e => e.status === 'pending').length,
    inProgress: enquiries.filter(e => e.status === 'in-progress').length
  };

  if (loading) {
    return (
      <div className="user-enquiries loading">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your enquiries...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="user-enquiries">
      {/* Header Section */}
      <div className="enquiries-header">
        <div className="header-content">
          <button onClick={() => navigate('/user/dashboard')} className="back-button">
            ← Back to Dashboard
          </button>
          <div className="header-main">
            <div className="header-text">
              <h1>My Enquiries</h1>
              <p>Track and manage all your institute communications in one place</p>
            </div>
            <div className="header-stats">
              <div className="stat-card">
                <div className="stat-icon">📧</div>
                <div className="stat-content">
                  <h3>{stats.total}</h3>
                  <p>Total Enquiries</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-content">
                  <h3>{stats.replied}</h3>
                  <p>Replied</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🔄</div>
                <div className="stat-content">
                  <h3>{stats.inProgress}</h3>
                  <p>In Progress</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⏳</div>
                <div className="stat-content">
                  <h3>{stats.pending}</h3>
                  <p>Pending</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="enquiries-content">
        {/* Tabs */}
        <div className="enquiries-tabs">
          <button 
            className={`tab-button ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All Enquiries ({stats.total})
          </button>
          <button 
            className={`tab-button ${activeTab === 'replied' ? 'active' : ''}`}
            onClick={() => setActiveTab('replied')}
          >
            Replied ({stats.replied})
          </button>
          <button 
            className={`tab-button ${activeTab === 'in-progress' ? 'active' : ''}`}
            onClick={() => setActiveTab('in-progress')}
          >
            In Progress ({stats.inProgress})
          </button>
          <button 
            className={`tab-button ${activeTab === 'pending' ? 'active' : ''}`}
            onClick={() => setActiveTab('pending')}
          >
            Pending ({stats.pending})
          </button>
        </div>

        <div className="enquiries-layout">
          {/* Enquiries List */}
          <div className="enquiries-list">
            {filteredEnquiries.length > 0 ? (
              filteredEnquiries.map(enquiry => (
                <div 
                  key={enquiry.id} 
                  className={`enquiry-card ${selectedEnquiry?.id === enquiry.id ? 'active' : ''}`}
                  onClick={() => setSelectedEnquiry(enquiry)}
                >
                  <div className="enquiry-header">
                    <div className="enquiry-category">
                      <span className="category-icon">
                        {getCategoryIcon(enquiry.category)}
                      </span>
                    </div>
                    <div className="enquiry-main">
                      <h3>{enquiry.subject}</h3>
                      <p className="institute-name">{enquiry.instituteName}</p>
                    </div>
                    <div className="enquiry-meta">
                      {getStatusBadge(enquiry.status)}
                      {getPriorityBadge(enquiry.priority)}
                    </div>
                  </div>

                  <div className="enquiry-preview">
                    <p>{enquiry.message.substring(0, 100)}...</p>
                  </div>

                  <div className="enquiry-footer">
                    <span className="enquiry-date">
                      {formatDate(enquiry.date)}
                    </span>
                    <span className="response-count">
                      💬 {enquiry.responses.length} {enquiry.responses.length === 1 ? 'response' : 'responses'}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <div className="empty-icon">📧</div>
                <h3>No enquiries found</h3>
                <p>
                  {activeTab === 'all' 
                    ? "You haven't made any enquiries yet. Start exploring institutes to get more information!"
                    : `You don't have any ${activeTab} enquiries at the moment.`
                  }
                </p>
                <button 
                  className="btn btn-primary"
                  onClick={() => navigate('/search')}
                >
                  🔍 Browse Institutes
                </button>
              </div>
            )}
          </div>

          {/* Enquiry Details */}
          {selectedEnquiry && (
            <div className="enquiry-details">
              <div className="details-header">
                <div className="details-main">
                  <h2>{selectedEnquiry.subject}</h2>
                  <div className="institute-info">
                    <span 
                      className="institute-link"
                      onClick={() => handleViewInstitute(selectedEnquiry.instituteId)}
                    >
                      🏫 {selectedEnquiry.instituteName}
                    </span>
                    <span className="institute-type">{selectedEnquiry.instituteType}</span>
                  </div>
                </div>
                <div className="details-meta">
                  {getStatusBadge(selectedEnquiry.status)}
                  {getPriorityBadge(selectedEnquiry.priority)}
                </div>
              </div>

              {/* Conversation Thread */}
              <div className="conversation-thread">
                {/* Original Message */}
                <div className="message user-message">
                  <div className="message-header">
                    <strong>You</strong>
                    <span className="message-time">
                      {formatDate(selectedEnquiry.date)}
                    </span>
                  </div>
                  <div className="message-content">
                    <p>{selectedEnquiry.message}</p>
                  </div>
                </div>

                {/* Responses */}
                {selectedEnquiry.responses.map(response => (
                  <div 
                    key={response.id} 
                    className={`message ${response.isInstitute ? 'institute-message' : 'user-message'}`}
                  >
                    <div className="message-header">
                      <strong>{response.sender}</strong>
                      <span className="message-time">
                        {formatDate(response.timestamp)}
                      </span>
                    </div>
                    <div className="message-content">
                      <p>{response.message}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Reply Section */}
              <div className="reply-section">
                <textarea
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  placeholder="Type your reply here..."
                  rows="3"
                  className="reply-input"
                />
                <div className="reply-actions">
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleSendMessage(selectedEnquiry.id)}
                    disabled={!newMessage.trim()}
                  >
                    📤 Send Reply
                  </button>
                  <button 
                    className="btn btn-outline"
                    onClick={() => setSelectedEnquiry(null)}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {!selectedEnquiry && (
            <div className="enquiry-placeholder">
              <div className="placeholder-content">
                <div className="placeholder-icon">💬</div>
                <h3>Select an Enquiry</h3>
                <p>Choose an enquiry from the list to view the conversation and send replies</p>
              </div>
            </div>
          )}
        </div>

        {/* Quick Actions Sidebar */}
        <div className="enquiries-sidebar">
          <div className="sidebar-card">
            <h3>Quick Actions</h3>
            <div className="action-buttons">
              <button 
                className="btn btn-primary full-width"
                onClick={() => navigate('/search')}
              >
                🏫 Make New Enquiry
              </button>
              <button 
                className="btn btn-outline full-width"
                onClick={() => navigate('/user/dashboard')}
              >
                📊 Back to Dashboard
              </button>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Enquiry Tips</h3>
            <div className="tips-list">
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Be specific and clear in your questions to get better responses</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Check the institute's website first for basic information</p>
              </div>
              <div className="tip-item">
                <div className="tip-icon">💡</div>
                <p>Include relevant details like your academic background and interests</p>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Response Time</h3>
            <div className="response-stats">
              <div className="stat-item">
                <span className="stat-label">Average Response Time</span>
                <span className="stat-value">24-48 hours</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Quickest Response</span>
                <span className="stat-value">2 hours</span>
              </div>
              <div className="stat-item">
                <span className="stat-label">Response Rate</span>
                <span className="stat-value">92%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserEnquiries;