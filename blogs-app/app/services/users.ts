import { eq } from "drizzle-orm"
import { db } from "../../db"
import { users } from "../../db/schema"

type user = typeof users.$inferSelect

export const getUsers = async (): Promise<user[]> => {
  return db.query.users.findMany()
}

export const getUserById = async (id: number): Promise<user | undefined> => {
  return db.query.users.findFirst({
    where: eq(users.id, id),
  })
}

export const getUserWithBlogsByUsername = async (username: string) => {
  return db.query.users.findFirst({
    where: eq(users.username, username),
    with: { blogs: true },
  })
}