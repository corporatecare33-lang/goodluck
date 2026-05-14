import { Link } from "@tanstack/react-router";
import { bdt } from "@/lib/cart";
import { getBookCoverUrl } from "@/lib/book-cover";

export type BookCardData = {
  id: string;
  slug: string;
  title_bn: string;
  cover_url: string | null;
  original_price: number;
  sale_price: number;
  type: "print" | "pdf";
  authors?: { name_bn: string } | null;
};

export function BookCard({ book }: { book: BookCardData }) {
  const discount = Math.max(0, Math.round(((book.original_price - book.sale_price) / book.original_price) * 100));
  const to = book.type === "pdf" ? "/pdf/$slug" : "/books/$slug";
  const coverSrc = getBookCoverUrl(book.slug, book.cover_url);

  return (
    <Link to={to as any} params={{ slug: book.slug } as any} className="group block bg-white rounded-lg border hover:shadow-lg transition overflow-hidden">
      <div className="relative aspect-[3/4] bg-muted overflow-hidden">
        <img src={coverSrc} alt={book.title_bn} className="w-full h-full object-cover group-hover:scale-105 transition" loading="lazy" />
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
            {discount}% OFF
          </span>
        )}
        {book.type === "pdf" && (
          <span className="absolute top-2 right-2 bg-secondary text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded">PDF</span>
        )}
      </div>
      <div className="p-3">
        <h3 className="text-sm font-semibold line-clamp-2 min-h-[2.5rem] group-hover:text-primary">{book.title_bn}</h3>
        {book.authors?.name_bn && <p className="text-xs text-muted-foreground mt-1">{book.authors.name_bn}</p>}
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-primary font-bold">{bdt(book.sale_price)}</span>
          {book.original_price > book.sale_price && (
            <span className="text-xs text-muted-foreground line-through">{bdt(book.original_price)}</span>
          )}
        </div>
      </div>
    </Link>
  );
}
