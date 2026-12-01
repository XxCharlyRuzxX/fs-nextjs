import Link from "next/link"
import { notFound } from "next/navigation"
import { getUserWithBlogsByUsername } from "../../services/users"

export const instant = false

const UserPage = async ({
  params,
}: {
  params: Promise<{ username: string }>
}) => {
  const { username } = await params
  const user = await getUserWithBlogsByUsername(username)

  if (!user) {
    notFound()
  }

  return (
    <div>
      <section className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{user.name}</h1>
        <p className="mt-2 text-sm text-slate-500">Username: {user.username}</p>
      </section>
      <h2 className="mb-4 text-xl font-semibold text-slate-900">Blogs</h2>
      <ul className="space-y-3">
        {user.blogs.map((blog) => (
          <li className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm" key={blog.id}>
            <Link className="font-semibold text-slate-900 hover:text-indigo-600" href={`/blogs/${blog.id}`}>{blog.title}</Link>
            <p className="mt-2 text-sm text-slate-500">{blog.author} · {blog.url} · {blog.likes} likes</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default UserPage