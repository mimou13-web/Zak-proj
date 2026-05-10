import { NextRequest, NextResponse } from 'next/server';
import getClientPromise from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { z } from 'zod';

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "token not set";

// Schema validation ensuring the body is an object.
// Using passthrough() allows logical fields (name, address, etc.) to pass,
// while still providing a layer of validation structure.
const OrderSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().optional(),
}).passthrough();

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  // Support both query param and header for better security practices
  const token = searchParams.get("token") || req.headers.get("Authorization");

  if (token !== ADMIN_TOKEN) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const client = await getClientPromise();
    const db = client.db("iptv");
    const orders = await db.collection("orders").find({}).sort({ createdAt: -1 }).toArray();
    return NextResponse.json({ success: true, orders });
  } catch (error) {
    console.error("Database Error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Validate structure
    const validation = OrderSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, error: "Invalid data format", details: validation.error.issues }, { status: 400 });
    }

    const orderData = {
      ...validation.data,
      createdAt: new Date().toISOString()
    };

    const client = await getClientPromise();
    const db = client.db('iptv');
    const result = await db.collection('orders').insertOne(orderData);

    return NextResponse.json({ success: true, orderId: result.insertedId });
  } catch (error) {
    console.error("Order Creation Error:", error);
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token") || req.headers.get("Authorization");
  const orderId = searchParams.get("orderId");

  if (token !== ADMIN_TOKEN) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  if (!orderId) {
    return NextResponse.json({ success: false, error: "Order ID is required" }, { status: 400 });
  }

  try {
    const client = await getClientPromise();
    const db = client.db("iptv");
    const result = await db.collection("orders").deleteOne({ _id: new ObjectId(orderId) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Order deleted successfully" });
  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
