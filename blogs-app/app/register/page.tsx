"use client"

import { useActionState } from "react"
import { registerUser } from "../actions/users"

export default function RegisterPage() {
  const [state, formAction] = useActionState(registerUser, { error: "" })

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-slate-900">Register</h1>
      <form className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm" action={formAction}>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Username
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              type="text"
              name="username"
              required
              defaultValue={state.values?.username}
            />
          </label>
        </div>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Name
            <input
              className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200"
              type="text"
              name="name"
              required
              defaultValue={state.values?.name}
            />
          </label>
        </div>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Password
            <input className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" type="password" name="password" required />
          </label>
        </div>
        <div>
          <label className="block space-y-2 text-sm font-medium text-slate-700">
            Confirm Password
            <input className="w-full rounded-md border border-slate-300 px-3 py-2 font-normal text-slate-900 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200" type="password" name="passwordConfirm" required />
          </label>
        </div>
        <button className="rounded-md bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-700" data-testid="register-button" type="submit">Register</button>
        {state.error && (
          <p
            className="text-sm text-red-600"
            data-testid={
              state.errorField === "username"
                ? "username-error"
                : state.errorField === "passwordConfirm"
                  ? "passwordConfirm-error"
                  : "password-error"
            }
          >
            {state.error}
          </p>
        )}
      </form>
    </div>
  )
}