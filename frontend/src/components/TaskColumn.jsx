import { useState } from 'react';
import TaskCard from './TaskCard';

function TaskColumn({ detail, tasks, onUpdateTask, onDeleteTask, onCreateTask }) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newPriority, setNewPriority] = useState('Medium');
  const [newDueDate, setNewDueDate] = useState('');

  // Drag and Drop handlers
  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDragEnter = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    const taskId = e.dataTransfer.getData('text/plain');
    if (taskId) {
      onUpdateTask(taskId, { stage: detail.label });
    }
  };

  const handleInlineSubmit = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    if (onCreateTask) {
      await onCreateTask({
        title: newTitle.trim(),
        stage: detail.label,
        priority: newPriority,
        dueDate: newDueDate || undefined,
      });
      // Reset form
      setNewTitle('');
      setNewPriority('Medium');
      setNewDueDate('');
      setIsAdding(false);
    }
  };

  return (
    <div
      className={`column-card ${detail.tone} ${isDragOver ? 'drag-over' : ''}`}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="column-heading">
        <div>
          <h2>{detail.label}</h2>
          <p>{detail.hint}</p>
        </div>
        <span>{tasks.length}</span>
      </div>

      <div className="task-list">
        {/* Inline Add Form Trigger */}
        {!isAdding ? (
          <button className="column-inline-add" onClick={() => setIsAdding(true)}>
            <span>+</span> Add Task
          </button>
        ) : (
          <form className="inline-task-form" onSubmit={handleInlineSubmit}>
            <input
              type="text"
              placeholder="Task title..."
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              autoFocus
              required
            />
            <div className="inline-task-form-row">
              <select value={newPriority} onChange={(e) => setNewPriority(e.target.value)}>
                <option value="Low">Low</option>
                <option value="Medium">Medium Priority</option>
                <option value="High">High Priority</option>
              </select>
              <input
                type="date"
                value={newDueDate}
                onChange={(e) => setNewDueDate(e.target.value)}
              />
            </div>
            <div className="inline-task-form-actions">
              <button
                type="button"
                className="ghost-button"
                onClick={() => setIsAdding(false)}
                style={{ minHeight: '30px', padding: '0 10px' }}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="primary-button"
                style={{ minHeight: '30px', padding: '0 10px', background: '#0f766e' }}
              >
                Add
              </button>
            </div>
          </form>
        )}

        {tasks.map((task) => (
          <TaskCard
            key={task._id}
            task={task}
            onUpdate={onUpdateTask}
            onDelete={onDeleteTask}
          />
        ))}

        {tasks.length === 0 && !isAdding && <div className="empty-state">No tasks here yet</div>}
      </div>
    </div>
  );
}

export default TaskColumn;
