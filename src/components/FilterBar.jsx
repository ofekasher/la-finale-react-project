/**
 * FilterBar renders buttons to select which tasks to display.
 * The currently selected filter is visually highlighted.
 */
export default function FilterBar({ filter, onChange }) {
  const btnClass = name => `filter-btn ${filter === name ? 'active' : ''}`;
  return (
    <div className="filters">
      <button className={btnClass('all')} onClick={() => onChange('all')}>
        הכל
      </button>
      <button className={btnClass('active')} onClick={() => onChange('active')}>
        פעילות
      </button>
      <button className={btnClass('completed')} onClick={() => onChange('completed')}>
        הושלמו
      </button>
    </div>
  );
}