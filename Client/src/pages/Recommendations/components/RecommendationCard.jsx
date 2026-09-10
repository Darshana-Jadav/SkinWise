import ProductImage from "../../../components/ProductImage/ProductImage";
import WhyRecommended from "./WhyRecommended";
import "./RecommendationCard.css";

function RecommendationCard({ product }) {
  const { matchReasons = [], matchedConcerns = [] } = product;

  return (
    <div className="recommendation-card">
      <div className="product-image">
        <ProductImage
          src={product.image}
          alt={product.name}
        />
      </div>

      <div className="product-info">
        <span className="category-badge">{product.category}</span>

        <h2>{product.name}</h2>

        <p className="brand">{product.brand}</p>

        {product.rating ? (
          <div className="rating">
            ⭐ {product.rating}
            {product.ratingCount ? (
              <span> ({product.ratingCount.toLocaleString()} Reviews)</span>
            ) : null}
          </div>
        ) : null}

        {/* Concerns this product answers for THIS user, not every tag it carries. */}
        {matchedConcerns.length > 0 && (
          <div className="section">
            <h4>Helps With</h4>

            <div className="tags">
              {matchedConcerns.map((concern) => (
                <span key={concern} className="tag concern">
                  {concern.replace(/-/g, " ")}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="section">
          <h4>Suitable For</h4>

          <div className="tags">
            {product.skinTypes?.map(({ skinType }) => (
              <span key={skinType.id} className="tag">
                {skinType.name.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        </div>

        <div className="section">
          <h4>Key Ingredients</h4>

          <div className="tags">
            {product.ingredients?.slice(0, 4).map(({ ingredient }) => (
              <span key={ingredient.id} className="tag ingredient">
                {ingredient.name.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        </div>

        {/* Generated from what actually matched, so it differs per product. */}
        <WhyRecommended reasons={matchReasons} />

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
