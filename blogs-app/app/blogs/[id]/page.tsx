import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { postLike } from "@/app/actions/blogs"

const BlogPage = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Suspense fallback={<div>Loading blog....</div>}>
      <BlogDetails params={params} />
    </Suspense>
  )
}

const BlogDetails = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params
  const blog = await getBlogById(Number(id))

  if (!blog) {
    notFound()
  }

  return (
    <div>
      <h2>{blog.title}</h2>
      <p>author: {blog.author}</p>
      <p>url: {blog.url}</p>
      <form action={postLike}>
        <input type="hidden" name="id" value={blog.id} />
        <button type="submit">like</button>
      </form>
      <p>likes: {blog.likes}</p>
    </div>
  )
}

export default BlogPage