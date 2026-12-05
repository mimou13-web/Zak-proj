import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { getMongoClientPromise } from "@/lib/mongodb";

const ContactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(254),
  message: z.string().trim().min(10).max(5000),
  website: z.string().max(0).optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validation = ContactSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { success: false, error: "Please check the form fields." },
        { status: 400 }
      );
    }

    const { name, email, message } = validation.data;
    const client = await getMongoClientPromise();
    const db = client.db("iptv");
    const result = await db.collection("contacts").insertOne({
      name,
      email,
      message,
      createdAt: new Date(),
      source: "website-contact-form",
    });

    return NextResponse.json({ success: true, contactId: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error("Contact submission error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to send your message right now." },
      { status: 500 }
    );
  }
}

