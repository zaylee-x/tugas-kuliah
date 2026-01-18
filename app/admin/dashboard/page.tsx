"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { supabase } from "@/lib/supabase"

type Pengaduan = {
  id: number
  nama: string
  lokasi: string
  deskripsi: string
  foto: string
  status: string
}

export default function DashboardAdmin() {
  const router = useRouter()
  const [pengaduan, setPengaduan] = useState<Pengaduan[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const isLogin = localStorage.getItem("admin-login")
    if (!isLogin) {
      router.push("/admin")
      return
    }

    supabase
      .from("pengaduan")
      .select("id, nama, lokasi, deskripsi, foto, status")
      .order("id", { ascending: false })
      .then(({ data, error }) => {
        if (error) {
          console.error(error)
          return
        }
        if (data) setPengaduan(data)
        setLoading(false)
      })
  }, [router])

  async function tandaiSelesai(id: number) {
    const { error } = await supabase
      .from("pengaduan")
      .update({ status: "Selesai" })
      .eq("id", id)

    if (error) {
      console.error(error)
      return
    }

    const { data } = await supabase
      .from("pengaduan")
      .select("id, nama, lokasi, deskripsi, foto, status")
      .order("id", { ascending: false })

    if (data) setPengaduan(data)
  }

  function logout() {
    localStorage.removeItem("admin-login")
    router.push("/admin")
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-600"></div>
      </div>
    )
  }

  const total = pengaduan.length
  const selesai = pengaduan.filter(p => p.status === "Selesai").length
  const proses = total - selesai

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <nav className="bg-white shadow px-6 py-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-blue-700">📊 Dashboard Admin</h1>
        <button
          onClick={logout}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          Logout
        </button>
      </nav>

      <main className="p-6">
        {/* Statistik */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <h2 className="text-lg font-semibold text-gray-700">Total</h2>
            <p className="text-2xl font-bold text-blue-600">{total}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <h2 className="text-lg font-semibold text-gray-700">Proses</h2>
            <p className="text-2xl font-bold text-yellow-600">{proses}</p>
          </div>
          <div className="bg-white rounded-xl shadow p-4 text-center">
            <h2 className="text-lg font-semibold text-gray-700">Selesai</h2>
            <p className="text-2xl font-bold text-green-600">{selesai}</p>
          </div>
        </div>

        {/* List Pengaduan */}
        {pengaduan.length === 0 ? (
          <p className="text-gray-500">Belum ada pengaduan.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pengaduan.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-lg p-6 space-y-3 hover:shadow-xl transition"
              >
                <div className="flex justify-between items-center">
                  <h2 className="font-semibold text-gray-800">{item.nama}</h2>
                  <span
                    className={`text-xs px-3 py-1 rounded-full ${
                      item.status === "Selesai"
                        ? "bg-green-100 text-green-600"
                        : "bg-yellow-100 text-yellow-600"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-sm text-gray-600">
                  <b>Lokasi:</b> {item.lokasi}
                </p>
                <p className="text-sm text-gray-700">{item.deskripsi}</p>

                {item.foto && (
                  <img
                    src={item.foto}
                    alt="Foto kerusakan"
                    className="w-full max-h-48 object-cover rounded-lg border"
                  />
                )}

                {item.status !== "Selesai" && (
                  <button
                    onClick={() => tandaiSelesai(item.id)}
                    className="mt-2 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Tandai Selesai
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
