import "./NavigationButtons.css";

function NavigationButtons({
  isFirst,
  isLast,
  onPrevious,
  onNext,
}) {
  return (
    <div className="navigation-buttons">
      <button
        className="nav-btn secondary"
        onClick={onPrevious}
        disabled={isFirst}
      >
        Previous
      </button>

      <button
        className="nav-btn primary"
        onClick={onNext}
      >
        {isLast ? "Finish Quiz" : "Next"}
      </button>
    </div>
  );
}

export default NavigationButtons;