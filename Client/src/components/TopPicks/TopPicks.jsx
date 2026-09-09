import "./TopPicks.css";
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import ProductCard from "../ProductCard/ProductCard";
import { getProducts } from "../../services/productService";

function TopPicks() {
  const [products, setProducts] = useState([]);
  const [selectedConcern, setSelectedConcern] = useState("All");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Failed to load products:", err);
      }
    };

    fetchProducts();
  }, []);

  const filters = [
    "All",
    "Acne",
    "Dry Skin",
    "Oily Skin",
    "Pigmentation",
    "Sensitive Skin",
  ];

  const concernMap = {
    Acne: "acne",
    "Dry Skin": "dry-skin",
    "Oily Skin": "oily-skin",
    Pigmentation: "hyperpigmentation",
    "Sensitive Skin": "sensitive-skin",
  };

  const filteredProducts = useMemo(() => {
    if (selectedConcern === "All") {
      return products.slice(0, 8);
    }

    return products
      .filter((product) =>
        product.concerns?.some(
          (concern) => concern.name === concernMap[selectedConcern]
        )
      )
      .slice(0, 8);
  }, [products, selectedConcern]);

  return (
    <section className="top-picks" id="top-picks">
      <div className="container">

        <div className="section-title">
          <p>RECOMMENDATIONS</p>
          <h2>Top Picks For You</h2>
        </div>

        <div className="filters">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setSelectedConcern(filter)}
              className={selectedConcern === filter ? "active" : ""}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
            />
          ))}
        </div>

        <div className="explore-more">
          <Link to="/products" className="explore-btn">
            Explore More →
          </Link>
        </div>

      </div>
    </section>
  );
}

export default TopPicks;