import { useLocation } from "react-router-dom";

import RecommendationCard from "./components/RecommendationCard";
import EmptyState from "./components/EmptyState";

import "./Recommendations.css";

function Recommendations() {
  const location = useLocation();

  const recommendations =
    location.state?.recommendations || [];

  if (recommendations.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="recommendations-page">
      <div className="recommendations-container">
        <h1>Your Personalized Recommendations</h1>

        <p>
          Based on your skin profile and quiz answers.
        </p>

        <div className="products-grid">
           {recommendations.map((product) => (
             <RecommendationCard
               key={product.id}
               product={product}
             />
       ))}
       </div>
      </div>
    </div>
  );
}

export default Recommendations;