import prisma from "../utils/prisma.js";

export const addFavorite = async (req, res) => {
  try {
    const { productId } = req.body;

    const exists = await prisma.favorite.findUnique({
      where: {
        userId_productId: {
          userId: req.user.id,
          productId,
        },
      },
    });

    if (exists) {
      return res.status(400).json({
        message: "Already in favorites",
      });
    }

    const favorite = await prisma.favorite.create({
      data: {
        userId: req.user.id,
        productId,
      },
    });

    res.status(201).json(favorite);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getFavorites = async (req, res) => {
  try {
    const favorites = await prisma.favorite.findMany({
      where: {
        userId: req.user.id,
      },
      include: {
        product: {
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
        },
      },
    });

    res.json(favorites);
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const removeFavorite = async (req, res) => {
  try {
    const favorite = await prisma.favorite.findUnique({
      where: {
        id: Number(req.params.id),
      },
    });

    if (!favorite)
      return res.status(404).json({
        message: "Favorite not found",
      });

    if (favorite.userId !== req.user.id)
      return res.status(401).json({
        message: "Unauthorized",
      });

    await prisma.favorite.delete({
      where: {
        id: favorite.id,
      },
    });

    res.json({
      message: "Favorite removed",
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};