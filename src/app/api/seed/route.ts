import { NextResponse } from "next/server";
import { db } from "@/db";
import { menuCategories, menuItems } from "@/db/schema";
import { MENU_CATEGORIES, MENU_ITEMS_BY_CATEGORY } from "@/lib/menuData";
import { eq } from "drizzle-orm";

export async function POST() {
  try {
    // Clear existing data
    await db.delete(menuItems);
    await db.delete(menuCategories);

    // Insert categories
    const insertedCategories = await db
      .insert(menuCategories)
      .values(MENU_CATEGORIES)
      .returning();

    // Insert items for each category
    for (const category of insertedCategories) {
      const items = MENU_ITEMS_BY_CATEGORY[category.slug];
      if (items && items.length > 0) {
        await db.insert(menuItems).values(
          items.map((item) => ({
            ...item,
            categoryId: category.id,
            price: item.price,
          }))
        );
      }
    }

    return NextResponse.json({ success: true, message: "Database seeded successfully" });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json(
      { error: "Failed to seed database" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const categories = await db.select().from(menuCategories).orderBy(menuCategories.displayOrder);
    const items = await db.select().from(menuItems);
    return NextResponse.json({ categories, items });
  } catch (error) {
    console.error("Fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}
