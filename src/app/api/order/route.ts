import { NextRequest, NextResponse } from 'next/server';
import { MongoClient, ObjectId } from 'mongodb';

const uri = process.env.MONGO_URI || "uri not set";
const client = new MongoClient(uri);

const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "token not set";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  if (token !== ADMIN_TOKEN) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }
  try {
    await client.connect();
    const db = client.db("iptv");
    const orders = db.collection("orders");
    const allOrders = await orders.find({}).toArray();
    return NextResponse.json({ success: true, orders: allOrders });
  } catch (error) {
    const errorMsg = typeof error === 'object' && error && 'message' in error ? (error as Error).message : String(error);
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  } finally {
    await client.close();
  }
}
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    
    // Ajouter la date de création
    const orderData = {
      ...body,
      createdAt: new Date().toISOString()
    };
    
    await client.connect();
    const db = client.db('iptv');
    const orders = db.collection('orders');
    const result = await orders.insertOne(orderData);
    return NextResponse.json({ success: true, orderId: result.insertedId });
  } catch (error) {
    const errorMsg = typeof error === 'object' && error && 'message' in error
      ? (error as { message: string }).message
      : String(error);
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  } finally {
    await client.close();
  }
}

export async function DELETE(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const token = searchParams.get("token");
  const orderId = searchParams.get("orderId");
  
  if (token !== ADMIN_TOKEN) {
    return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
  }
  
  if (!orderId) {
    return NextResponse.json({ success: false, error: "Order ID is required" }, { status: 400 });
  }
  
  try {
    await client.connect();
    const db = client.db("iptv");
    const orders = db.collection("orders");
    
    // Convertir la string en ObjectId MongoDB
    const objectId = new ObjectId(orderId);
    const result = await orders.deleteOne({ _id: objectId });
    
    if (result.deletedCount === 0) {
      return NextResponse.json({ success: false, error: "Order not found" }, { status: 404 });
    }
    
    return NextResponse.json({ success: true, message: "Order deleted successfully" });
  } catch (error) {
    const errorMsg = typeof error === 'object' && error && 'message' in error ? (error as Error).message : String(error);
    return NextResponse.json({ success: false, error: errorMsg }, { status: 500 });
  } finally {
    await client.close();
  }
}
