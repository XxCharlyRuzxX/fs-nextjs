"use client";

import { useActionState, useEffect } from "react";
import { createBlog } from "../../actions/blogs";
import { useNotification } from "@/app/components/NotificationContext";
import { useRouter } from "next/navigation";
const NewBlog = () => {
  const [state, formAction] = useActionState(createBlog, {
    error: "",
    success: false,
  });
  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    if (state.success) {
      showNotification("note created")
      void router.push("/blogs")
    }
  }, [state, showNotification, router])

  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-slate-900">Create a new blog</h1>
      <form className="max-w-xl space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm" action={formAction}>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Title
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              type="text"
              name="title"
              required
              defaultValue={state.values?.title}
            />
          </label>
        </div>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Author
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              type="text"
              name="author"
              required
              defaultValue={state.values?.author}
            />
          </label>
        </div>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            URL
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              type="text"
              name="url"
              required
              defaultValue={state.values?.url}
            />
          </label>
        </div>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Likes
            <input className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" type="number" name="likes" />
          </label>
        </div>
        <button className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700" data-testid="create-blog-button" type="submit">Create</button>
        {state.error && <p className="text-sm text-red-600">{state.error}</p>}
      </form>
    </div>
  );
};

export default NewBlog;
