"use server";

import { redirect } from "next/navigation";
import { addBlog, incrementLikes } from "../services/blogs";
import { revalidatePath } from "next/cache";

export const createBlog = async (formData: FormData) => {
  const title = formData.get("title") as string;
  const author = formData.get("author") as string;
  const url = formData.get("url") as string;
  const likes = formData.get("likes") as string;
  await addBlog(title, author, url, Number(likes));
  revalidatePath("/blogs");
  redirect("/blogs");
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
