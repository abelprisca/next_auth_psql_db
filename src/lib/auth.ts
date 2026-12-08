import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { prisma } from "../../lib/prisma";

export async function getCurrentUser() {
  try {
    // Get authentication secret
    const authSecret = process.env.AUTH_SECRET;

    if (!authSecret) {
      throw new Error("AUTH_SECRET is not configured");
    }

    const secret = new TextEncoder().encode(authSecret);

    // Get authentication cookie
    const cookieStore = await cookies();

    const token = cookieStore.get("auth_token")?.value;

    if (!token) {
      return null;
    }

    // Verify authentication token
    const { payload } = await jwtVerify(token, secret);

    if (!payload.sub) {
      return null;
    }

    // Find the authenticated user
    const user = await prisma.user.findUnique({
      where: {
        id: payload.sub,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
      },
    });

    // Check whether the account exists and is active
    if (!user || !user.isActive) {
      return null;
    }

    return user;

  } catch (error) {
    console.error("Authentication error:", error);
    return null;
  }
}