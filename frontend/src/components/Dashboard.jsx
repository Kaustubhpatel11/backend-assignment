import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tasksAPI } from '../services/api';

function Dashboard({ user, onLogout }) {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
  });
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    status: 'pending',
    priority: 'medium',
  });
  const [editingTask, setEditingTask] = useState(null);

  useEffect(() => {
    fetchTasks();
    fetchStats();
  }, [filters]);

  const fetchTasks = async () => {
    try {
      const response = await tasksAPI.getTasks(filters);
      setTasks(response.data.data.tasks);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch tasks');
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await tasksAPI.getStats();
      setStats(response.data.data);
    } catch (err) {
      console.error('Failed to fetch stats');
    }
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    try {
      await tasksAPI.createTask(newTask);
      setNewTask({
        title: '',
        description: '',
        status: 'pending',
        priority: 'medium',
      });
      fetchTasks();
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create task');
    }
  };

  const handleUpdateTask = async (id, updates) => {
    try {
      await tasksAPI.updateTask(id, updates);
      setEditingTask(null);
      fetchTasks();
      fetchStats();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        await tasksAPI.deleteTask(id);
        fetchTasks();
        fetchStats();
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to delete task');
      }
    }
  };

  const getStatusCount = (status) => {
    return stats?.byStatus?.find((s) => s._id === status)?.count || 0;
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>Task Manager</h1>
        <div className="user-info">
          <span>Welcome, <strong>{user.name}</strong></span>
          <span className="badge">{user.role}</span>
          {user.role === 'admin' && (
            <Link to="/admin">
              <button className="btn-admin">Admin Panel</button>
            </Link>
          )}
          <button className="btn-logout" onClick={onLogout}>
            Logout
          </button>
        </div>
      </div>

      <div className="task-section">
        {error && <div className="message error">{error}</div>}

        {/* Statistics */}
        {stats && (
          <div className="task-stats">
            <div className="stat-card">
              <h3>{stats.total}</h3>
              <p>Total Tasks</p>
            </div>
            <div className="stat-card">
              <h3>{getStatusCount('pending')}</h3>
              <p>Pending</p>
            </div>
            <div className="stat-card">
              <h3>{getStatusCount('in-progress')}</h3>
              <p>In Progress</p>
            </div>
            <div className="stat-card">
              <h3>{getStatusCount('completed')}</h3>
              <p>Completed</p>
            </div>
          </div>
        )}

        <h2>Create New Task</h2>
        <form onSubmit={handleCreateTask} className="task-form">
          <div className="form-row">
            <input
              type="text"
              placeholder="Task title"
              value={newTask.title}
              onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
              required
            />
            <select
              value={newTask.status}
              onChange={(e) => setNewTask({ ...newTask, status: e.target.value })}
            >
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={newTask.priority}
              onChange={(e) => setNewTask({ ...newTask, priority: e.target.value })}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
          <input
            type="text"
            placeholder="Description (optional)"
            value={newTask.description}
            onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
            style={{ width: '100%', marginBottom: '15px' }}
          />
          <button type="submit" className="btn-add">
            Add Task
          </button>
        </form>

        <h2>Your Tasks</h2>
        
        {/* Filters */}
        <div className="filters">
          <select
            value={filters.status}
            onChange={(e) => setFilters({ ...filters, status: e.target.value })}
          >
            <option value="">All Status</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
          <select
            value={filters.priority}
            onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
          >
            <option value="">All Priority</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        {/* Task List */}
        {loading ? (
          <p>Loading tasks...</p>
        ) : tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks found. Create your first task above!</p>
          </div>
        ) : (
          <div className="task-list">
            {tasks.map((task) => (
              <div key={task.id} className="task-item">
                {editingTask === task.id ? (
                  <div style={{ flex: 1 }}>
                    <input
                      type="text"
                      value={task.title}
                      onChange={(e) => {
                        const updated = tasks.map((t) =>
                          t.id === task.id ? { ...t, title: e.target.value } : t
                        );
                        setTasks(updated);
                      }}
                      style={{ width: '100%', marginBottom: '10px' }}
                    />
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <select
                        value={task.status}
                        onChange={(e) => {
                          const updated = tasks.map((t) =>
                            t.id === task.id ? { ...t, status: e.target.value } : t
                          );
                          setTasks(updated);
                        }}
                      >
                        <option value="pending">Pending</option>
                        <option value="in-progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                      <select
                        value={task.priority}
                        onChange={(e) => {
                          const updated = tasks.map((t) =>
                            t.id === task.id ? { ...t, priority: e.target.value } : t
                          );
                          setTasks(updated);
                        }}
                      >
                        <option value="low">Low</option>
                        <option value="medium">Medium</option>
                        <option value="high">High</option>
                      </select>
                      <button
                        className="btn-edit"
                        onClick={() =>
                          handleUpdateTask(task.id, {
                            title: task.title,
                            status: task.status,
                            priority: task.priority,
                          })
                        }
                      >
                        Save
                      </button>
                      <button className="btn-delete" onClick={() => setEditingTask(null)}>
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="task-info">
                      <h3>{task.title}</h3>
                      {task.description && <p>{task.description}</p>}
                      <div className="task-meta">
                        <span className={`task-badge ${task.status}`}>{task.status}</span>
                        <span className={`task-badge ${task.priority}`}>{task.priority}</span>
                        <span style={{ fontSize: '0.85rem', color: '#666' }}>
                          {new Date(task.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div className="task-actions">
                      <button className="btn-edit" onClick={() => setEditingTask(task.id)}>
                        Edit
                      </button>
                      <button className="btn-delete" onClick={() => handleDeleteTask(task.id)}>
                        Delete
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
