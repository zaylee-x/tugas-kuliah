"use client"

import { FormEvent, useState } from "react"
import { useRouter } from "next/navigation"

export default function AdminLogin() {
  const router = useRouter()
  const [error, setError] = useState("")

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const password = formData.get("password") as string

    if (password === "admin123") {
      localStorage.setItem("admin-login", "true")
      router.push("/admin/dashboard")
    } else {
      setError("Password salah")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-blue-50 to-white p-6">
      <form
        onSubmit={submit}
        className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-xl w-full max-w-sm space-y-6 border border-gray-100"
      >
        <h1 className="text-3xl font-extrabold text-center text-indigo-700">
          🔐 Admin Login
        </h1>

        <input type="password" name="password" placeholder="Masukkan Password" className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition" required />

        {error && (
          <p className="text-sm text-red-600 text-center font-medium">{error}</p>
        )}

        <button
          className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white py-2 rounded-lg font-semibold shadow-md hover:from-indigo-700 hover:to-blue-700 transition-transform transform hover:scale-[1.02]"
        >
          Masuk
        </button>
      </form>
    </div>
  )
}
