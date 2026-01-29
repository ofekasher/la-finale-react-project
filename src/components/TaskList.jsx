import TaskItem from './TaskItem';

/**
 * TaskList renders a list of TaskItem components based on the provided tasks array.
 * If there are no tasks, it displays a placeholder message.
 */
export default function TaskList({ tasks, onToggle, onDelete, onEdit }) {
  if (!tasks.length) return <p className="empty">אין משימות להצגה</p>;
  return (
    <ul className="task-list">
      {tasks.map(task => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  );
}