import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { bdt } from "@/lib/cart";
import { getBookCoverUrl } from "@/lib/book-cover";

type Book = {
  id: string;
  slug: string;
  title_bn: string;
  cover_url: string | null;
  original_price: number;
  sale_price: number;
  type: "print" | "pdf";
};

export function RecentlySold() {
  const scrollerRef = useRef<HTMLDivElement>(null);

  const { data: books } = useQuery({
    queryKey: ["recently-sold"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("books")
        .select("id,slug,title_bn,cover_url,original_price,sale_price,type")
        .order("created_at", { ascending: false })
        .limit(14);
      if (error) throw error;
      return data as Book[];
    },
  });

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  if (!books?.length) return null;

  return (
    <section className="container mx-auto px-3 py-8">
      <div
        className="relative rounded-xl border bg-[#fefaf0] p-4 md:p-6"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(0,0,0,0.05) 1px, transparent 0)",
          backgroundSize: "18px 18px",
        }}
      >
        <h2 className="text-lg md:text-xl font-bold mb-4">Recently Sold Products</h2>

        <button
          onClick={() => scrollBy(-1)}
          aria-label="Previous"
          className="absolute left-1 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full bg-white shadow-md border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          onClick={() => scrollBy(1)}
          aria-label="Next"
          className="absolute right-1 top-1/2 -translate-y-1/2 z-10 h-9 w-9 rounded-full bg-white shadow-md border flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        <div
          ref={scrollerRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-2 px-6 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: "none" }}
        >
          {books.map((b) => {
            const discount = Math.max(
              0,
              Math.round(((b.original_price - b.sale_price) / b.original_price) * 100)
            );
            const to = b.type === "pdf" ? "/pdf/$slug" : "/books/$slug";
            return (
              <Link
                key={b.id}
                to={to as any}
                params={{ slug: b.slug } as any}
                className="snap-start shrink-0 w-[150px] md:w-[170px] group text-center"
              >
                <div className="relative aspect-[3/4] bg-white rounded-md overflow-hidden border">
                  <img
                    src={getBookCoverUrl(b.slug, b.cover_url)}
                    alt={b.title_bn}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition"
                  />
                  {discount > 0 && (
                    <span className="absolute top-1.5 left-1.5 bg-yellow-400 text-[10px] font-bold text-black rounded-full h-10 w-10 flex flex-col items-center justify-center leading-tight shadow">
                      <span>{discount}%</span>
                      <span>OFF</span>
                    </span>
                  )}
                </div>
                <h3 className="text-xs font-semibold mt-2 line-clamp-1 group-hover:text-primary">
                  {b.title_bn}
                </h3>
                <div className="flex items-center justify-center gap-0.5 mt-1 text-yellow-500">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                  <span className="text-[10px] text-muted-foreground ml-1">
                    ({Math.floor(Math.random() * 80) + 10})
                  </span>
                </div>
                <div className="mt-1 text-xs">
                  {b.original_price > b.sale_price && (
                    <span className="text-muted-foreground line-through mr-1">
                      TK. {b.original_price}
                    </span>
                  )}
                  <span className="font-bold">TK. {b.sale_price}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
