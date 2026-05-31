const API_BASE = import.meta.env.VITE_API_BASE_URL || 'https://task-manager-backend-pl8v.onrender.com/api';

const request = async (path, options = {}) => {
  const token = localStorage.getItem('taskManagerToken');
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers,
    });
  } catch {
    throw new Error('Backend API is not reachable. Please start the server on port 5000.');
  }

  const body = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(body.message || 'Request failed');
  }

  return body;
};

export const register = (payload) => request('/auth/register', { method: 'POST', body: JSON.stringify(payload) });
export const login = (payload) => request('/auth/login', { method: 'POST', body: JSON.stringify(payload) });
export const getTasks = () => request('/tasks');
export const createTask = (payload) => request('/tasks', { method: 'POST', body: JSON.stringify(payload) });
export const updateTask = (id, payload) => request(`/tasks/${id}`, { method: 'PUT', body: JSON.stringify(payload) });
export const deleteTask = (id) => request(`/tasks/${id}`, { method: 'DELETE' });
