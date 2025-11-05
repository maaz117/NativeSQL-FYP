import { getServerSession } from "next-auth/next";
import { NextResponse } from "next/server";
import { nextauthOptions } from "@/lib/nextauth-options";

export async function GET(request: Request) {
  const session = await getServerSession(nextauthOptions);

  if (!session) {
    return new NextResponse(JSON.stringify({ error: "unauthorized" }), {
      status: 401,
    });
  }

  return NextResponse.json({ authenticated: !!session });
}
