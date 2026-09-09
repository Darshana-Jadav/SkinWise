import express from "express";

import {
  getProducts,
  getProductById,
  searchProducts,
  getProductsByConcern,
  getProductsByIngredient,
  getProductsBySkinType,
} from "../controllers/productController.js";

const router = express.Router();

router.get("/", getProducts);
router.get("/search", searchProducts);
router.get("/concern/:name", getProductsByConcern);
router.get("/ingredient/:name", getProductsByIngredient);
router.get("/skintype/:name", getProductsBySkinType);
router.get("/:id", getProductById);

export default router;