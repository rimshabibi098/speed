import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

// --- 1. POST: Submit New Feedback (Public Access) ---
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, email, rating, message } = body;

    // Basic Validation
    if (!name || !rating || !message) {
      return NextResponse.json(
        { error: "Zaroori fields (Name, Rating, Message) missing hain." },
        { status: 400 }
      );
    }

    // Database mein save karna
    const newFeedback = await prisma.feedback.create({
      data: {
        name,
        email: email || "anonymous@example.com",
        rating: Number(rating),
        message,
      },
    });

    return NextResponse.json(
      { message: "Feedback successfully save ho gaya!", data: newFeedback },
      { status: 201 }
    );
  } catch (error) {
    console.error("Feedback Post Error:", error);
    return NextResponse.json(
      { error: "Server par feedback save nahi ho saka." },
      { status: 500 }
    );
  }
}

// --- 2. GET: Fetch All Feedbacks (Admin Only Access) ---
export async function GET() {
  try {
    // Security Check: Sirf logged-in admin hi dekh sake
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized! Aap admin nahi hain." },
        { status: 401 }
      );
    }

    const feedbacks = await prisma.feedback.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(feedbacks, { status: 200 });
  } catch (error) {
    console.error("Feedback Fetch Error:", error);
    return NextResponse.json(
      { error: "Feedbacks fetch karne mein masla hua." },
      { status: 500 }
    );
  }
}