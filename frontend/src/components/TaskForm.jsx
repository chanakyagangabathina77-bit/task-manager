import { stages } from '../constants';
import ErrorMessage from './ErrorMessage';

function TaskForm({
  title,
  stage,
  priority,
  dueDate,
  loading,
  error,
  onTitleChange,
  onStageChange,
  onPriorityChange,
  onDueDateChange,
  onSubmit,
}) {
  return (
    <section className="task-form-card" style={{ gridTemplateColumns: '1fr' }}>
      <div style={{ marginBottom: '12px' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, margin: 0 }}>Create a new task</h2>
        <p style={{ margin: '4px 0 0 0', color: 'var(--muted)', fontSize: '0.9rem' }}>
          Organize your workflow by setting priorities and due dates.
        </p>
      </div>

      <form onSubmit={onSubmit} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px', alignItems: 'end' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted)' }}>Task Title</label>
          <input
            value={title}
            onChange={(event) => onTitleChange(event.target.value)}
            placeholder="What needs to be done?"
            style={{ minHeight: '42px' }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted)' }}>Stage</label>
          <select value={stage} onChange={(event) => onStageChange(event.target.value)} style={{ minHeight: '42px' }}>
            {stages.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted)' }}>Priority</label>
          <select value={priority} onChange={(event) => onPriorityChange(event.target.value)} style={{ minHeight: '42px' }}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <label style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--muted)' }}>Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(event) => onDueDateChange(event.target.value)}
            style={{ minHeight: '42px' }}
          />
        </div>

        <button className="primary-button" disabled={loading} style={{ minHeight: '42px', width: '100%', alignSelf: 'end' }}>
          {loading ? 'Creating...' : 'Create Task'}
        </button>
      </form>

      {error && <div style={{ marginTop: '12px' }}><ErrorMessage message={error} /></div>}
    </section>
  );
}

export default TaskForm;
