"use client";

import Link from "next/link";
import { useSession, signOut } from "next-auth/react";

export default function NavBar() {
  const { data: session } = useSession();

  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-4xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-4 sm:px-6">
      <Link className="font-semibold text-slate-900 hover:text-indigo-600" href="/">Home</Link>
      <Link aria-label="blogs" className="text-slate-600 hover:text-indigo-600" href="/blogs">Blogs</Link>
      <Link aria-label="users" className="text-slate-600 hover:text-indigo-600" href="/users">Users</Link>
      {session ? (
        <>
          <Link className="text-slate-600 hover:text-indigo-600" href="/blogs/new">Create a blog</Link>
          <Link aria-label="me" className="text-slate-600 hover:text-indigo-600" href="/me">My account</Link>
          <span className="ml-auto text-sm text-slate-500">{session.user?.name} logged in</span>
          <button className="text-sm font-medium text-slate-600 hover:text-indigo-600" onClick={() => signOut()}>Logout</button>
        </>
      ) : (
         <>
          <Link aria-label="login" className="ml-auto text-slate-600 hover:text-indigo-600" href="/login">Log in</Link>
          <Link aria-label="register" className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700" href="/register">Register</Link>
        </>
      )
      }
      </div>
    </nav>
  );
}
