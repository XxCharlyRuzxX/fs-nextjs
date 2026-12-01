import { desc, eq, sql } from "drizzle-orm";
import { db } from "../../db";
import { blogs, readingList } from "../../db/schema";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { getCurrentUser } from "./session";

type Blog = typeof blogs.$inferSelect;

export const getBlogs = async (): Promise<Blog[]> => {
  return db.query.blogs.findMany({
    orderBy: [desc(blogs.likes)],
  });
};
export const getBlogById = async (id: number): Promise<Blog | undefined> => {
  return db.query.blogs.findFirst({
    where: eq(blogs.id, id),
  });
};

export const incrementLikes = async (id: number): Promise<Blog | undefined> => {
  const [updatedBlog] = await db
    .update(blogs)
    .set({
      likes: sql`${blogs.likes} + 1`,
    })
    .where(eq(blogs.id, id))
    .returning();

  return updatedBlog;
};

export const addBlog = async (
  title: string,
  author: string,
  url: string,
  likes: number = 0,
): Promise<Blog | undefined> => {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  const user = await getCurrentUser()
  if (!user) {
    throw new Error("Not logged in")
  }

  const [newBlog] = await db
    .insert(blogs)
    .values({
      title,
      author,
      url,
      likes,
      userId: user.id,
    })
    .returning();

  if (!newBlog) {
    throw new Error("Failed to create blog");
  }

  await db
    .insert(readingList)
    .values({ userId: user.id, blogId: newBlog.id })
    .onConflictDoNothing();

  return newBlog;
};
