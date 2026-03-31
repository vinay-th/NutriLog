import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET || '' });
  const isAuthPage = req.nextUrl.pathname === "/";

  // If signed in and on landing page, redirect to dashboard
  if (isAuthPage && token) {
    return NextResponse.redirect(new URL("/dashboard", req.url));
  }

  // If not signed in and trying to access protected routes, redirect to landing
  if (!token && !isAuthPage && req.nextUrl.pathname !== "/api/auth/callback/google" && !req.nextUrl.pathname.startsWith("/api/")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
