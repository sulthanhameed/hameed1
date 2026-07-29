import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { orders, orderItems } from "@/db/schema";
import { eq } from "drizzle-orm";

function generateOrderNumber(): string {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 5).toUpperCase();
  return `RH-${timestamp}-${random}`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const {
      customerName,
      customerPhone,
      orderType,
      address,
      paymentMethod,
      orderNotes,
      items,
      total,
    } = body;

    if (!customerName || !customerPhone || !orderType || !paymentMethod || !items?.length) {
      return NextResponse.json(
        { error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    const orderNumber = generateOrderNumber();
    const estimatedTime = orderType === "delivery" ? "30-45 minutes" : "15-20 minutes";

    const [order] = await db
      .insert(orders)
      .values({
        orderNumber,
        customerName,
        customerPhone,
        orderType,
        address: address || null,
        paymentMethod,
        orderNotes: orderNotes || null,
        total: total.toString(),
        estimatedTime,
        status: "placed",
      })
      .returning();

    // Insert order items
    if (items.length > 0) {
      await db.insert(orderItems).values(
        items.map((item: { id: number; name: string; price: number; quantity: number }) => ({
          orderId: order.id,
          menuItemId: item.id,
          quantity: item.quantity,
          price: item.price.toString(),
          itemName: item.name,
        }))
      );
    }

    return NextResponse.json({ success: true, order });
  } catch (error) {
    console.error("Order error:", error);
    return NextResponse.json(
      { error: "Failed to place order. Please try again." },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const orderNumber = searchParams.get("orderNumber");

    if (!orderNumber) {
      return NextResponse.json({ error: "Order number required" }, { status: 400 });
    }

    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.orderNumber, orderNumber));

    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }

    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.orderId, order.id));

    return NextResponse.json({ order, items });
  } catch (error) {
    console.error("Order fetch error:", error);
    return NextResponse.json({ error: "Failed to fetch order" }, { status: 500 });
  }
}
