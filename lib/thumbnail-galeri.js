const LEBAR_MAKS = 640
const KUALITAS = 0.82

function skalaCanvas(lebar, tinggi) {
  const scale = Math.min(1, LEBAR_MAKS / Math.max(lebar, tinggi, 1))
  return {
    width: Math.max(1, Math.round(lebar * scale)),
    height: Math.max(1, Math.round(tinggi * scale)),
  }
}

function canvasKeBerkas(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error("Gagal membuat thumbnail."))
          return
        }
        resolve(new File([blob], "thumbnail.jpg", { type: "image/jpeg" }))
      },
      "image/jpeg",
      KUALITAS
    )
  })
}

function gambarKeCanvas(sumber, lebar, tinggi) {
  const ukuran = skalaCanvas(lebar, tinggi)
  const canvas = document.createElement("canvas")
  canvas.width = ukuran.width
  canvas.height = ukuran.height
  canvas.getContext("2d").drawImage(sumber, 0, 0, ukuran.width, ukuran.height)
  return canvas
}

export function buatThumbnailDariGambar(berkas) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(berkas)
    const img = new Image()
    img.onload = async () => {
      try {
        const canvas = gambarKeCanvas(img, img.naturalWidth, img.naturalHeight)
        const file = await canvasKeBerkas(canvas)
        URL.revokeObjectURL(url)
        resolve(file)
      } catch (error) {
        URL.revokeObjectURL(url)
        reject(error)
      }
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error("Gambar tidak dapat dibaca."))
    }
    img.src = url
  })
}

export function buatThumbnailDariVideo(berkas) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(berkas)
    const video = document.createElement("video")
    video.muted = true
    video.playsInline = true
    video.preload = "auto"

    let selesai = false
    const bersihkan = () => {
      video.pause()
      video.removeAttribute("src")
      video.load()
      URL.revokeObjectURL(url)
    }

    const gagal = (pesan) => {
      if (selesai) return
      selesai = true
      bersihkan()
      reject(new Error(pesan))
    }

    const ambil = async () => {
      if (selesai) return
      try {
        if (!video.videoWidth || !video.videoHeight) {
          gagal("Video tidak memiliki bingkai yang bisa diambil.")
          return
        }
        const canvas = gambarKeCanvas(video, video.videoWidth, video.videoHeight)
        const file = await canvasKeBerkas(canvas)
        selesai = true
        bersihkan()
        resolve(file)
      } catch (error) {
        gagal(error?.message || "Gagal membuat thumbnail video.")
      }
    }

    video.addEventListener("error", () => gagal("Video tidak dapat dibaca."))
    video.addEventListener("seeked", () => {
      ambil()
    })
    video.addEventListener("loadeddata", () => {
      const durasi = Number.isFinite(video.duration) ? video.duration : 0
      const target = durasi > 1 ? Math.min(1, durasi * 0.15) : 0
      if (target === 0) {
        ambil()
        return
      }
      try {
        video.currentTime = target
      } catch {
        ambil()
      }
    })

    video.src = url
    video.load()
  })
}

export function buatThumbnailGaleri(berkas, jenis) {
  if (!berkas) return Promise.resolve(null)
  return jenis === "video"
    ? buatThumbnailDariVideo(berkas)
    : buatThumbnailDariGambar(berkas)
}
