import React, { useState } from 'react';
import { toast } from 'react-toastify';
import './CourseManagement.css';

const CourseManagement = ({ institute, onUpdate }) => {
  const [courses, setCourses] = useState(institute?.courses || []);
  const [showForm, setShowForm] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    duration: '',
    fees: '',
    description: '',
    eligibility: '',
    admissionProcess: ''
  });

  const handleInputChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingCourse) {
      // Update existing course
      setCourses(prev => prev.map(course => 
        course.id === editingCourse.id 
          ? { ...course, ...formData, fees: parseFloat(formData.fees) }
          : course
      ));
      toast.success('Course updated successfully!');
    } else {
      // Add new course
      const newCourse = {
        id: Date.now(),
        ...formData,
        fees: parseFloat(formData.fees)
      };
      setCourses(prev => [...prev, newCourse]);
      toast.success('Course added successfully!');
    }

    setFormData({ name: '', duration: '', fees: '', description: '', eligibility: '', admissionProcess: '' });
    setEditingCourse(null);
    setShowForm(false);
    onUpdate?.();
  };

  const handleEdit = (course) => {
    setEditingCourse(course);
    setFormData({
      name: course.name,
      duration: course.duration,
      fees: course.fees.toString(),
      description: course.description || '',
      eligibility: course.eligibility || '',
      admissionProcess: course.admissionProcess || ''
    });
    setShowForm(true);
  };

  const handleDelete = (courseId) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(prev => prev.filter(course => course.id !== courseId));
      toast.success('Course deleted successfully!');
      onUpdate?.();
    }
  };

  const cancelEdit = () => {
    setFormData({ name: '', duration: '', fees: '', description: '', eligibility: '', admissionProcess: '' });
    setEditingCourse(null);
    setShowForm(false);
  };

  return (
    <div className="course-management">
      <div className="section-header">
        <h2>Course Management</h2>
        <p>Manage your institute's course offerings</p>
      </div>

      {!showForm ? (
        <div className="management-actions">
          <button 
            onClick={() => setShowForm(true)}
            className="btn btn-primary"
          >
            + Add New Course
          </button>
        </div>
      ) : (
        <div className="form-section">
          <h3>{editingCourse ? 'Edit Course' : 'Add New Course'}</h3>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-grid">
              <div className="form-group">
                <label>Course Name *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="form-control"
                  placeholder="e.g., B.Sc. Computer Science"
                />
              </div>
              <div className="form-group">
                <label>Duration *</label>
                <input
                  type="text"
                  name="duration"
                  value={formData.duration}
                  onChange={handleInputChange}
                  required
                  className="form-control"
                  placeholder="e.g., 3 years, 6 months"
                />
              </div>
              <div className="form-group">
                <label>Annual Fees (₹) *</label>
                <input
                  type="number"
                  name="fees"
                  value={formData.fees}
                  onChange={handleInputChange}
                  required
                  className="form-control"
                  placeholder="e.g., 50000"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Eligibility Criteria</label>
              <textarea
                name="eligibility"
                value={formData.eligibility}
                onChange={handleInputChange}
                rows="3"
                className="form-control"
                placeholder="e.g., 10+2 with Science stream, Minimum 60% marks"
              />
            </div>

            <div className="form-group">
              <label>Admission Process</label>
              <textarea
                name="admissionProcess"
                value={formData.admissionProcess}
                onChange={handleInputChange}
                rows="3"
                className="form-control"
                placeholder="Describe the admission process, required documents, etc."
              />
            </div>

            <div className="form-group">
              <label>Course Description *</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="4"
                required
                className="form-control"
                placeholder="Describe the course curriculum, subjects, career opportunities, etc."
              />
            </div>

            <div className="form-actions">
              <button type="submit" className="btn btn-primary">
                {editingCourse ? 'Update Course' : 'Add Course'}
              </button>
              <button type="button" onClick={cancelEdit} className="btn btn-outline">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="courses-list">
        <h3>Current Courses ({courses.length})</h3>
        {courses.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📚</div>
            <p>No courses added yet</p>
            <button 
              onClick={() => setShowForm(true)}
              className="btn btn-primary"
            >
              Add Your First Course
            </button>
          </div>
        ) : (
          <div className="courses-grid">
            {courses.map(course => (
              <div key={course.id} className="course-card">
                <div className="course-header">
                  <h4>{course.name}</h4>
                  <div className="course-actions">
                    <button 
                      onClick={() => handleEdit(course)}
                      className="btn-icon"
                      title="Edit course"
                    >
                      ✏️
                    </button>
                    <button 
                      onClick={() => handleDelete(course.id)}
                      className="btn-icon danger"
                      title="Delete course"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
                <div className="course-details">
                  <div className="course-detail">
                    <span className="detail-label">Duration:</span>
                    <span>{course.duration}</span>
                  </div>
                  <div className="course-detail">
                    <span className="detail-label">Annual Fees:</span>
                    <span>₹{course.fees?.toLocaleString()}</span>
                  </div>
                  {course.eligibility && (
                    <div className="course-detail">
                      <span className="detail-label">Eligibility:</span>
                      <span>{course.eligibility}</span>
                    </div>
                  )}
                </div>
                <p className="course-description">{course.description}</p>
                {course.admissionProcess && (
                  <div className="admission-info">
                    <strong>Admission Process:</strong>
                    <p>{course.admissionProcess}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CourseManagement;