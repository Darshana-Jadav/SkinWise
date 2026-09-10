import { useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";

import CategoryFilter from "./components/CategoryFilter/CategoryFilter";
import RecommendationCard from "./components/RecommendationCard";
import EmptyState from "./components/EmptyState";

import { loadQuizResult } from "../../utils/quizStorage";

import "./Recommendations.css";
import BackButton from "../../components/BackButton/BackButton";

const humanize = (slug) => String(slug || "").replace(/-/g, " ");

function Recommendations() {
  const location = useLocation();
  const navigate = useNavigate();

  /*
    Navigation state is the normal path. A refresh wipes it, so fall
    back to the copy the quiz saved for this tab.
  */
  const result = useMemo(
    () => (location.state?.recommendations ? location.state : loadQuizResult()),
    [location.state]
  );

  const recommendations = result?.recommendations || [];
  const profile = result?.profile;

  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = useMemo(
    () => [...new Set(recommendations.map((product) => product.category))],
    [recommendations]
  );

  const filteredProducts =
    selectedCategory === "All"
      ? recommendations
      : recommendations.filter((product) => product.category === selectedCategory);

  if (recommendations.length === 0) {
    return <EmptyState onRetake={() => navigate("/quiz")} />;
  }

  return (
    <div className="recommendations-page">
      <div className="recommendations-container">
        <BackButton />

        <h1>Your Personalized Recommendations</h1>

        {profile ? (
          <p>
            Matched to{" "}
            <strong>{humanize(profile.skinType) || "your skin"}</strong>
            {profile.concerns?.length > 0 && (
              <>
                {" "}
                and your{" "}
                <strong>
                  {profile.concerns.map(humanize).join(", ")}
                </strong>{" "}
                concern{profile.concerns.length > 1 ? "s" : ""}
              </>
            )}
            .
          </p>
        ) : (
          <p>Based on your skin profile and quiz answers.</p>
        )}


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
