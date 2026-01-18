"use client"

import { FormEvent, useState } from "react"
import { supabase } from "@/lib/supabase"

export default function Home() {
  const [success, setSuccess] = useState(false)
  const [loading, setLoading] = useState(false)

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)

    const form = e.currentTarget
    const formData = new FormData(form)

    const nama = formData.get("nama") as string
    const lokasi = formData.get("lokasi") as string
    const deskripsi = formData.get("deskripsi") as string
    const file = formData.get("foto") as File

    if (!file) {
      alert("Foto wajib diupload")
      setLoading(false)
      return
    }

    const fileName = `${Date.now()}-${file.name}`

    // upload foto
    const { error: uploadError } = await supabase
      .storage
      .from("foto")
      .upload(fileName, file)

    if (uploadError) {
      console.error(uploadError)
      alert("Gagal upload foto")
      setLoading(false)
      return
    }

    // ambil public url
    const { data } = supabase
      .storage
      .from("foto")
      .getPublicUrl(fileName)

    // simpan data
    const { error: insertError } = await supabase
      .from("pengaduan")
      .insert({
        nama,
        lokasi,
        deskripsi,
        foto: data.publicUrl,
        status: "Menunggu"
      })

    if (insertError) {
      console.error(insertError)
      alert("Gagal menyimpan data")
      setLoading(false)
      return
    }

    form.reset()
    setSuccess(true)
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 p-6">
      {/* FORM (TIDAK DIUBAH) */}
      <form
        onSubmit={submit}
        className="bg-white p-8 rounded-2xl shadow-lg space-y-5 w-full max-w-md border border-blue-100"
      >
        <h1 className="text-3xl font-extrabold text-blue-700 text-center mb-4">
          Lapor Fasilitas
        </h1>

        <input
          name="nama"
          placeholder="Nama"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                     focus:ring-2 focus:ring-blue-400 focus:outline-none 
                     placeholder-gray-600 text-gray-800"
          required
        />

        <input
          name="lokasi"
          placeholder="Lokasi (contoh: Ruang A203)"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                     focus:ring-2 focus:ring-blue-400 focus:outline-none 
                     placeholder-gray-600 text-gray-800"
          required
        />

        <textarea
          name="deskripsi"
          placeholder="Deskripsi kerusakan"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg 
                     focus:ring-2 focus:ring-blue-400 focus:outline-none 
                     resize-none placeholder-gray-600 text-gray-800"
          rows={4}
          required
        />

        <input
          name="foto"
          type="file"
          accept="image/*"
          className="w-full text-gray-800"
          required
        />

        <button
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:opacity-50"
        >
          {loading ? "Mengirim..." : "Kirim Pengaduan"}
        </button>
      </form>

      {/* POPUP SUCCESS */}
      {success && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm text-center shadow-xl">
            <h2 className="text-lg font-bold text-green-600 mb-2">
              ✅ Pengaduan Berhasil Dikirim
            </h2>

            <p className="text-sm text-gray-600 mb-4">
              Terima kasih telah melaporkan kerusakan fasilitas.
              Pengaduan Anda telah kami terima dan akan segera
              ditindaklanjuti oleh tim terkait.
              <br /><br />
              Silakan menunggu pemberitahuan selanjutnya.
            </p>

            <button
              onClick={() => setSuccess(false)}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
