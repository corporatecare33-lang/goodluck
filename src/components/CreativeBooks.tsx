import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { bdt } from "@/lib/cart";
import { getBookCoverUrl } from "@/lib/book-cover";
import banner1 from "@/assets/banner-nonfiction.webp";
import banner2 from "@/assets/banner-kids-eid.webp";

export function CreativeBooks() {
  const { data: books } = useQuery({
    queryKey: ["creative-books"],
    queryFn: async () => {
      const { data } = await supabase
        .from("books")
        .select("id,slug,title_bn,cover_url,sale_price")
        .order("created_at", { ascending: false })
        .limit(6);
      return (data || []) as any[];
    },
  });

  return (
    <section className="bg-[#0a1733] py-8">
      <div className="container mx-auto px-3">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-white text-2xl md:text-3xl font-bold">Creative Books</h2>
          <Link to="/books" className="bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold px-5 py-2 rounded-full transition">
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          <Link to="/books" className="block rounded-xl overflow-hidden hover:opacity-95 transition">
            <img src={banner1} alt="নন-ফিকশন বইয়ে ৬০% ছাড়" className="w-full h-auto" />
          </Link>
          <Link to="/books" className="block rounded-xl overflow-hidden hover:opacity-95 transition">
            <img src={banner2} alt="ছোটদের ঈদ উৎসব ২৬" className="w-full h-auto" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {books?.map((b) => (
            <Link
              to="/books/$slug"
              params={{ slug: b.slug }}
              key={b.id}
              className="bg-white rounded-lg overflow-hidden flex flex-col hover:shadow-xl transition"
            >
              <div className="aspect-[3/4] w-full bg-muted overflow-hidden">
                <img
                  src={getBookCoverUrl(b.slug, b.cover_url)}
                  alt={b.title_bn}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-3 text-center">
                <div className="text-sm font-semibold text-foreground line-clamp-2 min-h-[2.5rem]">{b.title_bn}</div>
                <div className="text-sm text-muted-foreground mt-2">{bdt(b.sale_price)}</div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
