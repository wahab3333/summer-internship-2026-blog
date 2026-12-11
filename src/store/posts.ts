import { atom } from "jotai"
import { atomWithStorage } from "jotai/utils"
import { uniqueSlug } from "@/lib/slug"

export type Post = {
  slug: string
  title: string
  author: string
  tags: string[]
  html: string
  createdAt: number
  updatedAt: number
}

const seed: Post[] = [
  {
    slug: "welcome-to-inkwell",
    title: "Welcome to Inkwell",
    author: "Inkwell Team",
    tags: ["intro"],
    html: "<h2>Hello!</h2><p>Inkwell is a tiny CMS. Create, edit and delete posts; everything is saved in your browser.</p>",
    createdAt: Date.now(),
    updatedAt: Date.now(),
  },
]

export const postsAtom = atomWithStorage<Post[]>("inkwell.posts", seed)

export const savePostAtom = atom(
  null,
  (get, set, input: { slug?: string; title: string; author: string; tags: string[]; html: string }) => {
    const posts = get(postsAtom)
    const now = Date.now()
    if (input.slug) {
      set(
        postsAtom,
        posts.map((p) => (p.slug === input.slug ? { ...p, ...input, slug: p.slug, updatedAt: now } : p))
      )
      return input.slug
    }
    const slug = uniqueSlug(input.title, posts.map((p) => p.slug))
    set(postsAtom, [{ ...input, slug, createdAt: now, updatedAt: now }, ...posts])
    return slug
  }
)

export const deletePostAtom = atom(null, (get, set, slug: string) => {
  set(postsAtom, get(postsAtom).filter((p) => p.slug !== slug))
})
