import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";

export async function middleware(req: NextRequest) {
  const token = await getToken({ req });
  const { pathname } = req.nextUrl;

  // Redirect to signin if the user is not authenticated
  if (!token && pathname.startsWith('/app')) {
    // Construct the URL to redirect to signin
    const signInUrl = new URL('/auth/signin', req.nextUrl.origin);
    return NextResponse.redirect(signInUrl);
  }

  // Redirect to app if the user is authenticated 
  if (token && pathname.startsWith('/auth')) {
    const appUrl = new URL('/app', req.nextUrl.origin);
    return NextResponse.redirect(appUrl);
  }

  // Continue with the request if no redirection is needed
  return NextResponse.next();
}

export const config = {
  matcher: ["/app/:path*", "/auth/:path*"]
};
