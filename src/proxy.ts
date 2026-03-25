// src/proxy.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Pehle yahan "export function middleware" tha, ab "proxy" hoga
export function proxy(request: NextRequest) {
  
  // Aapka logic yahan aayega (maslan Auth check)
  // Misal ke taur par:
  return NextResponse.next()
}

// Matcher waisa hi rahega jaisa pehle tha
export const config = {
  matcher: ['/dashboard/:path*', '/api/:path*'],
}