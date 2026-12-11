import { atom } from "jotai"
import { atomWithStorage } from "jotai/utils"
import { uniqueSlug } from "@/lib/slug"

const seed = [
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

export const postsAtom = atomWithStorage("inkwell.posts", seed)

export const savePostAtom = atom(
  null,
  (get, set, input) => {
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

export const deletePostAtom = atom(null, (get, set, slug) => {
  set(postsAtom, get(postsAtom).filter((p) => p.slug !== slug))
})
