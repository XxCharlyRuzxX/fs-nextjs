import { filterBlogs } from "../actions/blogs"
import { getBlogs } from "../services/blogs"
import Link from "next/link"

export const instant = false

const Blog = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>
}) => {
    const blogs = await getBlogs()
    const {filter} = await searchParams
    const filteredBlogs = filter
  ? blogs.filter(blog => blog.title.toLowerCase().includes(filter.toLowerCase()))
  : blogs
  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-slate-900">Blogs</h1>
        <form className="mb-8 flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-end" action={filterBlogs}>
          <label className="flex-1 space-y-2 text-sm font-medium text-slate-700">
            Filter blogs
            <input className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" data-testid="filter-input" type="text" name="filter" />
          </label>
        <button className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700" data-testid="search-button" type="submit">Filter</button>
        </form>
      <ul className="space-y-3" data-testid="blogs-list">
        {filteredBlogs.map(blog => (
          <li className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm" key={blog.id}>
            <Link className="text-lg font-semibold text-slate-900 hover:text-indigo-600" href={`/blogs/${blog.id}`}>{blog.title}</Link>
            <p className="mt-2 text-sm text-slate-500">{blog.author} · {blog.url} · {blog.likes} likes</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Blog