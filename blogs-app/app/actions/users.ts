"use server";

import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

type RegisterUserState = {
  error: string;
  values?: {
    username: string;
    name: string;
  };
};

export const registerUser = async (
  prevState: RegisterUserState,
  formData: FormData,
): Promise<RegisterUserState> => {
  const username = (formData.get("username") as string)?.trim();
  const name = (formData.get("name") as string)?.trim();
  const password = formData.get("password") as string;
  const passwordConfirm = formData.get("passwordConfirm") as string;

  const values = { username, name };

  if (username?.length < 4) {
    return { error: "Username must be at least 4 characters long", values };
  }
  if (password?.length < 4) {
    return { error: "Password must be at least 4 characters long", values };
  }
  if (password !== passwordConfirm) {
    return { error: "Password confirmation does not match", values };
  }

  const existingUser = await db.query.users.findFirst({
    where: eq(users.username, username),
  });
  if (existingUser) {
    return { error: "Username already exists", values };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await db.insert(users).values({ username, name, passwordHash });

  redirect("/login");
};
