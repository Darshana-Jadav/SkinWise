import "./EmptyState.css";

function EmptyState() {
  return (
    <div className="empty-state">
      <h2>No recommendations found</h2>

      <p>
        Try changing your skin concerns or skin type
        and take the quiz again.
      </p>
    </div>
  );
}

export default EmptyState;