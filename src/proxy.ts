import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get("auth_token")?.value;

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  try {
    const authSecret = process.env.AUTH_SECRET;

    if (!authSecret) {
      throw new Error("AUTH_SECRET is not configured");
    }

    const secret = new TextEncoder().encode(authSecret);
    const { payload } = await jwtVerify(token, secret);

    // Admin Dashboard protection
    if (
      request.nextUrl.pathname.startsWith("/admin/dashboard") &&
      payload.role !== "ADMIN"
    ) {
      return NextResponse.redirect(
        new URL("/user/dashboard", request.url)
      );
    }

    // User Dashboard protection
    if (
      request.nextUrl.pathname.startsWith("/user/dashboard") &&
      payload.role !== "USER"
    ) {
      return NextResponse.redirect(
        new URL("/admin/dashboard", request.url)
      );
    }

    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(
      new URL("/login", request.url)
    );

    response.cookies.delete("auth_token");

    return response;
  }
}

export const config = {
  matcher: ["/admin/dashboard/:path*", "/user/dashboard/:path*"],
};