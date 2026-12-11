export function AdminKosong({ judul, deskripsi }) {
  return (
    <div className="border border-dashed border-border bg-background px-6 py-16 text-center">
      <p className="font-serif text-xl text-foreground">{judul}</p>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
        {deskripsi}
      </p>
    </div>
  )
}
