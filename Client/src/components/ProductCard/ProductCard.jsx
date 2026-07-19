import "./ProductCard.css";
import { Link } from "react-router-dom";

function ProductCard({
  id,
  brand,
  name,
  price,
  image,
}) {
  return (
    <div className="product-card">

      <div className="product-image">

        <img src={image} alt={name} />

      </div>

      <div className="product-info">

        <p className="product-brand">
          {brand}
        </p>

        <h3>
          {name}
        </h3>

        <div className="product-bottom">

          

          <span className="price">
            Starting from ₹{price}
          </span>

        </div>

        <Link to={`/product/${id}`} className="learn-btn">
           Learn More
        </Link>

      </div>

    </div>
  );
}

export default ProductCard;