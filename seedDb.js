// seedDb.js
const connection = require('./db.js');
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');

// Function to run a query and handle errors
const runQuery = (query, params = []) => {
  return new Promise((resolve, reject) => {
    connection.query(query, params, (error, results) => {
      if (error) {
        console.error('Error executing query:', error);
        reject(error);
        return;
      }
      resolve(results);
    });
  });
};

// Create database tables
const createTables = async () => {
  try {
    console.log('Creating database tables...');
    
    // Create users table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS users (
        id int(11) NOT NULL AUTO_INCREMENT,
        email varchar(255) NOT NULL,
        password varchar(255) NOT NULL,
        created_at timestamp NOT NULL DEFAULT current_timestamp(),
        updated_at timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
        PRIMARY KEY (id),
        UNIQUE KEY email (email)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
    `);
    
    // Create categories table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS categories (
        id int(11) NOT NULL AUTO_INCREMENT,
        name varchar(255) NOT NULL,
        unique_id varchar(255) NOT NULL,
        created_at timestamp NOT NULL DEFAULT current_timestamp(),
        updated_at timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
        PRIMARY KEY (id),
        UNIQUE KEY name (name),
        UNIQUE KEY unique_id (unique_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
    `);
    
    // Create products table
    await runQuery(`
      CREATE TABLE IF NOT EXISTS products (
        id int(11) NOT NULL AUTO_INCREMENT,
        name varchar(255) NOT NULL,
        price decimal(10,2) NOT NULL,
        image_url varchar(255) DEFAULT NULL,
        category_id int(11) DEFAULT NULL,
        unique_id varchar(255) NOT NULL,
        created_at timestamp NOT NULL DEFAULT current_timestamp(),
        updated_at timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp(),
        PRIMARY KEY (id),
        UNIQUE KEY unique_id (unique_id),
        KEY idx_category_id (category_id),
        KEY idx_product_name (name),
        CONSTRAINT products_ibfk_1 FOREIGN KEY (category_id) REFERENCES categories (id) ON DELETE SET NULL
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;
    `);
    
    console.log('Database tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
};

// Clear existing data
const clearTables = async () => {
  try {
    console.log('Clearing existing data...');
    // Disable foreign key checks to avoid constraint issues during deletion
    await runQuery('SET FOREIGN_KEY_CHECKS = 0');
    
    // Delete data from tables in reverse order of dependencies
    await runQuery('DELETE FROM products');
    await runQuery('DELETE FROM categories');
    await runQuery('DELETE FROM users');
    
    // Reset auto-increment counters
    await runQuery('ALTER TABLE products AUTO_INCREMENT = 1');
    await runQuery('ALTER TABLE categories AUTO_INCREMENT = 1');
    await runQuery('ALTER TABLE users AUTO_INCREMENT = 1');
    
    // Re-enable foreign key checks
    await runQuery('SET FOREIGN_KEY_CHECKS = 1');
    
    console.log('Tables cleared successfully');
  } catch (error) {
    console.error('Error clearing tables:', error);
    throw error;
  }
};

// Seed users
const seedUsers = async () => {
  try {
    console.log('Seeding users...');
    
    // Hash passwords
    const salt = await bcrypt.genSalt(10);
    const hashedPassword1 = await bcrypt.hash('password123', salt);
    const hashedPassword2 = await bcrypt.hash('admin123', salt);
    
    // Insert users
    const users = [
      { email: 'user@example.com', password: hashedPassword1 },
      { email: 'admin@example.com', password: hashedPassword2 }
    ];
    
    for (const user of users) {
      await runQuery('INSERT INTO users (email, password) VALUES (?, ?)', 
        [user.email, user.password]);
    }
    
    console.log('Users seeded successfully');
  } catch (error) {
    console.error('Error seeding users:', error);
    throw error;
  }
};

// Seed categories
const seedCategories = async () => {
  try {
    console.log('Seeding categories...');
    
    const categories = [
      { name: 'Gold Coins', unique_id: uuidv4() },
      { name: 'Silver Coins', unique_id: uuidv4() },
      { name: 'Gold Bars', unique_id: uuidv4() },
      { name: 'Silver Bars', unique_id: uuidv4() },
      { name: 'Digital Gold', unique_id: uuidv4() }
    ];
    
    for (const category of categories) {
      await runQuery('INSERT INTO categories (name, unique_id) VALUES (?, ?)', 
        [category.name, category.unique_id]);
    }
    
    console.log('Categories seeded successfully');
    return await runQuery('SELECT id, name FROM categories');
  } catch (error) {
    console.error('Error seeding categories:', error);
    throw error;
  }
};

// Seed products
const seedProducts = async (categories) => {
  try {
    console.log('Seeding products...');
    
    // Create a mapping of category names to IDs
    const categoryMap = {};
    categories.forEach(category => {
      categoryMap[category.name] = category.id;
    });
    
    const products = [
      { 
        name: '1g Gold Coin', 
        price: 6500.00, 
        image_url: '/uploads/1745807212051.jpg', 
        category_id: categoryMap['Gold Coins'],
        unique_id: uuidv4()
      },
      { 
        name: '5g Gold Coin', 
        price: 32000.00, 
        image_url: '/uploads/1745807312026.jpg', 
        category_id: categoryMap['Gold Coins'],
        unique_id: uuidv4()
      },
      { 
        name: '10g Silver Coin', 
        price: 850.00, 
        image_url: '/uploads/1745807487027.jpg', 
        category_id: categoryMap['Silver Coins'],
        unique_id: uuidv4()
      },
      { 
        name: '50g Silver Coin', 
        price: 4200.00, 
        image_url: '/uploads/1745807526833.jpg', 
        category_id: categoryMap['Silver Coins'],
        unique_id: uuidv4()
      },
      { 
        name: '10g Gold Bar', 
        price: 65000.00, 
        image_url: '/uploads/1745807811825.jpg', 
        category_id: categoryMap['Gold Bars'],
        unique_id: uuidv4()
      },
      { 
        name: '100g Silver Bar', 
        price: 8500.00, 
        image_url: '/uploads/1745854238808.jpg', 
        category_id: categoryMap['Silver Bars'],
        unique_id: uuidv4()
      },
      { 
        name: 'Digital Gold 0.5g', 
        price: 3250.00, 
        image_url: '/uploads/1745854371344.jpg', 
        category_id: categoryMap['Digital Gold'],
        unique_id: uuidv4()
      },
      { 
        name: 'Digital Gold 1g', 
        price: 6500.00, 
        image_url: '/uploads/1745854415212.jpg', 
        category_id: categoryMap['Digital Gold'],
        unique_id: uuidv4()
      }
    ];
    
    for (const product of products) {
      await runQuery(
        'INSERT INTO products (name, price, image_url, category_id, unique_id) VALUES (?, ?, ?, ?, ?)', 
        [product.name, product.price, product.image_url, product.category_id, product.unique_id]
      );
    }
    
    console.log('Products seeded successfully');
  } catch (error) {
    console.error('Error seeding products:', error);
    throw error;
  }
};

// Main seeding function
const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');
    
    // Create tables first
    await createTables();
    
    // Clear existing data
    await clearTables();
    
    // Seed data
    await seedUsers();
    const categories = await seedCategories();
    await seedProducts(categories);
    
    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

// Run the seeding process
seedDatabase();