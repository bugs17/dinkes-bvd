"use client"

import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Placeholder from "@tiptap/extension-placeholder"
import Link from "@tiptap/extension-link"
import {
  Bold,
  Heading2,
  Heading3,
  Italic,
  Link2,
  List,
  ListOrdered,
  Quote,
  Redo2,
  Strikethrough,
  Undo2,
} from "lucide-react"
import { toastTautan } from "@/components/toast/aksi"
import { cn } from "@/lib/utils"

function Tombol({ aktif, onClick, label, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={Boolean(aktif)}
      onClick={onClick}
      className={cn(
        "inline-flex size-8 items-center justify-center text-foreground hover:bg-muted",
        aktif && "bg-foreground text-background"
      )}
    >
      {children}
    </button>
  )
}

export function EditorNaskah({ nilai, onChange }) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
      }),
      Placeholder.configure({
        placeholder: "Tulis isi berita…",
      }),
      Link.configure({
        openOnClick: false,
        autolink: true,
      }),
    ],
    content: nilai || "",
    editorProps: {
      attributes: {
        class: "editor-naskah-isi",
      },
    },
    onUpdate: ({ editor: instansi }) => {
      onChange(instansi.getHTML())
    },
  })

  const pasangTautan = async () => {
    if (!editor) return
    const sebelumnya = editor.getAttributes("link").href || "https://"
    const url = await toastTautan({ nilaiAwal: sebelumnya })
    if (url === null) return
    if (url === "") {
      editor.chain().focus().unsetLink().run()
      return
    }
    editor.chain().focus().setLink({ href: url }).run()
  }

  return (
    <div className="flex min-h-[28rem] flex-1 flex-col border border-border bg-background">
      <div className="flex flex-wrap gap-0.5 border-b border-border px-1 py-1">
        <Tombol
          label="Cetak tebal"
          aktif={editor?.isActive("bold")}
          onClick={() => editor?.chain().focus().toggleBold().run()}
        >
          <Bold className="h-4 w-4" />
        </Tombol>
        <Tombol
          label="Cetak miring"
          aktif={editor?.isActive("italic")}
          onClick={() => editor?.chain().focus().toggleItalic().run()}
        >
          <Italic className="h-4 w-4" />
        </Tombol>
        <Tombol
          label="Coret"
          aktif={editor?.isActive("strike")}
          onClick={() => editor?.chain().focus().toggleStrike().run()}
        >
          <Strikethrough className="h-4 w-4" />
        </Tombol>
        <Tombol
          label="Judul bagian"
          aktif={editor?.isActive("heading", { level: 2 })}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}
        >
          <Heading2 className="h-4 w-4" />
        </Tombol>
        <Tombol
          label="Subjudul"
          aktif={editor?.isActive("heading", { level: 3 })}
          onClick={() => editor?.chain().focus().toggleHeading({ level: 3 }).run()}
        >
          <Heading3 className="h-4 w-4" />
        </Tombol>
        <Tombol
          label="Daftar poin"
          aktif={editor?.isActive("bulletList")}
          onClick={() => editor?.chain().focus().toggleBulletList().run()}
        >
          <List className="h-4 w-4" />
        </Tombol>
        <Tombol
          label="Daftar bernomor"
          aktif={editor?.isActive("orderedList")}
          onClick={() => editor?.chain().focus().toggleOrderedList().run()}
        >
          <ListOrdered className="h-4 w-4" />
        </Tombol>
        <Tombol
          label="Kutipan"
          aktif={editor?.isActive("blockquote")}
          onClick={() => editor?.chain().focus().toggleBlockquote().run()}
        >
          <Quote className="h-4 w-4" />
        </Tombol>
        <Tombol
          label="Tautan"
          aktif={editor?.isActive("link")}
          onClick={pasangTautan}
        >
          <Link2 className="h-4 w-4" />
        </Tombol>
        <Tombol label="Urungkan" onClick={() => editor?.chain().focus().undo().run()}>
          <Undo2 className="h-4 w-4" />
        </Tombol>
        <Tombol label="Ulangi" onClick={() => editor?.chain().focus().redo().run()}>
          <Redo2 className="h-4 w-4" />
        </Tombol>
      </div>
      <EditorContent editor={editor} className="min-h-0 flex-1" />
    </div>
  )
}
