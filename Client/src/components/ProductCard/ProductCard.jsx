import "./ProductCard.css";
import { FaHeart, FaRegHeart } from "react-icons/fa";
import { useFavorites } from "../../context/FavoritesContext";
import { useAuth } from "../../context/AuthContext";

function ProductCard({
  id,
  brand,
  name,
  image,
  rating,
  category,
  officialWebsite,
}) {

  const {
    addFavorite,
    removeFavorite,
    isFavorite,
    getFavoriteId,
  } = useFavorites();

  const { isAuthenticated } = useAuth();

  const favorite = isFavorite(id);

  const handleFavorite = async (e) => {
  e.preventDefault();
  e.stopPropagation();

  if (!isAuthenticated) {
    
    return;
  }

  try {
    if (favorite) {
      await removeFavorite(getFavoriteId(id));
    } else {
      await addFavorite(id);
    }
  } catch (error) {
    console.error(error);
  }
};

  return (
    <div className="product-card">
      <div className="product-image">
        <div className="favorite-btn" onClick={handleFavorite}>
          {favorite ? <FaHeart /> : <FaRegHeart />}
        </div>

        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="product-info">
        <p className="product-brand">{brand}</p>

        <h3>{name}</h3>

        <div className="product-rating">
          ⭐ {rating}
        </div>

        <p className="product-category">{category}</p>

        <a
          href={officialWebsite}
          target="_blank"
          rel="noopener noreferrer"
          className="learn-btn"
        >
          Visit Official Website
        </a>
      </div>
    </div>
  );
}

export default ProductCard;