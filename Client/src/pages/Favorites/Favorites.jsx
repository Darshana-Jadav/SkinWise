import { Link } from "react-router-dom";
import { useFavorites } from "../../context/FavoritesContext";
import ProductCard from "../../components/ProductCard/ProductCard";
import "./Favorites.css";
import BackButton from "../../components/BackButton/BackButton";
import ProductSkeleton from "../../components/ProductSkeleton/ProductSkeleton";


function Favorites() {
  const { favorites, loading } = useFavorites();

  if (loading) {
  return (
    <section className="favorites-page">
      <div className="container">

        <BackButton />

        <h1 className="page-title">My Wishlist</h1>

        <div className="products-grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>

      </div>
    </section>
  );
}

  return (
    <section className="favorites-page">
        
      <div className="container">

        <BackButton />

        <h1 className="page-title"> My Wishlist</h1>

        {favorites.length === 0 ? (
          <div className="empty-favorites">

            <div className="empty-icon">🤍</div>

            <h2>No Favorites Yet</h2>

            <p>
              Save your favorite skincare products to access them anytime.
            </p>

            <Link to="/products" className="browse-btn">
              Browse Products
            </Link>

          </div>
        ) : (
          <div className="products-grid">
            {favorites.map((favorite) => (
              <ProductCard
                key={favorite.id}
                {...favorite.product}
              />
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Favorites;