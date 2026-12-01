import { Suspense } from "react"
import { notFound } from "next/navigation"
import { getBlogById } from "../../services/blogs"
import { postLike } from "@/app/actions/blogs"

const BlogPage = ({ params }: { params: Promise<{ id: string }> }) => {
  return (
    <Suspense fallback={<div className="text-slate-500">Loading blog...</div>}>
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
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h1 className="text-3xl font-semibold tracking-tight text-slate-900">{blog.title}</h1>
      <p className="mt-4 text-slate-600">Author: {blog.author}</p>
      <p className="mt-2 break-all text-indigo-600">{blog.url}</p>
      <form className="mt-6" action={postLike}>
        <input type="hidden" name="id" value={blog.id} />
        <button className="rounded-md border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:border-indigo-500 hover:text-indigo-600" type="submit">Like</button>
      </form>
      <p className="mt-3 text-sm text-slate-500">{blog.likes} likes</p>
    </article>
  )
}

export default BlogPage