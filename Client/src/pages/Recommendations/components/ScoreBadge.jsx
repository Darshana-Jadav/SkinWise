import "./ScoreBadge.css";

function ScoreBadge({ score }) {
  const roundedScore = Math.round(score);

  let badgeClass;

  if (roundedScore >= 90) {
    badgeClass = "excellent";
  } else if (roundedScore >= 75) {
    badgeClass = "good";
  } else {
    badgeClass = "average";
  }

  return (
    <div className={`score-badge ${badgeClass}`}>
      ⭐ Match Score: {roundedScore}
    </div>
  );
}

export default ScoreBadge;