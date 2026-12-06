import { NextResponse } from "next/server";
import { prisma } from "../../../../lib/prisma";

export async function GET() {
  try {
    const totalUsers = await prisma.user.count();

    return NextResponse.json({
      success: true,
      message: "PostgreSQL connected successfully!",
      totalUsers,
    });
  } catch (error) {
    console.error("Database connection error:", error);

    
    return NextResponse.json(
      {
        success: false,
        message: "Database connection failed",
      },
      { status: 500 }
    );
  }
}