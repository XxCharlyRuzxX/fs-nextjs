import { and, desc, eq } from "drizzle-orm";
import { db } from "../../db";
import { readingList } from "../../db/schema";

export const getReadingListForUser = async (userId: number) => {
  return db.query.readingList.findMany({
    where: eq(readingList.userId, userId),
    with: { blog: true },
    orderBy: [desc(readingList.id)],
  });
};

export const isBlogInReadingList = async (
  userId: number,
  blogId: number,
) => {
  const entry = await db.query.readingList.findFirst({
    where: and(
      eq(readingList.userId, userId),
      eq(readingList.blogId, blogId),
    ),
    columns: { id: true },
  });

  return Boolean(entry);
};

export const addBlogToReadingList = async (
  userId: number,
  blogId: number,
) => {
  await db
    .insert(readingList)
    .values({ userId, blogId })
    .onConflictDoNothing();
};

export const markReadingListEntryAsRead = async (
  userId: number,
  entryId: number,
) => {
  const [entry] = await db
    .update(readingList)
    .set({ read: true })
    .where(
      and(
        eq(readingList.id, entryId),
        eq(readingList.userId, userId),
      ),
    )
    .returning({ id: readingList.id });

  return Boolean(entry);
};
