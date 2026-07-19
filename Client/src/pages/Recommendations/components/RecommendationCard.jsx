// import ScoreBadge from "./ScoreBadge";
import WhyRecommended from "./WhyRecommended";

import "./RecommendationCard.css";

import { useNavigate } from "react-router-dom";

function RecommendationCard({ product }) {
  const navigate = useNavigate();

//   const handleViewDetails = () => {
//     navigate(`/products/${product.id}`);
//   };

  return (
    <div className="recommendation-card">
      <div className="product-image">
        {product.image ? (
          <img
            src={product.image}
            alt={product.name}
          />
        ) : (
          <div className="image-placeholder">
            No Image
          </div>
        )}
      </div>

      <div className="product-info">
        <h2>{product.name}</h2>

        <p className="brand">
          <strong>Brand:</strong> {product.brand}
        </p>

        <p className="category">
          <strong>Category:</strong> {product.category}
        </p>

        <div className="rating">
          ⭐ {product.rating} ({product.ratingCount} Reviews)
        </div>

        <p className="description">
          {product.description}
        </p>

        <WhyRecommended
          reasons={product.whyRecommended}
        />

        <button
           className="view-button"
           onClick={() => navigate(`/product/${product.id}`)}
        >
         View Details
        </button>
      </div>
    </div>
  );
}

export default RecommendationCard;