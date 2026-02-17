export const dynamic = "force-dynamic";

import { NextRequest, NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Product from "@/models/Product";

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string; index: string } }
) {
  try {
    await connectDB();

    const product = await Product.findById(params.id);
    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    const imageIndex = parseInt(params.index);
    if (isNaN(imageIndex) || imageIndex < 0 || imageIndex >= product.images.length) {
      return NextResponse.json(
        { error: "Invalid image index" },
        { status: 400 }
      );
    }

    product.images.splice(imageIndex, 1);
    await product.save();

    return NextResponse.json({ success: true, images: product.images });
  } catch (error) {
    console.error("Delete image error:", error);
    return NextResponse.json(
      { error: "Failed to delete image" },
      { status: 500 }
    );
  }
}
