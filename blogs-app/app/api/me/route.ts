import { eq } from "drizzle-orm";
import { db } from "@/db";
import { users } from "@/db/schema";

const unauthorized = () =>
  Response.json(
    { error: "Unauthorized" },
    {
      status: 401,
      headers: { "WWW-Authenticate": 'Bearer realm="api"' },
    },
  );

export async function GET(request: Request) {
  const authorization = request.headers.get("authorization");
  const match = authorization?.match(/^Bearer\s+(\S+)$/i);

  if (!match) {
    return unauthorized();
  }

  const user = await db.query.users.findFirst({
    where: eq(users.token, match[1]),
    columns: {
      id: true,
      name: true,
      username: true,
    },
  });

  if (!user) {
    return unauthorized();
  }

  return Response.json(user);
}
