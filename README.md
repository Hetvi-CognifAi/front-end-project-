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

- Node.js 18+ 
- npm

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
# Generate migration files
npm run db:generate

# Apply migrations
npm run db:migrate

# Seed with sample data
npm run db:seed
```

3. Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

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

- `npm run db:generate` - Generate migration files from schema changes
- `npm run db:migrate` - Apply migrations to database
- `npm run db:studio` - Open Drizzle Studio (visual database manager)
- `npm run db:seed` - Populate database with sample merchandise data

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
