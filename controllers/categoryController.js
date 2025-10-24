const db = require("../db");
const { v4: uuidv4 } = require("uuid");

// Create a new category
const createCategory = (req, res) => {
  const { name } = req.body;
  const unique_id = uuidv4();
  const insertQuery = "INSERT INTO categories (name, unique_id) VALUES (?, ?)";
  const fetchQuery = "SELECT * FROM categories"; // Query to fetch all categories after insertion

  db.query(insertQuery, [name, unique_id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });

    // Fetch and return the updated list of categories
    db.query(fetchQuery, (fetchErr, fetchResult) => {
      if (fetchErr) return res.status(500).json({ error: "Error fetching categories" });
      res.status(201).json({
        message: "Category created successfully",
        data: fetchResult, // Return the updated list of categories
      });
    });
  });
};

// Get all categories
const getCategories = (req, res) => {
  const query = "SELECT * FROM categories";
  db.query(query, (err, categories) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json(categories);
  });
};

// Get a single category by ID
const getCategoryById = (req, res) => {
  const { id } = req.params;

  const query = "SELECT * FROM categories WHERE id = ?";
  db.query(query, [id], (err, category) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (!category.length) return res.status(404).json({ error: "Category not found" });
    res.json(category[0]);
  });
};

// Update a category
const updateCategory = (req, res) => {
  const { id } = req.params;
  const { name, unique_id } = req.body;

  const query = "UPDATE categories SET name = ?, unique_id = ? WHERE id = ?";
  db.query(query, [name, unique_id, id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    res.json({ message: "Category updated successfully" });
  });
};

// Delete a category
const deleteCategory = (req, res) => {
  const { id } = req.params;

  const query = "DELETE FROM categories WHERE id = ?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database error" });
    if (result.affectedRows === 0) return res.status(404).json({ error: "Category not found" });
    res.json({ message: "Category deleted successfully" });
  });
};

module.exports = { createCategory, getCategories, getCategoryById, updateCategory, deleteCategory };
