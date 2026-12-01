"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";
import { getCurrentUser } from "../services/session";

type RegisterUserState = {
  error: string;
  errorField?: "username" | "password" | "passwordConfirm";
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
    return {
      error: "Username must be at least 4 characters long",
      errorField: "username",
      values,
    };
  }
  if (password?.length < 4) {
    return {
      error: "Password must be at least 4 characters long",
      errorField: "password",
      values,
    };
  }
  if (password !== passwordConfirm) {
    return {
      error: "Password confirmation does not match",
      errorField: "passwordConfirm",
      values,
    };
  }

  const existingUser = await db.query.users.findFirst({
    where: eq(users.username, username),
  });
  if (existingUser) {
    return {
      error: "Username already exists",
      errorField: "username",
      values,
    };
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await db.insert(users).values({ username, name, passwordHash });

  redirect("/login");
};

export const generateApiToken = async () => {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  await db
    .update(users)
    .set({ token: randomUUID() })
    .where(eq(users.id, user.id));

  revalidatePath("/me");
};
