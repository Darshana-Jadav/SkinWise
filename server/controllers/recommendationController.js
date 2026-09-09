import prisma from "../utils/prisma.js";

export const recommendProducts = async (req, res) => {
  try {
    const { skinType, concerns } = req.body;

    if (!skinType || !concerns || !concerns.length) {
      return res.status(400).json({
        message: "Skin type and concerns are required",
      });
    }

    const products = await prisma.product.findMany({
      include: {
        concerns: {
          include: {
            concern: true,
          },
        },
        ingredients: {
          include: {
            ingredient: true,
          },
        },
        skinTypes: {
          include: {
            skinType: true,
          },
        },
      },
    });

    const recommendations = products
      .map((product) => {
        let score = 0;

        const productConcerns = product.concerns.map(
          (c) => c.concern.name
        );

        const productSkinTypes = product.skinTypes.map(
          (s) => s.skinType.name
        );

        if (productSkinTypes.includes(skinType)) {
          score += 30;
        }

        concerns.forEach((c) => {
          if (productConcerns.includes(c)) {
            score += 35;
          }
        });

        if (product.rating) {
          score += product.rating * 5;
        }

        return {
          ...product,
          score,
        };
      })
      .filter((p) => p.score > 0)
      .sort((a, b) => b.score - a.score);

    const { calculateRoutine } = await import(
  "../services/recommendationService.js"
);

const routine = calculateRoutine(recommendations);

res.json({
  recommendations,
  routine,
});
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};