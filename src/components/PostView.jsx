import { useAtomValue, useSetAtom } from "jotai"
import { Link, Navigate, useNavigate, useParams } from "react-router"
import { deletePostAtom, postsAtom } from "@/store/posts"

export function PostView() {
  const { slug } = useParams()
  const post = useAtomValue(postsAtom).find((p) => p.slug === slug)
  const remove = useSetAtom(deletePostAtom)
  const navigate = useNavigate()

  if (!post) return <Navigate to="/posts" replace />

  return (
    <article>
      <Link to="/posts" className="text-sm text-stone-500 hover:underline">← All posts</Link>
      <h1 className="mt-4 text-4xl font-bold">{post.title}</h1>
      <p className="mt-2 text-sm text-stone-500">
        {post.author} · updated {new Date(post.updatedAt).toLocaleString()}
      </p>
      <div className="post-body mt-6" dangerouslySetInnerHTML={{ __html: post.html }} />
      <div className="mt-8 flex gap-3">
        <Link to={`/posts/${post.slug}/edit`} className="rounded-lg border px-4 py-2 dark:border-stone-700">
          Edit
        </Link>
        <button
          onClick={() => {
            if (confirm(`Delete "${post.title}"?`)) {
              remove(post.slug)
              navigate("/posts")
            }
          }}
          className="rounded-lg border border-red-300 px-4 py-2 text-red-600 dark:border-red-900"
        >
          Delete
        </button>
      </div>
    </article>
  )
}
