import { NextRequest, NextResponse } from 'next/server';
import { updateProduct, getProductById } from '@/db/queries';

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: idString } = await params;
    const id = parseInt(idString);
    
    // Validate ID
    if (isNaN(id) || id <= 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Invalid product ID'
        },
        { status: 400 }
      );
    }

    // Check if product exists
    const existingProduct = await getProductById(id);
    if (!existingProduct) {
      return NextResponse.json(
        {
          success: false,
          error: 'Product not found'
        },
        { status: 404 }
      );
    }

    // Parse request body
    const body = await request.json();
    
    // Validate that at least one field is provided for update
    if (!body || Object.keys(body).length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'No update fields provided'
        },
        { status: 400 }
      );
    }

    // Validate allowed fields (exclude id from updates)
    const allowedFields = ['name', 'description', 'sourceCountry', 'category', 'stockAmount', 'sellingPrice'];
    const updates: any = {};
    
    for (const [key, value] of Object.entries(body)) {
      if (allowedFields.includes(key)) {
        // Type validation for numeric fields
        if (key === 'stockAmount' && (typeof value !== 'number' || !Number.isInteger(value) || value < 0)) {
          return NextResponse.json(
            {
              success: false,
              error: 'stockAmount must be a non-negative integer'
            },
            { status: 400 }
          );
        }
        
        if (key === 'sellingPrice' && (typeof value !== 'number' || value < 0)) {
          return NextResponse.json(
            {
              success: false,
              error: 'sellingPrice must be a non-negative number'
            },
            { status: 400 }
          );
        }
        
        // Type validation for text fields
        if (['name', 'description', 'sourceCountry', 'category'].includes(key)) {
          if (typeof value !== 'string' || value.trim().length === 0) {
            return NextResponse.json(
              {
                success: false,
                error: `${key} must be a non-empty string`
              },
              { status: 400 }
            );
          }
          updates[key] = value.trim();
        } else {
          updates[key] = value;
        }
      }
    }

    // Check if any valid fields were provided
    if (Object.keys(updates).length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'No valid update fields provided'
        },
        { status: 400 }
      );
    }

    // Update the product
    const updatedProduct = await updateProduct(id, updates);
    
    if (!updatedProduct) {
      return NextResponse.json(
        {
          success: false,
          error: 'Failed to update product'
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      data: updatedProduct,
      message: 'Product updated successfully'
    });

  } catch (error) {
    console.error('Error updating product:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error'
      },
      { status: 500 }
    );
  }
}

// Also support PUT method for full updates
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  return PATCH(request, { params });
}
