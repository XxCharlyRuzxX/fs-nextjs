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
      <h2>Blogs</h2>
        <form action={filterBlogs}>
            <label>
            Filter blogs
            {}
            <input type="text" name="filter" />
          </label>
        <button type="submit">filter</button>
        </form>
      <ul>
        {filteredBlogs.map(blog => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link>
            {blog.author} {blog.url} {blog.likes}
          </li>
        ))}
      </ul>
    </div>
  )
}
export default Blog