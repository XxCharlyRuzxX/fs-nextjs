"use server";

import { redirect } from "next/navigation";
import { addBlog, incrementLikes } from "../services/blogs";
import { revalidatePath } from "next/cache";

type CreateBlogState = {
  error: string;
  success?: boolean;
  values?: { title: string; author: string; url: string };
};

export const createBlog = async (
  prevState: CreateBlogState,
  formData: FormData,
): Promise<CreateBlogState> => {
  const title = formData.get("title") as string;
  const author = formData.get("author") as string;
  const url = formData.get("url") as string;
  const likes = formData.get("likes") as string;
  const values = { title, author, url };
  if (title?.length < 5) {
    return { error: "Blog title must be at least 5 characters long", values  , success: false};
  }
  if (author?.length < 5) {
    return { error: "Blog author must be at least 5 characters long", values , success: false};
  }
  if (url?.length < 5) {
    return { error: "Blog url must be at least 5 characters long", values , success: false};
  }
  await addBlog(title, author, url, Number(likes));
  revalidatePath("/blogs");
  return { error: "", success: true, values };
};

export const postLike = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  await incrementLikes(id);
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);
};

export const filterBlogs = async (formData: FormData) => {
  const filter = formData.get("filter") as string;
  revalidatePath("/blogs");
  redirect(`/blogs/?filter=${filter}`);
};
