import { useState } from "react"
import { useAtomValue, useSetAtom } from "jotai"
import { useNavigate, useParams } from "react-router"
import { EditorContent, useEditor } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Placeholder from "@tiptap/extension-placeholder"
import { postsAtom, savePostAtom } from "@/store/posts"
import { userAtom } from "@/store/auth"

const btn = "rounded border px-2 py-1 text-sm dark:border-stone-700"

export function PostEditor() {
  const { slug } = useParams()
  const existing = useAtomValue(postsAtom).find((p) => p.slug === slug)
  const user = useAtomValue(userAtom)!
  const save = useSetAtom(savePostAtom)
  const navigate = useNavigate()

  const [title, setTitle] = useState(existing?.title ?? "")
  const [tags, setTags] = useState(existing?.tags.join(", ") ?? "")

  const editor = useEditor({
    extensions: [StarterKit, Placeholder.configure({ placeholder: "Start writing…" })],
    content: existing?.html ?? "",
    editorProps: { attributes: { class: "prose-editor min-h-64 outline-none" } },
  })

  const onSave = () => {
    if (!title.trim() || !editor) return
    const saved = save({
      slug: existing?.slug,
      title: title.trim(),
      author: existing?.author ?? user,
      tags: tags.split(",").map((t) => t.trim().toLowerCase()).filter(Boolean),
      html: editor.getHTML(),
    })
    navigate(`/posts/${saved}`)
  }

  return (
    <section>
      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Post title"
        className="w-full bg-transparent text-4xl font-bold outline-none"
      />
      <input
        value={tags}
        onChange={(e) => setTags(e.target.value)}
        placeholder="tags, comma separated"
        className="mt-3 w-full bg-transparent text-sm text-stone-500 outline-none"
      />
      {editor && (
        <div className="my-4 flex flex-wrap gap-2">
          <button className={btn} onClick={() => editor.chain().focus().toggleBold().run()}>Bold</button>
          <button className={btn} onClick={() => editor.chain().focus().toggleItalic().run()}>Italic</button>
          <button className={btn} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2</button>
          <button className={btn} onClick={() => editor.chain().focus().toggleBulletList().run()}>List</button>
          <button className={btn} onClick={() => editor.chain().focus().toggleBlockquote().run()}>Quote</button>
          <button className={btn} onClick={() => editor.chain().focus().toggleCodeBlock().run()}>Code</button>
        </div>
      )}
      <div className="rounded-xl border border-stone-200 bg-white p-5 dark:border-stone-800 dark:bg-stone-900">
        <EditorContent editor={editor} />
      </div>
      <button onClick={onSave} className="mt-5 rounded-lg bg-amber-600 px-5 py-2 font-medium text-white hover:bg-amber-700">
        {existing ? "Save changes" : "Publish"}
      </button>
    </section>
  )
}
