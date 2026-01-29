import { useState } from 'react';

/**
 * TaskItem displays an individual task with controls to toggle completed,
 * edit the task text, and delete the task.
 */
export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);

  // Begin editing by copying the current text into the draft state.
  function startEdit() {
    setDraft(task.text);
    setIsEditing(true);
  }

  // Save the edited text and exit edit mode.
  function save() {
    onEdit(task.id, draft);
    setIsEditing(false);
  }

  // Handle key presses while editing: Enter saves, Escape cancels.
  function handleKeyDown(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      save();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setIsEditing(false);
    }
  }

  return (
    <li className={`task-item ${task.completed ? 'done' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => onToggle(task.id)}
        aria-label="Toggle task"
      />
      <div className="task-content">
        {!isEditing ? (
          <span className="task-text" onDoubleClick={startEdit}>
            {task.text}
          </span>
        ) : (
          <input
            className="edit-input"
            value={draft}
            onChange={e => setDraft(e.target.value)}
            onBlur={save}
            onKeyDown={handleKeyDown}
            autoFocus
          />
        )}
        {/* Display due time if present */}
        {task.dueTime && !isEditing && (
          <span className="due-time">שעה: {task.dueTime}</span>
        )}
        {/* Display urgency badge */}
        {!isEditing && (
          <span className={`urgency-badge ${task.urgency}`}>
            {task.urgency === 'urgent' ? 'דחוף' : 'לא דחוף'}
          </span>
        )}
      </div>
      <div className="actions">
        {!isEditing && (
          <button onClick={startEdit} aria-label="Edit">
            ערוך
          </button>
        )}
        <button onClick={() => onDelete(task.id)} aria-label="Delete">
          מחק
        </button>
      </div>
    </li>
  );
}