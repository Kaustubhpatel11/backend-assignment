import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { usersAPI } from '../services/api';

function AdminPanel({ user, onLogout }) {
  const [users, setUsers] = useState([]);
  const [systemStats, setSystemStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
    fetchSystemStats();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await usersAPI.getAllUsers();
      setUsers(response.data.data.users);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch users');
      setLoading(false);
    }
  };

  const fetchSystemStats = async () => {
    try {
      const response = await usersAPI.getSystemStats();
      setSystemStats(response.data.data);
    } catch (err) {
      console.error('Failed to fetch system stats');
    }
  };

  const handleToggleUserStatus = async (userId, currentStatus) => {
    try {
      await usersAPI.updateUser(userId, { isActive: !currentStatus });
      fetchUsers();
      fetchSystemStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update user');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user? All their tasks will be deleted.')) {
      try {
        await usersAPI.deleteUser(userId);
        fetchUsers();
        fetchSystemStats();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete user');
      }
    }
  };

  return (
    <div className="admin-panel">
      <div className="dashboard-header">
        <h1>Admin Panel</h1>
        <div className="user-info">
          <span>Welcome, <strong>{user.name}</strong></span>
          <span className="badge">{user.role}</span>
          <Link to="/dashboard">
            <button className="btn-admin" style={{ background: '#007bff' }}>
              Back to Dashboard
            </button>
          </Link>
          <button className="btn-logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="admin-section">
        {error && <div className="message error">{error}</div>}

        {/* System Statistics */}
        {systemStats && (
          <>
            <h2>System Statistics</h2>
            <div className="task-stats" style={{ marginBottom: '30px' }}>
              <div className="stat-card">
                <h3>{systemStats.users.total}</h3>
                <p>Total Users</p>
              </div>
              <div className="stat-card">
                <h3>{systemStats.users.active}</h3>
                <p>Active Users</p>
              </div>
              <div className="stat-card">
                <h3>{systemStats.tasks.total}</h3>
                <p>Total Tasks</p>
              </div>
              <div className="stat-card">
                <h3>
                  {systemStats.users.byRole.find((r) => r._id === 'admin')?.count || 0}
                </h3>
                <p>Admins</p>
              </div>
            </div>
          </>
        )}

        <h2>User Management</h2>
        {loading ? (
          <p>Loading users...</p>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Joined</th>
                <th>Last Login</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>{u.name}</td>
                  <td>{u.email}</td>
                  <td>
                    <span className="badge" style={{ fontSize: '0.8rem' }}>
                      {u.role}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`task-badge ${u.isActive ? 'completed' : 'pending'}`}
                      style={{ fontSize: '0.75rem' }}
                    >
                      {u.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                  <td>
                    {u.lastLogin
                      ? new Date(u.lastLogin).toLocaleDateString()
                      : 'Never'}
                  </td>
                  <td>
                    <button
                      className="btn-sm"
                      style={{
                        background: u.isActive ? '#ffc107' : '#28a745',
                        color: u.isActive ? '#333' : 'white',
                      }}
                      onClick={() => handleToggleUserStatus(u.id, u.isActive)}
                    >
                      {u.isActive ? 'Deactivate' : 'Activate'}
                    </button>
                    <button
                      className="btn-sm"
                      style={{ background: '#dc3545', color: 'white' }}
                      onClick={() => handleDeleteUser(u.id)}
                      disabled={u.id === user.id}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminPanel;
