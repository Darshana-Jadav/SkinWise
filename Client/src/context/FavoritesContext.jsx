import { createContext, useContext, useEffect, useState } from "react";
import {
  getFavorites,
  addFavorite as addFavoriteService,
  removeFavorite as removeFavoriteService,
} from "../services/favoriteService";
import { useAuth } from "./AuthContext";

const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const { isAuthenticated } = useAuth();

  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!isAuthenticated) {
        setFavorites([]);
        setLoading(false);
        return;
      }

      try {
        const data = await getFavorites();
        console.log(data);
        setFavorites(data);
      } catch (error) {
        console.error("Failed to load favorites:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [isAuthenticated]);

  const addFavorite = async (productId) => {
    const favorite = await addFavoriteService(productId);

    const refreshed = await getFavorites();
    setFavorites(refreshed);

    return favorite;
  };

  const removeFavorite = async (favoriteId) => {
    await removeFavoriteService(favoriteId);

    setFavorites((prev) =>
      prev.filter((favorite) => favorite.id !== favoriteId)
    );
  };

  const isFavorite = (productId) => {
    return favorites.some(
      (favorite) => favorite.product.id === productId
    );
  };

  const getFavoriteId = (productId) => {
    const favorite = favorites.find(
      (favorite) => favorite.product.id === productId
    );

    return favorite?.id;
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        loading,
        addFavorite,
        removeFavorite,
        isFavorite,
        getFavoriteId,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  return useContext(FavoritesContext);
}