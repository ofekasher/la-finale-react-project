/**
 * Helper functions for persisting tasks to localStorage.
 */

const KEY = 'tasks_v1';

// Load tasks from localStorage. Returns an empty array if no tasks were saved.
export function loadTasks() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    // If JSON parsing fails, return an empty list.
    return [];
  }
}

// Save tasks to localStorage by serializing them as JSON.
export function saveTasks(tasks) {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}