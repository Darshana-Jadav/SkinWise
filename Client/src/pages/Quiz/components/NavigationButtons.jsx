import "./NavigationButtons.css";

function NavigationButtons({
  isFirst,
  isLast,
  onPrevious,
  onNext,
  loading = false,
}) {
  return (
    <div className="navigation-buttons">
      <button
        className="nav-btn secondary"
        onClick={onPrevious}
        disabled={isFirst || loading}
      >
        Previous
      </button>

      <button
        className="nav-btn primary"
        onClick={onNext}
        disabled={loading}
      >
        {isLast ? (loading ? "Finding products..." : "Finish Quiz") : "Next"}
      </button>
    </div>
  );
}

export default NavigationButtons;