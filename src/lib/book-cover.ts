export function getBookCoverUrl(slug: string, coverUrl?: string | null) {
  return `/book-covers/${slug}.png`;
}
