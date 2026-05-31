import { useState } from 'react';
import { stageDetails, stages } from '../constants';
import TaskColumn from './TaskColumn';

function TaskBoard({ tasks, onUpdateTask, onDeleteTask, onCreateTask }) {
  const [search, setSearch] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('All');

  // Stats should be calculated on ALL tasks (unfiltered)
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.stage === 'Done').length;
  const completionPercentage = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const highPriorityTasks = tasks.filter((t) => t.priority === 'High' && t.stage !== 'Done').length;
  const inProgressTasks = tasks.filter((t) => t.stage === 'In Progress').length;

  // Filter tasks based on user search and priority selection
  const filteredTasks = tasks.filter((task) => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase());
    const matchesPriority = priorityFilter === 'All' || task.priority === priorityFilter;
    return matchesSearch && matchesPriority;
  });

  return (
    <div>
      {/* Premium Statistics Overview */}
      <div className="stats-container">
        <div className="stat-card-premium">
          <h3>Progress</h3>
          <div className="value-row">
            <span className="value">{completionPercentage}%</span>
            <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>completed</span>
          </div>
          <div className="progress-bar-container">
            <div className="progress-bar-fill" style={{ width: `${completionPercentage}%` }}></div>
          </div>
        </div>

        <div className="stat-card-premium">
          <h3>Overview</h3>
          <div className="value-row">
            <span className="value">{totalTasks}</span>
            <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Total Tasks</span>
          </div>
          <p style={{ margin: '8px 0 0 0', fontSize: '0.8rem', color: 'var(--muted)' }}>
            {completedTasks} shipped • {inProgressTasks} active
          </p>
        </div>

        <div className="stat-card-premium">
          <h3>High Priority</h3>
          <div className="value-row">
            <span className="value" style={{ color: highPriorityTasks > 0 ? '#e11d48' : 'inherit' }}>
              {highPriorityTasks}
            </span>
            <span style={{ color: 'var(--muted)', fontSize: '0.85rem' }}>Urgent Tasks</span>
          </div>
          <p style={{ margin: '8px 0 0 0', fontSize: '0.8rem', color: 'var(--muted)' }}>
            {highPriorityTasks > 0 ? 'Requires attention soon' : 'Workflow is clear'}
          </p>
        </div>
      </div>

      {/* Premium Search & Filter Bar */}
      <div className="filter-bar-premium">
        <div className="filter-search-input">
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="filter-pills">
          <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted)', marginRight: '4px' }}>Filter:</span>
          {['All', 'High', 'Medium', 'Low'].map((prio) => (
            <button
              key={prio}
              className={`filter-pill ${priorityFilter === prio ? 'active' : ''}`}
              onClick={() => setPriorityFilter(prio)}
            >
              {prio}
            </button>
          ))}
        </div>
      </div>

      {/* Board Columns Grid */}
      <section className="board-grid">
        {stages.map((stage) => (
          <TaskColumn
            key={stage}
            detail={stageDetails[stage]}
            tasks={filteredTasks.filter((task) => task.stage === stage)}
            onUpdateTask={onUpdateTask}
            onDeleteTask={onDeleteTask}
            onCreateTask={onCreateTask}
          />
        ))}
      </section>
    </div>
  );
}

export default TaskBoard;
