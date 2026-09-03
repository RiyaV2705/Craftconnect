const express = require("express");
const Product = require("../models/Product");

const router = express.Router();

// ============================================================
// GET ALL PRODUCTS
// ============================================================

router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("GET PRODUCTS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching products.",
    });
  }
});

// ============================================================
// GET PRODUCTS BY CATEGORY
// ============================================================

router.get("/category/:category", async (req, res) => {
  try {
    const category = req.params.category;

    const products = await Product.find({
      category: {
        $regex: new RegExp(`^${category}$`, "i"),
      },
    }).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    console.error("GET CATEGORY PRODUCTS ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching category products.",
    });
  }
});

// ============================================================
// GET SINGLE PRODUCT
// ============================================================

router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    res.json({
      success: true,
      product,
    });
  } catch (error) {
    console.error("GET PRODUCT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while fetching product.",
    });
  }
});

// ============================================================
// CREATE PRODUCT
// ============================================================

router.post("/", async (req, res) => {
  try {
    const {
      name,
      category,
      artisanId,
      artisanName,
      shopName,
      artisanAvatar,
      artisanLocation,
      distance,
      price,
      originalPrice,
      discount,
      image,
      images,
      description,
      materials,
      verified,
      bestSelling,
      handmadeCertified,
      inStock,
      tags,
    } = req.body;

    if (
      !name ||
      !category ||
      !artisanId ||
      !artisanName ||
      price === undefined ||
      originalPrice === undefined ||
      !image
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required product fields.",
      });
    }

    const product = await Product.create({
      name,
      category,
      artisanId,
      artisanName,
      shopName: shopName || artisanName || "",
      artisanAvatar: artisanAvatar || "",
      artisanLocation: artisanLocation || "",
      distance: distance || "",
      price,
      originalPrice,
      discount: discount || 0,
      rating: 0,
      reviews: 0,
      image,
      images: images || [image],
      description: description || "",
      materials: materials || [],
      verified: verified || false,
      bestSelling: bestSelling || false,
      handmadeCertified: handmadeCertified || false,
      inStock: inStock !== undefined ? inStock : true,
      tags: tags || [],
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully.",
      product,
    });
  } catch (error) {
    console.error("CREATE PRODUCT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while creating product.",
    });
  }
});

// ============================================================
// UPDATE PRODUCT
// ============================================================

router.put("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    res.json({
      success: true,
      message: "Product updated successfully.",
      product,
    });
  } catch (error) {
    console.error("UPDATE PRODUCT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while updating product.",
    });
  }
});

// ============================================================
// DELETE PRODUCT
// ============================================================

router.delete("/:id", async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found.",
      });
    }

    res.json({
      success: true,
      message: "Product deleted successfully.",
    });
  } catch (error) {
    console.error("DELETE PRODUCT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server error while deleting product.",
    });
  }
});

module.exports = router;