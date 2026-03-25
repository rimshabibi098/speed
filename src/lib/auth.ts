import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// .env file se secret key uthayen
const SECRET_KEY = process.env.JWT_SECRET || "al_rehman_motors_super_secret_key_2026";
const key = new TextEncoder().encode(SECRET_KEY);

export const TOKEN_NAME = "admin_session";

/**
 * 1. Token Create Karna (Login ke waqt)
 */
export async function encrypt(payload: any) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("2h") // Session 2 ghante tak valid rahega
    .sign(key);
}

/**
 * 2. Token Verify Karna (Middleware aur API ke liye)
 */
export async function decrypt(input: string): Promise<any> {
  try {
    const { payload } = await jwtVerify(input, key, {
      algorithms: ["HS256"],
    });
    return payload;
  } catch (error) {
    return null; // Agar token expire ya galat ho
  }
}

/**
 * 3. Session Get Karna (Server Components ke liye)
 */
export async function getSession() {
  const cookieStore = await cookies();
  const session = cookieStore.get(TOKEN_NAME)?.value;
  if (!session) return null;
  return await decrypt(session);
}

/**
 * 4. Session Update Karna (Optional: Expire hone se pehle barhana)
 */
export async function updateSession(request: NextRequest) {
  const session = request.cookies.get(TOKEN_NAME)?.value;
  if (!session) return;

  // Token ko decrypt karke check karein aur expiration refresh karein
  const parsed = await decrypt(session);
  parsed.expires = new Date(Date.now() + 2 * 60 * 60 * 1000); // Reset to 2 hours
  
  const res = NextResponse.next();
  res.cookies.set({
    name: TOKEN_NAME,
    value: await encrypt(parsed),
    httpOnly: true,
    expires: parsed.expires,
  });
  return res;
}