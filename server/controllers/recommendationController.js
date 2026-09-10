import prisma from "../utils/prisma.js";
import { scoreProducts } from "../services/recommendationEngine.js";
import { calculateRoutine } from "../services/recommendationService.js";

/* Every relation the scoring engine needs, fetched once. */
const PRODUCT_INCLUDE = {
  concerns: { include: { concern: true } },
  ingredients: { include: { ingredient: true } },
  skinTypes: { include: { skinType: true } },
};

export const recommendProducts = async (req, res) => {
  try {
    const { skinType, concerns, sensitiveSkin } = req.body ?? {};

    /*
      A skin type alone is enough to build a routine, so only the
      shape of the input is validated here - not its richness.
    */
    if (skinType !== undefined && typeof skinType !== "string") {
      return res.status(400).json({
        success: false,
        message: "skinType must be a string",
      });
    }

    if (concerns !== undefined && !Array.isArray(concerns)) {
      return res.status(400).json({
        success: false,
        message: "concerns must be an array",
      });
    }

    if (!skinType && !(concerns && concerns.length)) {
      return res.status(400).json({
        success: false,
        message: "Please select your skin type or at least one concern",
      });
    }

    const products = await prisma.product.findMany({
      include: PRODUCT_INCLUDE,
    });

    const { recommendations, profile, usedFallback, unknownConcerns } = scoreProducts(
      products,
      {
        skinType,
        concerns,
        sensitiveSkin,
      }
    );

    return res.status(200).json({
      success: true,
      profile,
      usedFallback,
      unknownConcerns,
      count: recommendations.length,
      recommendations,
      routine: calculateRoutine(recommendations),
    });
  } catch (error) {
    console.error("Recommendation error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to generate recommendations right now.",
    });
  }
};
