import "./WhyRecommended.css";

function WhyRecommended({ reasons }) {
  if (!Array.isArray(reasons) || reasons.length === 0) {
    return null;
  }

  return (
    <div className="why-recommended">
      <h4>Why we recommend it</h4>

      <ul>
        {reasons.map((reason, index) => (
          <li key={index}>✔ {reason}</li>
        ))}
      </ul>
    </div>
  );
}

export default WhyRecommended;