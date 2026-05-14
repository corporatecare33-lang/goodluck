import { useState } from "react";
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

const DEFAULT_CATEGORIES: Cat[] = [
  { slug: "novel", title: "ফিকশন বই", bg: "bg-blue-50", header: "bg-blue-100", tabActive: "bg-blue-200" },
  { slug: "academic", title: "নন ফিকশন বই", bg: "bg-purple-50", header: "bg-purple-100", tabActive: "bg-purple-200" },
  { slug: "admission", title: "ক্যারিয়ার ও একাডেমিক বই", bg: "bg-green-50", header: "bg-green-100", tabActive: "bg-green-200" },
  { slug: "islamic", title: "ধর্মীয় বই", bg: "bg-cyan-50", header: "bg-cyan-100", tabActive: "bg-cyan-200" },
];

function CategoryCard({ cat, allCategories }: { cat: Cat; allCategories: { slug: string; name_bn: string }[] }) {
  const [tab, setTab] = useState<"book" | "author">("book");
  const [selectedSlug, setSelectedSlug] = useState(cat.slug);

  const { data: books } = useQuery({
    queryKey: ["topcat-books", selectedSlug],
    queryFn: async () => {
      const { data: c } = await supabase.from("categories").select("id").eq("slug", selectedSlug).maybeSingle();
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

  const { data: authors } = useQuery({
    queryKey: ["topcat-authors", selectedSlug],
    enabled: tab === "author",
    queryFn: async () => {
      const { data: c } = await supabase.from("categories").select("id").eq("slug", selectedSlug).maybeSingle();
      if (!c) return [];
      const { data } = await supabase
        .from("books")
        .select("author_id,authors(name_bn)")
        .eq("category_id", c.id)
        .not("author_id", "is", null);
      const counts = new Map<string, { name: string; count: number }>();
      (data || []).forEach((row: any) => {
        if (!row.author_id || !row.authors?.name_bn) return;
        const cur = counts.get(row.author_id);
        if (cur) cur.count += 1;
        else counts.set(row.author_id, { name: row.authors.name_bn, count: 1 });
      });
      return [...counts.values()].sort((a, b) => b.count - a.count).slice(0, 3);
    },
  });

  return (
    <div className={`${cat.bg} rounded-2xl overflow-hidden border`}>
      <div className={`${cat.header} px-4 py-3 text-center`}>
        <h3 className="font-bold text-lg">{cat.title}</h3>
      </div>
      <div className="p-3">
        <div className="grid grid-cols-2 gap-2 mb-3">
          <button
            onClick={() => setTab("book")}
            className={`${tab === "book" ? cat.tabActive : "bg-white/70"} rounded-full py-1.5 text-sm font-semibold transition`}
          >
            বই
          </button>
          <button
            onClick={() => setTab("author")}
            className={`${tab === "author" ? cat.tabActive : "bg-white/70"} rounded-full py-1.5 text-sm font-semibold transition`}
          >
            লেখক
          </button>
        </div>
        <select
          value={selectedSlug}
          onChange={(e) => setSelectedSlug(e.target.value)}
          className="w-full bg-white rounded-lg px-3 py-2 mb-3 text-sm text-foreground border-0 focus:outline-none focus:ring-2 focus:ring-primary/30"
        >
          {allCategories.map((c) => (
            <option key={c.slug} value={c.slug}>
              All in {c.name_bn}
            </option>
          ))}
        </select>

        {tab === "book" ? (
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
                  <div className="text-xs text-muted-foreground truncate">{b.authors?.name_bn || "—"}</div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs">{b.rating} ({b.review_count})</span>
                  </div>
                </div>
                <Crown className="h-4 w-4 text-yellow-500" />
              </Link>
            ))}
            {books?.length === 0 && <div className="text-xs text-muted-foreground text-center py-4">কোনো বই নেই</div>}
          </div>
        ) : (
          <div className="space-y-2">
            {authors?.map((a, i) => (
              <div key={i} className="bg-white rounded-lg p-3 flex items-center gap-3">
                <span className="text-xl font-bold text-muted-foreground w-6 text-center">{i + 1}.</span>
                <div className="flex-1 min-w-0">
                  <div className="font-semibold text-sm truncate">{a.name}</div>
                  <div className="text-xs text-muted-foreground">{a.count} টি বই</div>
                </div>
                <Crown className="h-4 w-4 text-yellow-500" />
              </div>
            ))}
            {authors?.length === 0 && <div className="text-xs text-muted-foreground text-center py-4">কোনো লেখক নেই</div>}
          </div>
        )}

        <Link
          to="/books"
          search={{ q: "", cat: selectedSlug, tag: "" }}
          className="block text-center text-blue-600 text-sm font-semibold mt-3 hover:underline"
        >
          See More
        </Link>
      </div>
    </div>
  );
}

export function TopByCategory() {
  const { data: allCategories } = useQuery({
    queryKey: ["all-categories"],
    queryFn: async () => {
      const { data } = await supabase.from("categories").select("slug,name_bn").order("sort_order");
      return (data || []) as { slug: string; name_bn: string }[];
    },
  });

  return (
    <section className="container mx-auto px-3 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {DEFAULT_CATEGORIES.map((c) => (
          <CategoryCard key={c.slug} cat={c} allCategories={allCategories || []} />
        ))}
      </div>
    </section>
  );
}
