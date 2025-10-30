# Test Project

A Next.js project with TypeScript, Tailwind CSS, and Drizzle ORM for managing merchandise products.

## Features

- **Next.js 15** with App Router and TypeScript
- **Tailwind CSS v4** for styling
- **Drizzle ORM** with SQLite database
- **RESTful API** for product management
- **ESLint** with Next.js recommended configuration

## Getting Started

### Prerequisites

- **Node.js 18+** (20.x or 22.x recommended)
- **pnpm** (install via `npm install -g pnpm` or see [pnpm.io](https://pnpm.io/installation))

> **Note**: Python and C++ build tools are **only needed in rare cases** (uncommon Node.js versions or architectures). For most users with Node.js 18/20/22 on Windows/macOS/Linux x64, prebuilt binaries are automatically used and no build tools are required.

### Installation

1. **Clone the repository** (if you haven't already):
```bash
git clone < your-repo-url >
cd test-project
```

2. **Install dependencies**:
```bash
pnpm install
```

> **Note**: The `postinstall` script will automatically rebuild the `better-sqlite3` native module for your system and Node.js version. This ensures compatibility across different platforms (Windows, macOS, Linux).

3. **Set up the database**:
```bash
# Generate migration files (if schema changed)
pnpm db:generate

# Apply migrations to create tables
pnpm db:migrate

# Seed with sample data
pnpm db:seed
```

4. **Start the development server**:
```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Troubleshooting

#### Native Module Build Errors

If you encounter errors related to `better-sqlite3` during installation, you may need to install build tools:

**Windows:**
```bash
# Option 1: Install via Node.js installer with "Tools for Native Modules"
# Option 2: Install manually
npm install --global windows-build-tools

# Then rebuild the module
pnpm rebuild better-sqlite3
```

**macOS:**
```bash
# Install Xcode Command Line Tools
xcode-select --install

# Then rebuild the module
pnpm rebuild better-sqlite3
```

**Linux:**
```bash
# Install build tools (Ubuntu/Debian)
sudo apt-get install build-essential python3

# Or on Fedora/RHEL
sudo dnf install gcc gcc-c++ make python3

# Then rebuild the module
pnpm rebuild better-sqlite3
```

#### Database Connection Issues

If you see "Cannot find module" or database connection errors:
- Ensure the `sqlite.db` file exists in the project root
- Run `pnpm db:migrate` to create the database
- Restart your development server

#### Permission Issues (Linux/macOS)

If you encounter permission errors:
```bash
# Fix ownership
sudo chown -R $USER:$USER node_modules

# Rebuild
pnpm rebuild better-sqlite3
```

## Database

The project uses SQLite with Drizzle ORM. The database includes a `products` table with the following schema:

- `id` - Auto-incrementing primary key
- `name` - Product name (string)
- `description` - Product description (string)
- `sourceCountry` - Country of origin (string)
- `category` - Product category (string)
- `stockAmount` - Available stock quantity (integer)
- `sellingPrice` - Price in dollars (decimal)

### Database Scripts

- `pnpm db:generate` - Generate migration files from schema changes
- `pnpm db:migrate` - Apply migrations to database
- `pnpm db:studio` - Open Drizzle Studio (visual database manager)
- `pnpm db:seed` - Populate database with sample merchandise data

## API Documentation

The project provides RESTful API endpoints for managing merchandise products.

### Base URL
```
http://localhost:3000/
```

### Endpoints

#### 1. Get All Products
```http
GET /api/products
```

**Description**: Retrieve all products from the database

**Response**:
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Vintage Band T-Shirt",
      "description": "Classic rock band vintage-style t-shirt with distressed print",
      "sourceCountry": "United States",
      "category": "Apparel",
      "stockAmount": 25,
      "sellingPrice": 29.99
    }
  ],
  "count": 7
}
```

#### 2. Create New Product
```http
POST /api/products
```

**Description**: Add a new product to the database

**Request Body** (all fields required):
```json
{
  "name": "Designer Notebook",
  "description": "Premium leather-bound notebook with custom logo",
  "sourceCountry": "Italy",
  "category": "Stationery",
  "stockAmount": 25,
  "sellingPrice": 39.99
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": 7,
    "name": "Designer Notebook",
    "description": "Premium leather-bound notebook with custom logo",
    "sourceCountry": "Italy",
    "category": "Stationery",
    "stockAmount": 25,
    "sellingPrice": 39.99
  },
  "message": "Product created successfully"
}
```

#### 3. Update Product
```http
PATCH /api/products/{id}
PUT /api/products/{id}
```

**Description**: Update any field(s) of an existing product

**Request Body** (include only fields to update):
```json
{
  "sellingPrice": 34.99,
  "stockAmount": 15
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": 1,
    "name": "Vintage Band T-Shirt",
    "description": "Classic rock band vintage-style t-shirt with distressed print",
    "sourceCountry": "United States",
    "category": "Apparel",
    "stockAmount": 15,
    "sellingPrice": 34.99
  },
  "message": "Product updated successfully"
}
```

### Field Validation

#### Text Fields (name, description, sourceCountry, category)
- Must be non-empty strings
- Automatically trimmed of leading/trailing spaces

#### Numeric Fields
- **stockAmount**: Non-negative integer (0, 1, 2, etc.)
- **sellingPrice**: Non-negative number (can have decimals)

### Example Usage

#### Using curl

**Fetch all products:**
```bash
curl http://localhost:3000/api/products
```

**Create a new product:**
```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Coffee Mug",
    "description": "Premium ceramic mug with logo",
    "sourceCountry": "Germany",
    "category": "Drinkware",
    "stockAmount": 50,
    "sellingPrice": 14.99
  }'
```

**Update a product:**
```bash
curl -X PATCH http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"sellingPrice": 24.99, "stockAmount": 30}'
```


### Error Responses

#### 400 Bad Request
```json
{
  "success": false,
  "error": "Missing required fields: sourceCountry, category"
}
```

#### 404 Not Found
```json
{
  "success": false,
  "error": "Product not found"
}
```

#### 500 Internal Server Error
```json
{
  "success": false,
  "error": "Internal server error"
}
```

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
