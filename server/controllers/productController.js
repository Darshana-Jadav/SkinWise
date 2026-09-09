import prisma from "../utils/prisma.js";

export const getProducts = async (req, res) => {
  try {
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
      orderBy: {
        id: "asc",
      },
    });

    res.status(200).json(products);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getProductById = async (req, res) => {
  try {
    const product = await prisma.product.findUnique({
      where: {
        id: Number(req.params.id),
      },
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

    if (!product)
      return res.status(404).json({
        message: "Product not found",
      });

    res.json(product);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const searchProducts = async (req, res) => {
  try {
    const q = req.query.q || "";

    const products = await prisma.product.findMany({
      where: {
        OR: [
          {
            name: {
              contains: q,
            },
          },
          {
            brand: {
              contains: q,
            },
          },
        ],
      },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getProductsByConcern = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        concerns: {
          some: {
            concern: {
              name: req.params.name,
            },
          },
        },
      },
      include: {
        concerns: true,
      },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getProductsByIngredient = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        ingredients: {
          some: {
            ingredient: {
              name: req.params.name,
            },
          },
        },
      },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};

export const getProductsBySkinType = async (req, res) => {
  try {
    const products = await prisma.product.findMany({
      where: {
        skinTypes: {
          some: {
            skinType: {
              name: req.params.name,
            },
          },
        },
      },
    });

    res.json(products);
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
    });
  }
};