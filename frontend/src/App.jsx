import { useEffect, useState } from 'react';
import { login, register, getTasks, createTask, updateTask, deleteTask } from './api';
import TaskBoard from './components/TaskBoard';
import TaskForm from './components/TaskForm';
import ThemeToggle from './components/ThemeToggle';
import WelcomeAuth from './components/WelcomeAuth';
import { initialAuthForm } from './constants';

const getSavedUser = () => {
  const savedUser = localStorage.getItem('taskManagerUser');
  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser);
  } catch {
    localStorage.removeItem('taskManagerUser');
    return null;
  }
};

const getSavedTheme = () => localStorage.getItem('taskManagerTheme') || 'light';

function App() {
  const [authMode, setAuthMode] = useState('login');
  const [form, setForm] = useState(initialAuthForm);
  const [user, setUser] = useState(() => getSavedUser());
  const [theme, setTheme] = useState(() => getSavedTheme());
  const [showDashboard, setShowDashboard] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [newTask, setNewTask] = useState('');
  const [selectedStage, setSelectedStage] = useState('Todo');
  const [newPriority, setNewPriority] = useState('Medium');
  const [newDueDate, setNewDueDate] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('taskManagerTheme', theme);
  }, [theme]);

  

  useEffect(() => {
    const token = localStorage.getItem('taskManagerToken');
    if (token) {
      const savedUser = getSavedUser();
      setUser(savedUser || {});
      fetchTasks(savedUser);
    }
  }, []);

  const fetchTasks = async (currentUser = user) => {
    setLoading(true);
    setError('');
    setInfo('');

    try {
      const data = await getTasks();
      setTasks(data);
      setUser(currentUser || getSavedUser() || {});
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleAuthSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError('');
    setInfo('');

    try {
      if (authMode === 'register') {
        const result = await register({ name: form.name, email: form.email, password: form.password });
        localStorage.setItem('taskManagerToken', result.token);
        localStorage.setItem('taskManagerUser', JSON.stringify(result.user));
        setUser(result.user);
        setForm(initialAuthForm);
        await fetchTasks(result.user);
        setShowDashboard(true);
      } else if (authMode === 'login') {
        const result = await login({ email: form.email, password: form.password });
        localStorage.setItem('taskManagerToken', result.token);
        localStorage.setItem('taskManagerUser', JSON.stringify(result.user));
        setUser(result.user);
        setForm(initialAuthForm);
        await fetchTasks(result.user);
        setShowDashboard(true);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (event) => {
    event.preventDefault();
    if (!newTask.trim()) {
      setError('Task title cannot be empty.');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await createTask({
        title: newTask.trim(),
        stage: selectedStage,
        priority: newPriority,
        dueDate: newDueDate || undefined
      });
      setNewTask('');
      setSelectedStage('Todo');
      setNewPriority('Medium');
      setNewDueDate('');
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTaskDirect = async ({ title, stage, priority, dueDate }) => {
    setLoading(true);
    setError('');

    try {
      await createTask({ title, stage, priority, dueDate });
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskUpdate = async (taskId, updates) => {
    setLoading(true);
    setError('');

    try {
      await updateTask(taskId, updates);
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleTaskDelete = async (taskId) => {
    setLoading(true);
    setError('');

    try {
      await deleteTask(taskId);
      await fetchTasks();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('taskManagerToken');
    localStorage.removeItem('taskManagerUser');
    setUser(null);
    setTasks([]);
    setShowDashboard(false);
  };

  const handleAuthFormChange = (field, value) => {
    setForm((currentForm) => ({ ...currentForm, [field]: value }));
  };

  const handleAuthModeToggle = () => {
    setAuthMode((currentMode) => (currentMode === 'register' ? 'login' : 'register'));
    setError('');
    setInfo('');
  };

  const handleAuthModeSelect = (mode) => {
    setAuthMode(mode);
    setError('');
    setInfo('');
  };

  const handleThemeChange = (nextTheme) => {
    setTheme(nextTheme);
  };

  const token = localStorage.getItem('taskManagerToken');

  const handleContinueToTasks = () => {
    setShowDashboard(true);
  };

  

  if (!showDashboard) {
    return (
      <WelcomeAuth
        authMode={authMode}
        theme={theme}
        form={form}
        user={token ? user : null}
        loading={loading}
        error={error}
        info={info}
        onChange={handleAuthFormChange}
        onSubmit={handleAuthSubmit}
        onToggleMode={handleAuthModeToggle}
        onSelectAuthMode={handleAuthModeSelect}
        onThemeChange={handleThemeChange}
        onContinue={handleContinueToTasks}
        onLogout={handleLogout}
      />
    );
  }

  const taskCount = tasks.length;
  const displayName = user?.name || 'there';

  return (
    <div className="page-shell">
      <header className="top-bar">
        <div>
          <p className="eyebrow">Welcome {displayName}</p>
          <h1>Here are your tasks</h1>
          <p>{taskCount} {taskCount === 1 ? 'task' : 'tasks'} across your workflow.</p>
        </div>
        <div className="top-actions">
          <ThemeToggle theme={theme} onThemeChange={handleThemeChange} />
          <button className="secondary-button" onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <TaskForm
        title={newTask}
        stage={selectedStage}
        priority={newPriority}
        dueDate={newDueDate}
        loading={loading}
        error={error}
        onTitleChange={setNewTask}
        onStageChange={setSelectedStage}
        onPriorityChange={setNewPriority}
        onDueDateChange={setNewDueDate}
        onSubmit={handleCreateTask}
      />

      <TaskBoard
        tasks={tasks}
        onUpdateTask={handleTaskUpdate}
        onDeleteTask={handleTaskDelete}
        onCreateTask={handleCreateTaskDirect}
      />
    </div>
  );
}

export default App;
