"use client"

import { useNotification } from "./NotificationContext"

export default function Notification() {
  const { message, type } = useNotification()

  if (!message) return null

  const colors = type === "success"
    ? "border-green-200 bg-green-50 text-green-800"
    : "border-red-200 bg-red-50 text-red-800"

  return (
    <div
      className={`mb-4 rounded-md border px-4 py-3 text-sm ${colors}`}
      data-testid="notification"
    >
      {message}
    </div>
  )
}