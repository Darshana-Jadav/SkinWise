import WhyRecommended from "./WhyRecommended";
import "./RecommendationCard.css";

function RecommendationCard({ product }) {
  return (
    <div className="recommendation-card">
      <div className="product-image">
        {product.image ? (
          <img src={product.image} alt={product.name} />
        ) : (
          <div className="image-placeholder">
            No Image Available
          </div>
        )}
      </div>

      <div className="product-info">
        <span className="category-badge">
          {product.category}
        </span>

        <h2>{product.name}</h2>

        <p className="brand">{product.brand}</p>

        <div className="rating">
          ⭐ {product.rating}
          <span> ({product.ratingCount} Reviews)</span>
        </div>

        <div className="section">
          <h4>Suitable For</h4>

          <div className="tags">
            {product.skinTypes?.map(({ skinType }) => (
              <span
                key={skinType.id}
                className="tag"
              >
                {skinType.name}
              </span>
            ))}
          </div>
        </div>

        <div className="section">
          <h4>Key Ingredients</h4>

          <div className="tags">
            {product.ingredients
              ?.slice(0, 4)
              .map(({ ingredient }) => (
                <span
                  key={ingredient.id}
                  className="tag ingredient"
                >
                  {ingredient.name}
                </span>
              ))}
          </div>
        </div>

        <div className="section">
          <h4>Why Recommended</h4>

          <WhyRecommended
            reasons={product.whyRecommended || []}
          />
        </div>

        {product.officialWebsite && (
          <a
            href={product.officialWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="official-btn"
          >
            Visit Official Website →
          </a>
        )}
      </div>
    </div>
  );
}

export default RecommendationCard;