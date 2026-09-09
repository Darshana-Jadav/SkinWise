import express from "express";

import protect from "../middleware/authMiddleware.js";

import {
  addFavorite,
  getFavorites,
  removeFavorite,
} from "../controllers/favoriteController.js";

const router = express.Router();

router.post("/", protect, addFavorite);

router.get("/", protect, getFavorites);

router.delete("/:id", protect, removeFavorite);

export default router;