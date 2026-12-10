import { Reveal } from "@/components/front/reveal"

const tautan = [
  {
    nama: "Pemerintah Kabupaten Boven Digoel",
    href: "https://bovendigoelkab.go.id",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Logo_BOVENDIGOEL.jpg",
  },
  {
    nama: "Pemerintah Provinsi Papua Selatan",
    href: "https://papuaselatan.go.id",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Lambang_Papua_Selatan.png",
  },
  {
    nama: "Kementerian Kesehatan",
    href: "https://www.kemkes.go.id",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Logo_of_the_Ministry_of_Health_of_the_Republic_Indonesia_(2024_rev).svg",
  },
  {
    nama: "SATUSEHAT",
    href: "https://satusehat.kemkes.go.id",
    src: "/logos/satusehat.svg",
  },
  {
    nama: "BPJS Kesehatan",
    href: "https://www.bpjs-kesehatan.go.id",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/BPJS_Kesehatan_logo.svg",
  },
  {
    nama: "BPOM",
    href: "https://www.pom.go.id",
    src: "https://commons.wikimedia.org/wiki/Special:FilePath/Logo_Badan_POM.png",
  },
]

export function Tautan() {
  return (
    <section id="tautan" className="bg-muted">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <Reveal>
          <h2 className="text-center text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
            Tautan terkait
          </h2>
        </Reveal>
        <ul className="mt-8 md:mt-10 flex flex-wrap items-center justify-center gap-x-10 gap-y-8 md:gap-x-14">
          {tautan.map((item, index) => (
            <Reveal as="li" key={item.nama} delay={index * 70}>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                title={item.nama}
                className="flex items-center grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition duration-200"
              >
                <img
                  src={item.src}
                  alt={item.nama}
                  className="h-9 md:h-11 w-auto max-w-[9.5rem] object-contain"
                />
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
