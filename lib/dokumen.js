import { unstable_noStore as noStore } from "next/cache"
import { prisma } from "@/lib/prisma"
import { jenisDokumen } from "@/lib/dokumen-jenis"

export {
  hrefPublikDokumen,
  JENIS_DOKUMEN,
  jenisDokumen,
  labelJenisDokumen,
  urutanDariLabel,
} from "@/lib/dokumen-jenis"

export async function ambilDokumenJenis(jenis) {
  noStore()
  const nilai = jenisDokumen(jenis)
  if (!nilai) return []
  return prisma.dokumen.findMany({
    where: { jenis: nilai },
    orderBy: { urutan: "desc" },
  })
}
