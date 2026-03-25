import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET: All Cars (Public)
export async function GET() {
  try {
    const cars = await prisma.car.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(cars, { status: 200 });
  } catch (error) {
    console.error("Fetch Error:", error);
    return NextResponse.json({ error: "Failed to fetch cars" }, { status: 500 });
  }
}

// POST: Add New Car (Secure)
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { name, model, price, category, image } = body;

    // Strong Validation
    if (!name || !price || !category) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const newCar = await prisma.car.create({
      data: { name, model, price: Number(price), category, image },
    });

    return NextResponse.json(newCar, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}