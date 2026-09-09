import { useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

import CategoryFilter from "./components/CategoryFilter/CategoryFilter";
import RecommendationCard from "./components/RecommendationCard";
import EmptyState from "./components/EmptyState";

import "./Recommendations.css";
import BackButton from "../../components/BackButton/BackButton";



function Recommendations() {
  const location = useLocation();
  const navigate = useNavigate();

  const recommendations = location.state?.recommendations || [];
  

  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(() => {
    return [
      ...new Set(
        recommendations.map((product) => product.category)
      ),
    ];
  }, [recommendations]);

  const filteredProducts =
    selectedCategory === "All"
      ? recommendations
      : recommendations.filter(
          (product) =>
            product.category === selectedCategory
        );

  if (recommendations.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="recommendations-page">
      <div className="recommendations-container">
        <BackButton />

        <h1>Your Personalized Recommendations</h1>

        <p>
          Based on your skin profile and quiz answers.
        </p>

        <div className="quiz-again-container">
          <button
            className="quiz-again-btn"
            onClick={() => navigate("/quiz")}
          >
            Retake Skin Quiz
          </button>
        </div>

        

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
        />

        <div className="products-grid">

          {filteredProducts.map((product) => (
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