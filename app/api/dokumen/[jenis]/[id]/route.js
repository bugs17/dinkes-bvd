import { buatPdfDummy, getDokumen } from "@/lib/dokumen-arsip"
import { getUnduhan } from "@/lib/unduhan"

export async function GET(_request, { params }) {
  const { jenis, id } = await params
  const dokumen =
    jenis === "unduhan" ? getUnduhan(id) : getDokumen(jenis, id)

  if (!dokumen) {
    return new Response("Dokumen tidak ditemukan", { status: 404 })
  }

  const unduhan = jenis === "unduhan"
  const namaBerkas = unduhan
    ? `${dokumen.id}.pdf`
    : `${jenis}-${dokumen.id}.pdf`

  return new Response(buatPdfDummy(dokumen.judul), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${unduhan ? "attachment" : "inline"}; filename="${namaBerkas}"`,
      "Cache-Control": "public, max-age=3600",
    },
  })
}
