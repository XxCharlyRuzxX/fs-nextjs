"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "../services/session";
import {
  addBlog,
  getBlogById,
  incrementLikes,
} from "../services/blogs";
import {
  addBlogToReadingList,
  markReadingListEntryAsRead,
} from "../services/readingList";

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
  revalidatePath("/me");
  return { error: "", success: true, values };
};

export const addToReadingList = async (formData: FormData) => {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const blogId = Number(formData.get("blogId"));
  if (!Number.isSafeInteger(blogId) || blogId <= 0) {
    throw new Error("Invalid blog ID");
  }

  const blog = await getBlogById(blogId);
  if (!blog) {
    throw new Error("Blog not found");
  }
  if (blog.userId === user.id) {
    throw new Error("You cannot add your own blog to the reading list");
  }

  await addBlogToReadingList(user.id, blog.id);
  revalidatePath(`/blogs/${blog.id}`);
  revalidatePath("/me");
};

export const markReadingListAsRead = async (formData: FormData) => {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const entryId = Number(formData.get("entryId"));
  if (!Number.isSafeInteger(entryId) || entryId <= 0) {
    throw new Error("Invalid reading list entry ID");
  }

  const updated = await markReadingListEntryAsRead(user.id, entryId);
  if (!updated) {
    throw new Error("Reading list entry not found");
  }

  revalidatePath("/me");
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
