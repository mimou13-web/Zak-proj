import { NextRequest, NextResponse } from 'next/server';
import { getMongoClientPromise } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';
import { z } from 'zod';

const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

const OrderSchema = z.object({
  email: z.string().email().optional(),
  phone: z.string().optional(),
}).passthrough();

function isAuthorized(req: NextRequest) {
  if (!ADMIN_TOKEN) return false;
  const authorization = req.headers.get("Authorization");
  const bearerToken = authorization?.startsWith("Bearer ")
    ? authorization.slice(7)
    : undefined;
  const token = req.nextUrl.searchParams.get("token") || bearerToken;
  return token === ADMIN_TOKEN;
}

export async function GET(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  try {
    const client = await getMongoClientPromise();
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
    const validation = OrderSchema.safeParse(body);
    if (!validation.success) {
      return NextResponse.json({ success: false, error: "Invalid data format", details: validation.error.issues }, { status: 400 });
    }

    const orderData = { ...validation.data, createdAt: new Date().toISOString() };
    const client = await getMongoClientPromise();
    const db = client.db('iptv');
    const result = await db.collection("orders").insertOne(orderData);

    return NextResponse.json({ success: true, orderId: result.insertedId });
  } catch (error) {
    console.error("Order Creation Error:", error);
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }

  const orderId = req.nextUrl.searchParams.get("orderId");
  if (!orderId || !ObjectId.isValid(orderId)) {
    return NextResponse.json({ success: false, error: "A valid order ID is required" }, { status: 400 });
  }

  try {
    const client = await getMongoClientPromise();
    const db = client.db("iptv");
    const result = await db.collection("orders").deleteOne({ _id: new ObjectId(orderId) });

    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json({ success: true, message: "Delete successful" });
  } catch (error) {
    console.error("Delete Error:", error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}

