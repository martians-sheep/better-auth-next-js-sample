import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  // Simple cookie existence check for protected routes
  // The actual session validation is done server-side in the page component
  const sessionCookie = request.cookies.get("better-auth.session_token");

  const isProtectedRoute = request.nextUrl.pathname.startsWith("/dashboard");

  // If accessing protected route without session cookie, redirect to sign-in
  if (isProtectedRoute && !sessionCookie) {
    const signInUrl = new URL("/sign-in", request.url);
    signInUrl.searchParams.set("from", request.nextUrl.pathname);
    return NextResponse.redirect(signInUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
