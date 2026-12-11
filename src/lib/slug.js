export function slugify(text) {
  return (
    text
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "untitled"
  )
}

export function uniqueSlug(base, taken) {
  let slug = slugify(base)
  let n = 2
  while (taken.includes(slug)) slug = `${slugify(base)}-${n++}`
  return slug
}
