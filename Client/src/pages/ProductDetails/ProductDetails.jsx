import "./ProductDetails.css";
import { useParams } from "react-router-dom";
import products from "../../data/products";

function ProductDetails() {
  const { id } = useParams();

  const product = products.find((item) => item.id === Number(id));

  if (!product) {
    return (
      <div className="product-not-found">
        <h1>Product Not Found</h1>
        <p>The product you are looking for does not exist.</p>
      </div>
    );
  }

  return (
    <section className="product-details">
      <div className="container">

        <div className="product-top">

          <div className="product-image-section">
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-basic-info">

            <p className="brand">{product.brand}</p>

            <h1>{product.name}</h1>

            <p className="price">
              Starting from ₹{product.price}*
            </p>

            <small>
              *Prices may vary depending on offers and promotions.
            </small>

            <a
              href={product.officialLink}
              target="_blank"
              rel="noreferrer"
              className="official-btn"
            >
              Visit Official Website
            </a>

          </div>

        </div>

        <div className="info-card">

          <h2>Description</h2>

          <p>{product.description}</p>

        </div>

        <div className="info-card">

          <h2>Best For</h2>

          <ul>
            {product.skinType.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

        </div>

        <div className="info-card">

          <h2>Key Ingredients</h2>

          <ul>
            {product.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

        </div>

        <div className="info-card">

          <h2>Benefits</h2>

          <ul>
            {product.benefits.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

        </div>

        <div className="info-card">

          <h2>How To Use</h2>

          <p>{product.howToUse}</p>

        </div>

        <div className="info-card">

          <h2>Precautions</h2>

          <ul>
            {product.precautions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

        </div>

        <div className="info-card recommend-card">

          <h2>Why We Recommend It</h2>

          <p>{product.whyRecommended}</p>

        </div>

      </div>
    </section>
  );
}

export default ProductDetails;