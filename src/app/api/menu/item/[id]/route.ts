import { NextResponse } from "next/server";
import { db } from "@/db";
import { menuCategories, menuItems } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const itemId = parseInt(id, 10);

    if (isNaN(itemId)) {
      return NextResponse.json({ error: "Invalid ID" }, { status: 400 });
    }

    const [item] = await db
      .select()
      .from(menuItems)
      .where(eq(menuItems.id, itemId));

    if (!item) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    const [category] = await db
      .select()
      .from(menuCategories)
      .where(eq(menuCategories.id, item.categoryId));

    // Get related items from same category
    const related = await db
      .select()
      .from(menuItems)
      .where(eq(menuItems.categoryId, item.categoryId));

    const relatedItems = related.filter((r) => r.id !== itemId).slice(0, 4);

    return NextResponse.json({ item, category, relatedItems });
  } catch (error) {
    console.error("Item fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch item" }, { status: 500 });
  }
}
