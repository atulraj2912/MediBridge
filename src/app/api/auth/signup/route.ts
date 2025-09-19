import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const { username, email, password, role, uniqueKey } = await req.json();
  if (!username || !email || !password || !role || !uniqueKey) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }
  // Check if user exists
  const existing = await db.user.findUnique({ where: { email } });
  if (existing) {
    return NextResponse.json({ error: "User already exists" }, { status: 409 });
  }
  // Create user
  const user = await db.user.create({
    data: {
      name: username,
      email,
    //   password, // NOTE: Hash in production!
      role,
      uniqueKey,
    },
  });
  return NextResponse.json({ success: true, user });
}
