const express = require("express");
const router = express.Router();
const productController = require("../controllers/productController");
const authenticateToken = require("../middileware/authMiddleware"); // <-- import middleware
router.use(authenticateToken);

// POST: Create Product with Image Upload
router.post("/create", productController.uploadProductImage, productController.createProduct);

// GET: Get All Products with Pagination, Sorting, and Filtering
router.get("/", productController.getProducts);
router.get("/pcount",productController.getTotalProducts)

// GET: Get Product by ID
router.get("/:id", productController.getProductById);

// PUT: Update Product with Image Upload
router.put("/:id", productController.uploadProductImage, productController.updateProduct);

// DELETE: Delete Product
router.delete("/:id", productController.deleteProduct);

module.exports = router;
