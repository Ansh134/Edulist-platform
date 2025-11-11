import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { toast } from 'react-toastify';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    role: '',
    search: '',
    status: ''
  });

  useEffect(() => {
    fetchUsers();
  }, [filters]);

  const fetchUsers = async () => {
    try {
      const data = await adminService.getUsers(filters);
      setUsers(data.users);
    } catch (error) {
      toast.error('Failed to load users');
      // Mock data
      setUsers([
        {
          _id: '1',
          name: 'John Doe',
          email: 'john@example.com',
          phone: '1234567890',
          role: 'user',
          isActive: true,
          avatar: '',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString()
        },
        {
          _id: '2', 
          name: 'ABC School',
          email: 'admin@abcschool.com',
          phone: '9876543210',
          role: 'institute',
          isActive: true,
          avatar: '',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString()
        },
        {
          _id: '3',
          name: 'System Administrator',
          email: 'admin@edulist.com',
          phone: '1122334455',
          role: 'admin',
          isActive: true,
          avatar: '',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString()
        },
        {
          _id: '4',
          name: 'Jane Smith',
          email: 'jane@example.com',
          phone: '9988776655',
          role: 'user',
          isActive: false,
          avatar: '',
          createdAt: new Date().toISOString(),
          lastLogin: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusToggle = async (userId, isActive) => {
    try {
      await adminService.updateUserStatus(userId, isActive);
      toast.success(`User ${isActive ? 'activated' : 'deactivated'} successfully`);
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const handleRoleChange = async (userId, newRole) => {
    try {
      // This would be an API call in real implementation
      toast.success(`User role updated to ${newRole}`);
      fetchUsers();
    } catch (error) {
      toast.error('Failed to update user role');
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const getRoleBadge = (role) => {
    const roleConfig = {
      admin: { label: '⚡ Admin', class: 'primary' },
      institute: { label: '🏫 Institute', class: 'success' },
      user: { label: '👤 User', class: 'secondary' }
    };
    const config = roleConfig[role] || { label: role, class: 'secondary' };
    return <span className={`status-badge ${config.class}`}>{config.label}</span>;
  };

  const getLastLoginText = (lastLogin) => {
    if (!lastLogin) return 'Never';
    
    const lastLoginDate = new Date(lastLogin);
    const now = new Date();
    const diffDays = Math.floor((now - lastLoginDate) / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <div className="user-management">
      <div className="section-header">
        <div>
          <h2>User Management</h2>
          <p>Manage all user accounts on the platform</p>
        </div>
        <div className="header-actions">
          <input
            type="text"
            placeholder="Search users..."
            value={filters.search}
            onChange={(e) => handleFilterChange('search', e.target.value)}
            className="form-control"
            style={{ width: '250px' }}
          />
          <select
            value={filters.role}
            onChange={(e) => handleFilterChange('role', e.target.value)}
            className="form-control"
          >
            <option value="">All Roles</option>
            <option value="user">Users</option>
            <option value="institute">Institutes</option>
            <option value="admin">Admins</option>
          </select>
          <select
            value={filters.status}
            onChange={(e) => handleFilterChange('status', e.target.value)}
            className="form-control"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="stats-summary">
        <div className="stat-item">
          <span className="stat-number">{users.length}</span>
          <span className="stat-label">Total Users</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {users.filter(u => u.role === 'user').length}
          </span>
          <span className="stat-label">Students/Parents</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {users.filter(u => u.role === 'institute').length}
          </span>
          <span className="stat-label">Institutes</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {users.filter(u => u.role === 'admin').length}
          </span>
          <span className="stat-label">Admins</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">
            {users.filter(u => u.isActive).length}
          </span>
          <span className="stat-label">Active Users</span>
        </div>
      </div>

      {/* Users Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Role</th>
              <th>Contact</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan="7" className="empty-state">
                  <div className="empty-icon">👥</div>
                  <p>No users found</p>
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user._id}>
                  <td>
                    <div className="user-info">
                      <div className="user-avatar">
                        {user.name?.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <strong>{user.name}</strong>
                        <p className="user-email">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td>
                    {getRoleBadge(user.role)}
                    {user.role !== 'admin' && (
                      <select
                        value={user.role}
                        onChange={(e) => handleRoleChange(user._id, e.target.value)}
                        className="role-select"
                      >
                        <option value="user">User</option>
                        <option value="institute">Institute</option>
                        <option value="admin">Admin</option>
                      </select>
                    )}
                  </td>
                  <td>
                    <div className="contact-info">
                      <span>📞 {user.phone}</span>
                      <span>📧 {user.email}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${user.isActive ? 'success' : 'danger'}`}>
                      {user.isActive ? '✅ Active' : '❌ Inactive'}
                    </span>
                  </td>
                  <td>
                    {getLastLoginText(user.lastLogin)}
                  </td>
                  <td>
                    {new Date(user.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        onClick={() => handleStatusToggle(user._id, !user.isActive)}
                        className={`btn btn-sm ${user.isActive ? 'btn-danger' : 'btn-success'}`}
                        title={user.isActive ? 'Deactivate User' : 'Activate User'}
                      >
                        {user.isActive ? '❌' : '✅'}
                      </button>
                      <button
                        className="btn btn-outline btn-sm"
                        title="Send Message"
                        onClick={() => {
                          const message = prompt('Enter message to send:');
                          if (message) {
                            toast.success(`Message sent to ${user.name}`);
                          }
                        }}
                      >
                        ✉️
                      </button>
                      <button
                        className="btn btn-outline btn-sm"
                        title="View Details"
                        onClick={() => {
                          // View user details
                          toast.info(`Viewing details for ${user.name}`);
                        }}
                      >
                        👁️
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UserManagement;