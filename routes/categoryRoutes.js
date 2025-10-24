const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");
const authenticateToken = require("../middileware/authMiddleware"); // <-- import middleware
router.use(authenticateToken);
// POST: Create Category
router.post("/create", categoryController.createCategory);

// GET: Get All Categories
router.get("/", categoryController.getCategories);

// GET: Get Category by ID
router.get("/:id", categoryController.getCategoryById);

// PUT: Update Category
router.put("/:id", categoryController.updateCategory);

// DELETE: Delete Category
router.delete("/:id", categoryController.deleteCategory);

module.exports = router;
