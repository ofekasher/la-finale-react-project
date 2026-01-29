import { useEffect, useMemo, useState } from 'react';
import TaskForm from './components/TaskForm';
import FilterBar from './components/FilterBar';
import TaskList from './components/TaskList';
import FooterBar from './components/FooterBar';
import { loadTasks, saveTasks } from './utils/storage';

// Define the possible filter values. These values are used to filter the task list.
const FILTERS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
};

export default function App() {
  // State for the list of tasks and the currently selected filter.
  // Initialize tasks state directly from localStorage to avoid race conditions
  const [tasks, setTasks] = useState(() => loadTasks());
  const [filter, setFilter] = useState(FILTERS.ALL);

  // Persist tasks to localStorage whenever they change.
  useEffect(() => {
    saveTasks(tasks);
  }, [tasks]);



  /**
   * Add a new task to the list. Accepts an object with the fields:
   * text, dueTime, urgency.
   * If text is blank or whitespace-only, the task is not added.
   */
  function addTask({ text, dueTime, urgency }) {
    const trimmed = text ? text.trim() : '';
    if (!trimmed) return;
    const newTask = {
      id: crypto.randomUUID(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
      // default urgency is 'not-urgent' if none provided
      urgency: urgency || 'not-urgent',
      // store due time as HH:MM string or empty string
      dueTime: dueTime || '',
    };
    setTasks(prev => [newTask, ...prev]);
  }

  // Toggle the completed state of a task by ID.
  function toggleTask(id) {
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  // Remove a task entirely by ID.
  function deleteTask(id) {
    setTasks(prev => prev.filter(t => t.id !== id));
  }

  // Edit a task's text. If the trimmed text is blank, do nothing.
  function editTask(id, newText) {
    const trimmed = newText.trim();
    if (!trimmed) return;
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, text: trimmed } : t)));
  }

  // Remove all completed tasks at once.
  function clearCompleted() {
    setTasks(prev => prev.filter(t => !t.completed));
  }



  // Compute the list of tasks based on the current filter using memoization.
  const filteredTasks = useMemo(() => {
    if (filter === FILTERS.ACTIVE) return tasks.filter(t => !t.completed);
    if (filter === FILTERS.COMPLETED) return tasks.filter(t => t.completed);
    return tasks;
  }, [tasks, filter]);

  // Count the number of active (not completed) tasks using memoization.
  const activeCount = useMemo(() => tasks.filter(t => !t.completed).length, [tasks]);

  return (
    <div className="app">
      <h1>Task Manager</h1>
      {/* Greeting message */}
      <p className="greeting">שלום, מה המשימה שלך להיום?</p>
      {/* Form to add a new task */}
      <TaskForm onAdd={addTask} />

      {/* Filter buttons to choose which tasks to display */}
      <FilterBar filter={filter} onChange={setFilter} />

      {/* List of tasks filtered according to the selected filter */}
      <TaskList
        tasks={filteredTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onEdit={editTask}
      />

      {/* Footer showing count of active tasks and a button to clear completed tasks */}
      <FooterBar activeCount={activeCount} onClearCompleted={clearCompleted} />
    </div>
  );
}