const { Parser } = require("json2csv"); // For CSV generation
const XLSX = require("xlsx"); // For XLSX generation
const db = require("../db"); // Assuming you have a db connection set up

// Function to generate CSV report
const generateCSVReport = (req, res) => {
 const query =
   "SELECT p.name AS name,c.name AS category_type,p.price AS price,p.image_url AS image,p.created_at FROM products p JOIN categories c ON p.category_id = c.id;";

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    try {
      const json2csvParser = new Parser();
      const csv = json2csvParser.parse(results);

      // Set the appropriate headers for CSV download
      res.header("Content-Type", "text/csv");
      res.attachment("products_report.csv");
      res.send(csv);
    } catch (error) {
      return res.status(500).json({ error: "Error generating CSV report" });
    }
  });
};

// Function to generate XLSX report
const generateXLSXReport = (req, res) => {
  const query =
    "SELECT p.name AS name,c.name AS category_type,p.price AS price,p.image_url AS image,p.created_at FROM products p JOIN categories c ON p.category_id = c.id;";

  db.query(query, (err, results) => {
    if (err) return res.status(500).json({ error: "Database error" });

    try {
      // Create a new workbook and add a worksheet
      const ws = XLSX.utils.json_to_sheet(results);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Products");

      // Write the workbook to a buffer and send the XLSX file
      const fileBuffer = XLSX.write(wb, { bookType: "xlsx", type: "buffer" });
      res.header("Content-Type", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet");
      res.attachment("products_report.xlsx");
      res.send(fileBuffer);
    } catch (error) {
      return res.status(500).json({ error: "Error generating XLSX report" });
    }
  });
};

module.exports = {
  generateCSVReport,
  generateXLSXReport,
};
