import Link from "next/link"
import { getUsers } from "../services/users"

export const instant = false

const Users = async () => {
  const users = await getUsers()

  return (
    <div>
      <h1 className="mb-6 text-3xl font-semibold tracking-tight text-slate-900">Users</h1>
      <ul className="space-y-3">
        {users.map((user) => (
          <li className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-sm" key={user.id}>
            <Link className="font-medium text-slate-800 hover:text-indigo-600" href={`/users/${user.username}`}>{user.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Users
