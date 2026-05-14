import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { Crown, Star } from "lucide-react";
import { getBookCoverUrl } from "@/lib/book-cover";

type Cat = {
  slug: string;
  title: string;
  bg: string;
  header: string;
  tabActive: string;
};

const CATEGORIES: Cat[] = [
  { slug: "novel", title: "ফিকশন বই", bg: "bg-blue-50", header: "bg-blue-100", tabActive: "bg-blue-200" },
  { slug: "academic", title: "নন ফিকশন বই", bg: "bg-purple-50", header: "bg-purple-100", tabActive: "bg-purple-200" },
  { slug: "admission", title: "ক্যারিয়ার ও একাডেমিক বই", bg: "bg-green-50", header: "bg-green-100", tabActive: "bg-green-200" },
  { slug: "islamic", title: "ধর্মীয় বই", bg: "bg-cyan-50", header: "bg-cyan-100", tabActive: "bg-cyan-200" },
];

function CategoryCard({ cat }: { cat: Cat }) {
  const { data: books } = useQuery({
    queryKey: ["award", cat.slug],
    queryFn: async () => {
      const { data: c } = await supabase.from("categories").select("id").eq("slug", cat.slug).maybeSingle();
      if (!c) return [];
      const { data } = await supabase
        .from("books")
        .select("id,slug,title_bn,cover_url,rating,review_count,authors(name_bn)")
        .eq("category_id", c.id)
        .order("review_count", { ascending: false })
        .limit(3);
      return (data || []) as any[];
    },
  });

  return (
    <div className={`${cat.bg} rounded-2xl overflow-hidden border`}>
      <div className={`${cat.header} px-4 py-3 text-center`}>
        <h3 className="font-bold text-lg">{cat.title}</h3>
      </div>
      <div className="p-3">
        <div className="grid grid-cols-2 gap-2 mb-3">
          <button className={`${cat.tabActive} rounded-full py-1.5 text-sm font-semibold`}>বই</button>
          <button className="bg-white/70 rounded-full py-1.5 text-sm font-semibold">লেখক</button>
        </div>
        <div className="bg-white rounded-lg px-3 py-2 mb-3 text-sm text-muted-foreground flex items-center justify-between">
          <span>All in {cat.title}</span>
          <span>▾</span>
        </div>
        <div className="space-y-2">
          {books?.map((b, i) => (
            <Link
              to="/books/$slug"
              params={{ slug: b.slug }}
              key={b.id}
              className="bg-white rounded-lg p-2 flex items-center gap-3 hover:shadow-md transition"
            >
              <span className="text-xl font-bold text-muted-foreground w-6 text-center">{i + 1}.</span>
              <img src={getBookCoverUrl(b.slug, b.cover_url)} alt={b.title_bn} className="w-12 h-16 object-cover rounded" loading="lazy" />
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-sm truncate">{b.title_bn}</div>
                <div className="text-xs text-muted-foreground truncate">{b.authors?.name_bn}</div>
                <div className="flex items-center gap-1 mt-0.5">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs">{b.rating} ({b.review_count})</span>
                </div>
              </div>
              <Crown className="h-4 w-4 text-yellow-500" />
            </Link>
          ))}
        </div>
        <Link to="/books" className="block text-center text-blue-600 text-sm font-semibold mt-3 hover:underline">
          See More
        </Link>
      </div>
    </div>
  );
}

export function BestsellerAward() {
  return (
    <section className="container mx-auto px-3 py-8">
      <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 rounded-2xl p-4 md:p-6 border">
        <div className="flex flex-col md:flex-row gap-4 items-start mb-6">
          <div className="flex items-center gap-3 shrink-0">
            <div className="bg-gradient-to-br from-pink-500 to-purple-600 text-white rounded-xl px-4 py-3 text-center font-bold">
              <div className="text-xs">বইমেলা</div>
              <div className="text-lg leading-tight">বেস্টসেলার</div>
              <div className="text-xs">অ্যাওয়ার্ড ২০২৬</div>
            </div>
          </div>
          <p className="text-sm text-foreground/80 leading-relaxed">
            আসসালামু আলাইকুম। ৭ম বারের মতো উদ্বোধিত হয়েছে 'বেস্টসেলার অ্যাওয়ার্ড-২০২৬' লিডারবোর্ড। বিভিন্ন বিভাগের শীর্ষ বইসমূহ এই লিডারবোর্ডের আওতাধীন হবে। ৪টি মূল বিভাগের ৭ জন করে মোট ২৮ জন লেখক এবং ৭টি করে মোট ২৮টি বইয়ের জন্য ২৮টি প্রকাশনা সংস্থা 'বেস্টসেলার অ্যাওয়ার্ড-২০২৬' লাভ করবে।
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((c) => <CategoryCard key={c.slug} cat={c} />)}
        </div>
      </div>
    </section>
  );
}
