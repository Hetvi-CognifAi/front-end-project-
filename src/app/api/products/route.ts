import { NextRequest, NextResponse } from 'next/server';
import { getAllProducts, createProduct } from '@/db/queries';

export async function GET() {
  try {
    const products = await getAllProducts();
    
    return NextResponse.json({
      success: true,
      data: products,
      count: products.length
    });
  } catch (error) {
    console.error('Error fetching products:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch products'
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    // Parse request body
    const body = await request.json();
    
    // Validate required fields
    const requiredFields = ['name', 'description', 'sourceCountry', 'category', 'stockAmount', 'sellingPrice'];
    const missingFields = requiredFields.filter(field => !(field in body) || body[field] === null || body[field] === undefined);
    
    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: `Missing required fields: ${missingFields.join(', ')}`
        },
        { status: 400 }
      );
    }

    // Validate field types and values
    const { name, description, sourceCountry, category, stockAmount, sellingPrice } = body;

    // Validate text fields
    if (typeof name !== 'string' || name.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'name must be a non-empty string'
        },
        { status: 400 }
      );
    }

    if (typeof description !== 'string' || description.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'description must be a non-empty string'
        },
        { status: 400 }
      );
    }

    if (typeof sourceCountry !== 'string' || sourceCountry.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'sourceCountry must be a non-empty string'
        },
        { status: 400 }
      );
    }

    if (typeof category !== 'string' || category.trim().length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'category must be a non-empty string'
        },
        { status: 400 }
      );
    }

    // Validate numeric fields
    if (typeof stockAmount !== 'number' || !Number.isInteger(stockAmount) || stockAmount < 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'stockAmount must be a non-negative integer'
        },
        { status: 400 }
      );
    }

    if (typeof sellingPrice !== 'number' || sellingPrice < 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'sellingPrice must be a non-negative number'
        },
        { status: 400 }
      );
    }

    // Create the product
    const productData = {
      name: name.trim(),
      description: description.trim(),
      sourceCountry: sourceCountry.trim(),
      category: category.trim(),
      stockAmount,
      sellingPrice
    };

    const newProduct = await createProduct(productData);
    
    if (!newProduct) {
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to create product'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: newProduct,
      message: 'Product created successfully'
    }, { status: 201 });

  } catch (error) {
    console.error('Error creating product:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error'
      },
      { status: 500 }
    );
  }
}
