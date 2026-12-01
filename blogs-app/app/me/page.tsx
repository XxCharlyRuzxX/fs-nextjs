import { markReadingListAsRead } from "../actions/blogs";
import { generateApiToken } from "../actions/users";
import { getCurrentUser } from "../services/session";
import { getReadingListForUser } from "../services/readingList";
import { redirect } from "next/navigation";
import Link from "next/link";

export const instant = false;

export default async function MePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  const readingList = await getReadingListForUser(user.id);
  const unreadBlogs = readingList.filter(({ read }) => !read);
  const readBlogs = readingList.filter(({ read }) => read);

  return (
    <section className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">
        My account
      </h1>
      <dl className="mt-6 space-y-4" data-testid="user-profile">
        <div>
          <dt className="text-sm font-medium text-slate-500">Name</dt>
          <dd className="mt-1 text-slate-900" data-testid="user-name">{user.name}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-slate-500">Username</dt>
          <dd className="mt-1 text-slate-900" data-testid="user-username">{user.username}</dd>
        </div>
      </dl>

      <section className="mt-8 border-t border-slate-200 pt-6" data-testid="api-token-section">
        <h2 className="text-lg font-semibold text-slate-900">Personal API token</h2>
        {user.token ? (
          <code className="mt-3 block overflow-x-auto break-all rounded-md bg-slate-100 p-3 text-sm text-slate-800" data-testid="token-display">
            <span data-testid="api-token">{user.token}</span>
          </code>
        ) : (
          <p className="mt-3 text-sm text-slate-600" data-testid="no-token-message">
            You haven&apos;t generated an API token yet.
          </p>
        )}
        <p className="mt-3 text-sm text-slate-500">
          Keep this token private. Generating a new one replaces the current token.
        </p>
        <form className="mt-5" action={generateApiToken}>
          <button
            className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700"
            data-testid="generate-token-button"
            type="submit"
          >
            {user.token ? "Generate a new token" : "Generate token"}
          </button>
        </form>
      </section>

      <div className="mt-8 border-t border-slate-200 pt-6" data-testid="reading-list-section">
        <h2 className="text-lg font-semibold text-slate-900">
          My reading list
        </h2>
        <div className="mt-5 space-y-8">
          <section data-testid="unread-section">
            <h3 className="text-base font-semibold text-slate-800">
              Unread ({unreadBlogs.length})
            </h3>
            {unreadBlogs.length > 0 ? (
              <ul className="mt-3 space-y-3">
                {unreadBlogs.map(({ id, blog }) => (
                  <li
                    className="flex flex-col gap-3 rounded-lg border border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between"
                    key={id}
                  >
                    <div>
                      <Link
                        className="font-medium text-slate-900 hover:text-indigo-600"
                        href={`/blogs/${blog.id}`}
                      >
                        {blog.title}
                      </Link>
                      <p className="mt-1 text-sm text-slate-500">
                        {blog.author}
                      </p>
                    </div>
                    <form action={markReadingListAsRead}>
                      <input type="hidden" name="entryId" value={id} />
                      <button
                        className="rounded-md border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:border-indigo-500 hover:text-indigo-600"
                        data-testid={`mark-read-${id}`}
                        type="submit"
                      >
                        Mark as read
                      </button>
                    </form>
                  </li>
                ))}
              </ul>
            ) : (
              readingList.length === 0 ? (
                <p className="mt-2 text-sm text-slate-500" data-testid="empty-reading-list">
                  No unread blogs.
                </p>
              ) : (
                <p className="mt-2 text-sm text-slate-500" data-testid="no-unread-blogs">
                  No unread blogs.
                </p>
              )
            )}
          </section>

          <section>
            <h3 className="text-base font-semibold text-slate-800">
              Read ({readBlogs.length})
            </h3>
            {readBlogs.length > 0 ? (
              <ul className="mt-3 space-y-3">
                {readBlogs.map(({ id, blog }) => (
                  <li
                    className="rounded-lg border border-slate-200 bg-slate-50 p-4"
                    key={id}
                  >
                    <Link
                      className="font-medium text-slate-900 hover:text-indigo-600"
                      href={`/blogs/${blog.id}`}
                    >
                      {blog.title}
                    </Link>
                    <p className="mt-1 text-sm text-slate-500">
                      {blog.author}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-slate-500">
                No read blogs yet.
              </p>
            )}
          </section>
        </div>
      </div>
    </section>
  );
}
