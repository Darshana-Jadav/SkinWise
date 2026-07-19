import { useParams, Link } from "react-router-dom";
import concerns from "../../data/concerns";
import products from "../../data/products";
import "./ConcernDetails.css";

function ConcernDetails() {
  const { id } = useParams();

  const concern = concerns.find((item) => item.id === id);

  if (!concern) {
    return (
      <div className="concern-not-found">
        <h1>Concern Not Found</h1>
      </div>
    );
  }

  const recommendedProducts = products.filter((product) =>
    concern.ingredients.some((ingredient) =>
      product.ingredients.some((item) =>
        item.toLowerCase().includes(ingredient.toLowerCase())
      )
    )
  );

  return (
    <div className="concern-details">

      <div className="container">

        <div className="concern-hero">

          <div className="hero-image">
            <img src={concern.image} alt={concern.title} />
          </div>

          <div className="hero-content">

            <h1>{concern.title}</h1>

            <p>{concern.shortDescription}</p>

          </div>

        </div>

        <section className="info-card">

          <h2>Common Causes</h2>

          <ul>
            {concern.causes.map((cause, index) => (
              <li key={index}>{cause}</li>
            ))}
          </ul>

        </section>

        <section className="info-card">

          <h2>Symptoms</h2>

          <ul>
            {concern.symptoms.map((symptom, index) => (
              <li key={index}>{symptom}</li>
            ))}
          </ul>

        </section>

        <section className="info-card">

          <h2>Ingredients That Help</h2>

          <div className="ingredient-list">

            {concern.ingredients.map((ingredient, index) => (

              <span key={index}>
                {ingredient}
              </span>

            ))}

          </div>

        </section>

        <section className="info-card">

          <h2>Avoid</h2>

          <ul>
            {concern.avoid.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>

        </section>

        <section className="info-card dermatologist-card">

          <h2>When To Visit A Dermatologist</h2>

          <p>{concern.dermatologist}</p>

        </section>

        <section className="info-card">

          <h2>Recommended Products</h2>

          <div className="recommended-grid">

            {recommendedProducts.length > 0 ? (

              recommendedProducts.map((product) => (

                <div
                  className="recommended-card"
                  key={product.id}
                >

                  <img
                    src={product.image}
                    alt={product.name}
                  />

                  <h3>{product.name}</h3>

                  <p>{product.brand}</p>

                  <Link
                    to={`/product/${product.id}`}
                    className="view-product-btn"
                  >
                    View Product
                  </Link>

                </div>

              ))

            ) : (

              <p>No matching products found.</p>

            )}

          </div>

        </section>

      </div>

    </div>
  );
}

export default ConcernDetails;