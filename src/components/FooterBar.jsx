/**
 * FooterBar displays the count of active tasks and a button to clear completed tasks.
 */
export default function FooterBar({ activeCount, onClearCompleted }) {
  return (
    <div className="footer">
      <span>נותרו {activeCount} משימות פעילות</span>
      {/* Clear button without the word "הושלמו" as requested */}
      <button onClick={onClearCompleted}>נקה</button>
    </div>
  );
}