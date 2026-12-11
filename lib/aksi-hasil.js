export function isRedirectError(error) {
  const digest = error?.digest
  return typeof digest === "string" && digest.startsWith("NEXT_REDIRECT")
}

export function tangkapAksi(error) {
  if (isRedirectError(error)) throw error
  return { error: error?.message || "Terjadi kesalahan." }
}
