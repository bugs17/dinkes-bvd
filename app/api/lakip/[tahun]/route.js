import { buatPdfLakip, getLakipByTahun } from "@/lib/lakip"

export async function GET(_request, { params }) {
  const { tahun } = await params
  const dokumen = getLakipByTahun(tahun)

  if (!dokumen) {
    return new Response("Dokumen tidak ditemukan", { status: 404 })
  }

  return new Response(buatPdfLakip(dokumen.tahun), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `inline; filename="lakip-${dokumen.tahun}.pdf"`,
      "Cache-Control": "public, max-age=3600",
    },
  })
}
