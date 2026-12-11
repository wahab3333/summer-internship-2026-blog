export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "untitled"
  )
}

export function uniqueSlug(base: string, taken: string[]): string {
  let slug = slugify(base)
  let n = 2
  while (taken.includes(slug)) slug = `${slugify(base)}-${n++}`
  return slug
}
