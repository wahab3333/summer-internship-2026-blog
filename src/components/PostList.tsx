import { useMemo, useState } from "react"
import { useAtomValue } from "jotai"
import { Link } from "react-router"
import { postsAtom } from "@/store/posts"

export function PostList() {
  const posts = useAtomValue(postsAtom)
  const [query, setQuery] = useState("")
  const [tag, setTag] = useState<string | null>(null)

  const tags = useMemo(() => [...new Set(posts.flatMap((p) => p.tags))].sort(), [posts])
  const shown = posts.filter(
    (p) =>
      (!tag || p.tags.includes(tag)) &&
      (p.title + p.author).toLowerCase().includes(query.toLowerCase())
  )

  return (
    <section>
      <div className="mb-6 flex gap-3">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search title or author…"
          className="flex-1 rounded-lg border border-stone-300 bg-transparent px-3 py-2 outline-none focus:border-amber-600 dark:border-stone-700"
        />
        <Link to="/new" className="rounded-lg bg-amber-600 px-4 py-2 font-medium text-white hover:bg-amber-700">
          New post
        </Link>
      </div>

      {tags.length > 0 && (
        <div className="mb-6 flex flex-wrap gap-2 text-sm">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(tag === t ? null : t)}
              className={`rounded-full border px-3 py-0.5 ${
                tag === t ? "border-amber-600 bg-amber-600 text-white" : "border-stone-300 dark:border-stone-700"
              }`}
            >
              #{t}
            </button>
          ))}
        </div>
      )}

      {shown.length === 0 && <p className="text-stone-500">No posts match.</p>}
      <ul className="space-y-4">
        {shown.map((p) => (
          <li key={p.slug}>
            <Link
              to={`/posts/${p.slug}`}
              className="block rounded-2xl border border-stone-200 bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
            >
              <h2 className="text-xl font-semibold">{p.title}</h2>
              <p className="mt-1 text-sm text-stone-500">
                {p.author} · {new Date(p.updatedAt).toLocaleDateString()}
                {p.tags.map((t) => ` · #${t}`)}
              </p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}
