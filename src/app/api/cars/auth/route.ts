import { NextResponse } from "next/server";
import { SignJWT } from "jose"; // npm install jose (Lightweight JWT for Edge)
import { cookies } from "next/headers";

// Yeh secret key tumhare .env file mein honi chahiye
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || "apni_boht_strong_secret_key_yahan_likho"
);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password } = body;

    // 1. Credentials Check (Real project mein yahan DB se check hoga)
    // Example: const user = await prisma.user.findUnique({ where: { username } });
    const ADMIN_USER = "admin_ayyan";
    const ADMIN_PASS = "pakistan123"; // Isse hamesha hash karke store karna chahiye

    if (username !== ADMIN_USER || password !== ADMIN_PASS) {
      return NextResponse.json(
        { error: "Invalid username or password" },
        { status: 401 }
      );
    }

    // 2. Create JWT Token
    const token = await new SignJWT({ username, role: "admin" })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("2h") // Token 2 ghante mein expire ho jayega
      .sign(JWT_SECRET);

    // 3. Set Secure Cookie
    const cookieStore = await cookies();
    cookieStore.set("admin_session", token, {
      httpOnly: true, // Client-side JS isse read nahi kar sakti (Security!)
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 60 * 60 * 2, // 2 Hours in seconds
      path: "/",
    });

    return NextResponse.json(
      { message: "Login successful", user: { username: ADMIN_USER } },
      { status: 200 }
    );
  } catch (error) {
    console.error("Auth Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// Logout functionality
export async function DELETE() {
  const cookieStore = await cookies();
  cookieStore.delete("admin_session");
  return NextResponse.json({ message: "Logged out successfully" });
}