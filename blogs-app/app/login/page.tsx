"use client"

import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useNotification } from "@/app/components/NotificationContext"

export default function LoginPage() {
  const router = useRouter()
  const { showNotification } = useNotification()
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)

    const result = await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    })

    if (result?.error) {
      setError("Invalid username or password")
    } else {
      showNotification("Successfully logged in")
      router.push("/")
      router.refresh()
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-slate-900">Log in</h1>
      <form className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm" onSubmit={handleSubmit}>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Username
            <input className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" type="text" name="username" required />
          </label>
        </div>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Password
            <input className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" type="password" name="password" required />
          </label>
        </div>
        <button className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700" data-testid="login-button" type="submit">Login</button>
        {error && <p className="text-sm text-red-600" data-testid="error-message">{error}</p>}
      </form>
    </div>
  )
}