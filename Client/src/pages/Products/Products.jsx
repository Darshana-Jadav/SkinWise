import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import ProductCard from "../../components/ProductCard/ProductCard";
import { getProducts } from "../../services/productService";

import "./Products.css";
import BackButton from "../../components/BackButton/BackButton";
import ProductSkeleton from "../../components/ProductSkeleton/ProductSkeleton";

const categories = [
  "All",
  "Cleanser",
  "Serum",
  "Moisturizer",
  "Sunscreen",
  "Eye Cream",
  "Spot Treatment",
];

function Products() {
  const [searchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedBrand, setSelectedBrand] = useState("All");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        console.error("Failed to fetch products:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const brands = useMemo(() => {
    return [
      "All",
      ...new Set(products.map((product) => product.brand)),
    ].sort();
  }, [products]);

  const search = (searchParams.get("search") || "")
    .toLowerCase()
    .trim();

  const filteredProducts = useMemo(() => {
    let filtered = [...products];

    if (search) {
      filtered = filtered.filter((product) => {
        const searchable = [
          product.name,
          product.brand,
          product.category,
          ...(product.ingredients?.map((i) => i.name) || []),
          ...(product.concerns?.map((c) => c.name) || []),
          ...(product.skinTypes?.map((s) => s.name) || []),
        ]
          .join(" ")
          .toLowerCase();

        return searchable.includes(search);
      });
    }

    if (selectedCategory !== "All") {
      filtered = filtered.filter(
        (product) => product.category === selectedCategory
      );
    }

    if (selectedBrand !== "All") {
      filtered = filtered.filter(
        (product) => product.brand === selectedBrand
      );
    }

    return filtered;
  }, [products, search, selectedCategory, selectedBrand]);

  if (loading) {
  return (
    <section className="products-page">
      <div className="container">

        <BackButton />

        <h1 className="page-title">Products</h1>

        <div className="products-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>

      </div>
    </section>
  );
}

  return (
    <section className="products-page">
      <div className="container">
        <BackButton />

        <h1 className="page-title">Products</h1>

        <div className="products-toolbar">

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>

          <select
            value={selectedBrand}
            onChange={(e) => setSelectedBrand(e.target.value)}
          >
            {brands.map((brand) => (
              <option key={brand} value={brand}>
                {brand}
              </option>
            ))}
          </select>

          <button
            className="clear-filter-btn"
            onClick={() => {
              setSelectedCategory("All");
              setSelectedBrand("All");
            }}
          >
            Clear Filters
          </button>

        </div>

        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
              />
            ))}
          </div>
        ) : (
          <div className="empty-products">

            <div className="empty-icon">🔍</div>

            <h2>No Products Found</h2>

            <p>
              We couldn't find any products matching your current filters.
            </p>

            <button
              className="clear-filter-btn"
              onClick={() => {
                setSelectedCategory("All");
                setSelectedBrand("All");
              }}
            >
              Reset Filters
            </button>

          </div>
        )}

      </div>
    </section>
  );
}

export default Products;