import "./TopPicks.css";
import { useState } from "react";

import products from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";

function TopPicks() {

    const [selectedConcern, setSelectedConcern] = useState("All");

    const filteredProducts =
        selectedConcern === "All"
            ? products
            : products.filter(
                  (product) => product.concern === selectedConcern
              );

    const filters = [
        "All",
        "Acne",
        "Dry Skin",
        "Oily Skin",
        "Pigmentation",
        "Sensitive Skin",
    ];

    return (
        <section className="top-picks">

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
                            className={
                                selectedConcern === filter
                                    ? "active"
                                    : ""
                            }
                        >
                            {filter}
                        </button>

                    ))}

                </div>

                <div className="products-grid">

                    {filteredProducts.map((product) => (

                        <ProductCard
                            key={product.id}
                            id={product.id}
                            brand={product.brand}
                            name={product.name}
                            price={product.price}
    
                            image={product.image}
                        />

                    ))}

                </div>

            </div>

        </section>
    );
}

export default TopPicks;