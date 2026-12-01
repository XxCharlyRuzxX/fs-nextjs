import bcrypt from "bcryptjs";
import { NextResponse } from "next/server";
import { db } from "@/db";
import { users } from "@/db/schema";

export async function POST(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json(
      { error: "This endpoint is not available in production" },
      { status: 403 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  if (
    typeof body !== "object" ||
    body === null ||
    !("username" in body) ||
    !("name" in body) ||
    !("password" in body) ||
    typeof body.username !== "string" ||
    typeof body.name !== "string" ||
    typeof body.password !== "string" ||
    !body.username.trim() ||
    !body.name.trim() ||
    !body.password
  ) {
    return NextResponse.json(
      { error: "username, name, and password are required" },
      { status: 400 },
    );
  }

  const passwordHash = await bcrypt.hash(body.password, 10);
  const [user] = await db
    .insert(users)
    .values({
      username: body.username.trim(),
      name: body.name.trim(),
      passwordHash,
    })
    .returning({
      id: users.id,
      username: users.username,
      name: users.name,
    });

  return NextResponse.json(user, { status: 201 });
}
