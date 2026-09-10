import "./EmptyState.css";

function EmptyState({ onRetake }) {
  return (
    <div className="empty-state">
      <h2>No recommendations yet</h2>

      <p>
        Take the skin quiz and we'll match products to your
        skin type and concerns.
      </p>

      {onRetake && (
        <button
          type="button"
          className="empty-state-btn"
          onClick={onRetake}
        >
          Take the Skin Quiz
        </button>
      )}
    </div>
  );
}

export default EmptyState;
