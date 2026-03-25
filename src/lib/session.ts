import { cookies } from "next/headers";
import { decrypt, encrypt, TOKEN_NAME } from "./auth";
import { NextRequest, NextResponse } from "next/server";

/**
 * 4. Update Session: Middleware mein session ki duration barhane ke liye
 * Error FIX: Added explicit check for undefined session cookie.
 */
export async function updateSession(request: NextRequest) {
  // 1. Pehle cookie se value nikaalein
  const sessionValue = request.cookies.get(TOKEN_NAME)?.value;

  // 2. ERROR FIX: Agar sessionValue undefined ya null hai, toh aage mat barho
  if (!sessionValue) {
    return null;
  }

  // 3. Ab TypeScript ko pata hai ke 'sessionValue' sirf string ho sakti hai
  const parsed = await decrypt(sessionValue);
  
  if (!parsed) {
    return null;
  }

  // 4. Expiration refresh karein (24 Hours)
  parsed.expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  
  const res = NextResponse.next();
  res.cookies.set({
    name: TOKEN_NAME,
    value: await encrypt(parsed),
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    expires: parsed.expires,
    sameSite: "lax",
    path: "/",
  });
  
  return res;
}