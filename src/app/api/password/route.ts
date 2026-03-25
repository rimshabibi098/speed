import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

// PUT: Change Admin Password
export async function PUT(req: Request) {
  try {
    // 1. Session Check (Middleware ki tarah yahan bhi security check)
    const cookieStore = await cookies();
    const token = cookieStore.get("admin_session")?.value;

    if (!token) {
      return NextResponse.json(
        { error: "Unauthorized! Please login first." },
        { status: 401 }
      );
    }

    const body = await req.json();
    const { currentPassword, newPassword } = body;

    // 2. Validation
    if (!currentPassword || !newPassword) {
      return NextResponse.json(
        { error: "Both current and new passwords are required." },
        { status: 400 }
      );
    }

    if (newPassword.length < 6) {
      return NextResponse.json(
        { error: "New password must be at least 6 characters long." },
        { status: 400 }
      );
    }

    // 3. Verify Old Password (Real project mein bcrypt use karna chahiye)
    // Yahan hum filhal direct check kar rahe hain logic samajhne ke liye
    const adminAccount = await prisma.user.findFirst({
      where: { role: "ADMIN" }
    });

    if (!adminAccount || adminAccount.password !== currentPassword) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 403 }
      );
    }

    // 4. Update Password in Database
    await prisma.user.update({
      where: { id: adminAccount.id },
      data: { password: newPassword },
    });

    // 5. Optional: Logout after password change (Security Best Practice)
    cookieStore.delete("admin_session");

    return NextResponse.json(
      { message: "Password updated successfully. Please login again." },
      { status: 200 }
    );

  } catch (error) {
    console.error("Password Update Error:", error);
    return NextResponse.json(
      { error: "Something went wrong while updating password." },
      { status: 500 }
    );
  }
}