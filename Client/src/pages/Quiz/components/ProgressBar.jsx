import "./ProgressBar.css";

function ProgressBar({ current, total }) {
  const progress = (current / total) * 100;

  return (
    <div className="progress-wrapper">
      <div
        className="progress-fill"
        style={{ width: `${progress}%` }}
      ></div>

      <span className="progress-text">
        Question {current} of {total}
      </span>
    </div>
  );
}

export default ProgressBar;