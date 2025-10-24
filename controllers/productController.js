const db = require("../db");
const upload = require("../utils/fileUpload"); // Import the file upload utility
const { v4: uuidv4 } = require("uuid");

// Create a new product with image upload

const createProduct = (req, res) => {
  const { name, price, category_id } = req.body;
  const unique_id = uuidv4(); // Generate unique ID
  console.log("Uploaded File:", req.file);
  // Handle image URL
  const image = req.file ? `/uploads/${req.file.filename}` : null;
  console.log(image);
  // Insert query with all required fields
  const query = "INSERT INTO products (name, price, image_url, category_id, unique_id) VALUES (?, ?, ?, ?, ?)";

  // Pass all parameters into the query
  db.query(query, [name, price, image, category_id, unique_id], (err, result) => {
    if (err) {
      console.error("Database error:", err); // Log the error for debugging
      return res.status(500).json({ error: "Database error" });
    }
    res.status(201).json({ message: "Product created successfully" });
  });
};

// Get all products (with pagination, sorting, and filtering)
const getProducts = (req, res) => {
  const { page = 1, pageSize = 5, sort = "price", order = "asc", category } = req.query;
  const offset = (page - 1) * pageSize;
  console.log(req.body);
  // Initial query to join the products and categories tables
  let query = `
    SELECT p.*, c.id AS category_id, c.name AS category_name, c.unique_id AS category_unique_id
    FROM products p
    JOIN categories c ON p.category_id = c.id
    WHERE 1
  `;

  // Adding category filter if provided
  if (category) {
    query += ` AND p.category_id = ${category}`;
  }

  // Sorting and pagination
  query += ` ORDER BY p.${sort} ${order} LIMIT ${pageSize} OFFSET ${offset}`;

  // Execute the query
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(results);
  });
};
// Get the total number of products (for pagination)
const getTotalProducts = (req, res) => {
  const { category } = req.query;
  let query = "SELECT COUNT(*) AS total FROM products";
  // Adding category filter if provided
  if (category) {
    query += ` WHERE category_id = ${category}`;
  }

  // Execute the query
  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ total: results[0].total });
  });
};

// Get a single product by ID
const getProductById = (req, res) => {
  const { id } = req.params;

  const query = "SELECT * FROM products WHERE id = ?";
  db.query(query, [id], (err, product) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!product.length) return res.status(404).json({ error: "Product not found" });
    res.json(product[0]);
  });
};

// Update a product
const updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, price, category_id } = req.body;
  const image = req.file ? `/uploads/${req.file.filename}` : null;

  const query = "UPDATE products SET name = ?, price = ?, image_url = ?, category_id = ? WHERE id = ?";
  db.query(query, [name, price, image, category_id, id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Product updated successfully" });
  });
};

// Delete a product
const deleteProduct = (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM products WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (result.affectedRows === 0) return res.status(404).json({ error: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  });
};

// Handle file upload (to be used in routes)
const uploadProductImage = upload.single("image");

module.exports = {
  getTotalProducts,
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  uploadProductImage,
};
