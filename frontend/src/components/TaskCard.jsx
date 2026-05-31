import { useState } from 'react';
import { stages } from '../constants';

function TaskCard({ task, onUpdate, onDelete }) {
  const [isDragging, setIsDragging] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);

  // Drag handlers
  const handleDragStart = (e) => {
    setIsDragging(true);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', task._id);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
  };

  // Inline edit handlers
  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleBlur = () => {
    saveTitle();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      saveTitle();
    } else if (e.key === 'Escape') {
      setEditedTitle(task.title);
      setIsEditing(false);
    }
  };

  const saveTitle = () => {
    setIsEditing(false);
    if (editedTitle.trim() && editedTitle.trim() !== task.title) {
      onUpdate(task._id, { title: editedTitle.trim() });
    } else {
      setEditedTitle(task.title);
    }
  };

  // Calculate due date status
  const getDueDateStatus = () => {
    if (!task.dueDate) return null;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate);
    due.setHours(0, 0, 0, 0);

    const isOverdue = due < today && task.stage !== 'Done';
    
    // Formatting date
    const formattedDate = new Date(task.dueDate).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
    });

    if (isOverdue) {
      return { text: `Overdue (${formattedDate})`, class: 'overdue' };
    }
    return { text: `Due ${formattedDate}`, class: '' };
  };

  const dueDateStatus = getDueDateStatus();

  // Quick completion toggle
  const handleCompletionToggle = () => {
    const isDone = task.stage === 'Done';
    onUpdate(task._id, { stage: isDone ? 'Todo' : 'Done' });
  };

  return (
    <div
      className={`task-item priority-${task.priority || 'Medium'} ${isDragging ? 'dragging' : ''}`}
      draggable="true"
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="task-card-header">
        <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-start', width: '100%' }}>
          {/* Quick checkbox */}
          <input
            type="checkbox"
            checked={task.stage === 'Done'}
            onChange={handleCompletionToggle}
            style={{
              width: '18px',
              height: '18px',
              cursor: 'pointer',
              accentColor: '#0f766e',
              marginTop: '3px',
              borderRadius: '4px'
            }}
          />

          <div className="task-card-title-container">
            {isEditing ? (
              <input
                className="inline-edit-input"
                value={editedTitle}
                onChange={(e) => setEditedTitle(e.target.value)}
                onBlur={handleBlur}
                onKeyDown={handleKeyDown}
                autoFocus
              />
            ) : (
              <strong
                className="task-card-title editable"
                onDoubleClick={handleDoubleClick}
                title="Double click to edit title"
                style={{
                  textDecoration: task.stage === 'Done' ? 'line-through' : 'none',
                  opacity: task.stage === 'Done' ? 0.6 : 1
                }}
              >
                {task.title}
              </strong>
            )}
          </div>
        </div>
      </div>

      {/* Badges container */}
      <div className="task-badges">
        {/* Priority Badge */}
        <span className={`badge badge-priority-${task.priority || 'Medium'}`}>
          {task.priority || 'Medium'}
        </span>

        {/* Due Date Badge */}
        {dueDateStatus && (
          <span className={`badge badge-date ${dueDateStatus.class}`}>
            📅 {dueDateStatus.text}
          </span>
        )}
      </div>

      <div className="task-card-footer">
        {/* Quick select dropdown */}
        <select
          value={task.stage}
          onChange={(event) => onUpdate(task._id, { stage: event.target.value })}
          style={{
            minHeight: '28px',
            padding: '2px 6px',
            fontSize: '0.75rem',
            width: 'auto',
            border: '1px solid var(--border)',
            borderRadius: '6px'
          }}
        >
          {stages.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>

        {/* Delete button with elegant icon feel */}
        <button
          className="danger-button"
          onClick={() => onDelete(task._id)}
          style={{
            minHeight: '28px',
            padding: '0 8px',
            fontSize: '0.75rem',
            borderRadius: '6px',
            display: 'inline-flex',
            alignItems: 'center',
            background: 'transparent',
            color: '#b42318',
            border: '1px solid transparent',
            boxShadow: 'none'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = 'rgba(180, 35, 24, 0.08)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = 'transparent';
          }}
        >
          🗑️ Delete
        </button>
      </div>
    </div>
  );
}

export default TaskCard;
