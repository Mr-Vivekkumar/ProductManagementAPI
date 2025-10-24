# Augmont Product Management API

This is a RESTful API for product management built with Node.js, Express, and MySQL.

## Prerequisites

- Node.js (v14 or higher)
- MySQL Server
- npm or yarn

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```
DB_HOST=your_database_host
DB_USER=your_database_user
DB_PASSWORD=your_database_password
DB_NAME=your_database_name
JWT_SECRET=your_jwt_secret
PORT=4000
```

## Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

## Database Setup

The application uses MySQL for data storage. Make sure you have MySQL installed and running.

### Database Migration

The application will automatically create the necessary tables when you run the seed script:

```bash
npm run seed
```

This script will:
1. Create the required tables (users, categories, products)
2. Set up proper collations for case-insensitive searches
3. Create an initial admin user

### MySQL Collation Notes

For proper case-insensitive searches, the database uses:
- `utf8mb4_general_ci` collation for name fields to ensure case-insensitive LIKE queries work correctly
- This is automatically set up during the database migration

## Running the Application

To start the development server:

```bash
npm start
```

The server will run on the port specified in your `.env` file (default: 4000).

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - Register new user (admin only)

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:id` - Get category by ID
- `POST /api/categories` - Create new category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Products
- `GET /api/products` - Get all products (with pagination, sorting, and filtering)
  - Query parameters:
    - `offset`: Pagination offset
    - `limit`: Items per page
    - `sort`: Field to sort by (e.g., price)
    - `order`: Sort order (asc/desc)
    - `search`: Search term for product name
    - `category`: Filter by category
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `POST /api/products/bulk-upload` - Bulk upload products via CSV
- `GET /api/products/export.csv` - Export products as CSV
- `GET /api/products/export.xlsx` - Export products as Excel

### Reports
- `GET /api/reports` - Get reports

## File Uploads

Product images are stored in the `uploads` directory and served at `/uploads/:filename`.

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Basic rate limiting
- CORS protection

## License

ISC