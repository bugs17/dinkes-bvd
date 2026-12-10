import { buatPdfDummy, getDokumen } from "@/lib/dokumen-arsip"

export async function GET(_request, { params }) {
  const { tahun } = await params
  const dokumen = getDokumen("lakip", tahun)

  if (!dokumen) {
    return new Response("Dokumen tidak ditemukan", { status: 404 })
  }

  return new Response(buatPdfDummy(dokumen.judul), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="lakip-${dokumen.id}.pdf"`,
      "Cache-Control": "public, max-age=3600",
    },
  })
}
