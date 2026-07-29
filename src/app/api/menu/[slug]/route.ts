import { NextResponse } from "next/server";
import { db } from "@/db";
import { menuCategories, menuItems } from "@/db/schema";
import { eq, asc } from "drizzle-orm";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    
    const [category] = await db
      .select()
      .from(menuCategories)
      .where(eq(menuCategories.slug, slug));

    if (!category) {
      return NextResponse.json({ error: "Category not found" }, { status: 404 });
    }

    const items = await db
      .select()
      .from(menuItems)
      .where(eq(menuItems.categoryId, category.id))
      .orderBy(asc(menuItems.displayOrder));

    return NextResponse.json({ category, items });
  } catch (error) {
    console.error("Category fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch category" }, { status: 500 });
  }
}
