import { useState } from 'react';

/**
 * TaskForm renders a controlled input and submit button for adding new tasks.
 * It calls the provided onAdd callback with the entered text and clears the input.
 */
export default function TaskForm({ onAdd }) {
  const [text, setText] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [urgency, setUrgency] = useState('not-urgent');
  const [error, setError] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!text.trim()) {
      setError(true);
      return;
    }
    // call onAdd with an object containing all task fields
    onAdd({
      text,
      dueTime,
      urgency,
    });
    // reset form fields
    setText('');
    setDueTime('');
    setUrgency('not-urgent');
    setError(false);
  }

  return (
    <form onSubmit={handleSubmit} className="task-form">
      <input
        value={text}
        onChange={e => {
          setText(e.target.value);
          if (error) setError(false);
        }}
        placeholder="הוסף משימה..."
        aria-label="Task text"
        className={error ? 'input-error' : ''}
      />
      <div className="form-row">
        <select
          value={urgency}
          onChange={e => setUrgency(e.target.value)}
          aria-label="Urgency"
        >
          <option value="not-urgent">לא דחוף</option>
          <option value="urgent">דחוף</option>
        </select>
        <input
          type="time"
          value={dueTime}
          onChange={e => setDueTime(e.target.value)}
          aria-label="Due time"
        />
      </div>
      <button type="submit">הוסף</button>
    </form>
  );
}