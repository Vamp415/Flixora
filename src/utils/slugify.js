// Generate URL-friendly slug from movie title
export const slugify = (text) => {
  if (!text) return ''
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')           // Replace spaces with -
    .replace(/[^\w-]+/g, '')        // Remove all non-word chars
    .replace(/-+/g, '-')            // Replace multiple - with single -
    .replace(/^-+/, '')             // Trim - from start of text
    .replace(/-+$/, '')             // Trim - from end of text
}

// Parse movie ID and slug from URL path
export const parseMoviePath = (path) => {
  const match = path.match(/^\/movies\/(\d+)-(.+)$/)
  if (!match) return null
  return {
    id: parseInt(match[1], 10),
    slug: match[2]
  }
}
