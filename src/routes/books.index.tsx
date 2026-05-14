import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { BookCard } from "@/components/BookCard";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";

export const Route = createFileRoute("/books/")({
  head: () => ({ meta: [{ title: "সব বই — Goodluck Publications" }] }),
  component: BooksPage,
  validateSearch: (s: Record<string, unknown>) => ({
    q: (s.q as string) || "",
    cat: (s.cat as string) || "",
    tag: (s.tag as string) || "",
  }),
});

type SortKey = "default" | "bestseller" | "new" | "price_asc" | "price_desc" | "discount_asc" | "discount_desc";

function BooksPage() {
  const { q, cat } = Route.useSearch();
  const navigate = useNavigate({ from: "/books" });

  const [ebookOnly, setEbookOnly] = useState(false);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState<SortKey>("default");
  const [authorQuery, setAuthorQuery] = useState("");
  const [selectedAuthors, setSelectedAuthors] = useState<string[]>([]);

  const { data: categories } = useQuery({
    queryKey: ["all-cats"],
    queryFn: async () => {
      const { data } = await supabase.from("categories").select("id,slug,name_bn").order("sort_order");
      return (data || []) as { id: string; slug: string; name_bn: string }[];
    },
  });

  const activeCat = useMemo(() => categories?.find((c) => c.slug === cat), [categories, cat]);

  const { data: books, isLoading } = useQuery({
    queryKey: ["books-list", q, activeCat?.id, ebookOnly, inStockOnly, sort, selectedAuthors],
    queryFn: async () => {
      let qb = supabase
        .from("books")
        .select("id,slug,title_bn,cover_url,original_price,sale_price,type,is_bestseller,is_new,stock,author_id,authors(name_bn)");
      if (q) qb = qb.ilike("title_bn", `%${q}%`);
      if (activeCat?.id) qb = qb.eq("category_id", activeCat.id);
      if (ebookOnly) qb = qb.eq("type", "pdf");
      if (inStockOnly) qb = qb.gt("stock", 0);
      if (selectedAuthors.length) qb = qb.in("author_id", selectedAuthors);

      if (sort === "bestseller") qb = qb.eq("is_bestseller", true);
      if (sort === "new") qb = qb.eq("is_new", true);
      if (sort === "price_asc") qb = qb.order("sale_price", { ascending: true });
      if (sort === "price_desc") qb = qb.order("sale_price", { ascending: false });

      const { data, error } = await qb.limit(60);
      if (error) throw error;
      let rows = (data || []) as any[];
      if (sort === "discount_asc" || sort === "discount_desc") {
        rows = rows
          .map((b) => ({
            ...b,
            _disc: b.original_price > 0 ? (b.original_price - b.sale_price) / b.original_price : 0,
          }))
          .sort((a, b) => (sort === "discount_asc" ? a._disc - b._disc : b._disc - a._disc));
      }
      return rows;
    },
  });

  const { data: authors } = useQuery({
    queryKey: ["all-authors"],
    queryFn: async () => {
      const { data } = await supabase.from("authors").select("id,name_bn").order("name_bn").limit(200);
      return (data || []) as { id: string; name_bn: string }[];
    },
  });

  const filteredAuthors = useMemo(
    () => (authors || []).filter((a) => !authorQuery || a.name_bn.includes(authorQuery)),
    [authors, authorQuery]
  );

  const toggleAuthor = (id: string) =>
    setSelectedAuthors((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const heading = activeCat?.name_bn || "সব বই";

  return (
    <div className="container mx-auto px-3 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-5">
        {/* Sidebar */}
        <aside className="space-y-4">
          {/* Categories */}
          <div className="bg-white border rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b font-bold text-sm">Shop by Categories</div>
            <ul className="max-h-72 overflow-y-auto py-1 text-sm">
              <li>
                <button
                  onClick={() => navigate({ search: (p: any) => ({ ...p, cat: "" }) })}
                  className={`w-full text-left px-4 py-1.5 hover:bg-muted ${!cat ? "text-primary font-semibold" : ""}`}
                >
                  All Categories
                </button>
              </li>
              {categories?.map((c) => (
                <li key={c.id}>
                  <button
                    onClick={() => navigate({ search: (p: any) => ({ ...p, cat: c.slug }) })}
                    className={`w-full text-left px-4 py-1.5 hover:bg-muted flex items-center gap-2 ${cat === c.slug ? "text-primary font-semibold" : ""}`}
                  >
                    <span className={`inline-block w-3 h-3 rounded-full border ${cat === c.slug ? "bg-primary border-primary" : "border-muted-foreground/40"}`} />
                    {c.name_bn}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick filters */}
          <div className="bg-white border rounded-lg divide-y text-sm">
            <label className="flex items-center gap-2 px-4 py-3 cursor-pointer">
              <input type="checkbox" checked={ebookOnly} onChange={(e) => setEbookOnly(e.target.checked)} />
              eBook
            </label>
            <label className="flex items-center gap-2 px-4 py-3 cursor-pointer">
              <input type="checkbox" checked={inStockOnly} onChange={(e) => setInStockOnly(e.target.checked)} />
              In Stock
            </label>
          </div>

          {/* Sort */}
          <div className="bg-white border rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b flex items-center justify-between">
              <span className="font-bold text-sm">Sort</span>
              <button onClick={() => setSort("default")} className="text-xs text-primary hover:underline">Reset Sort</button>
            </div>
            <ul className="py-1 text-sm">
              {([
                ["bestseller", "Best Seller"],
                ["new", "New Released"],
                ["price_asc", "Price - Low to High"],
                ["price_desc", "Price - High to Low"],
                ["discount_asc", "Discount - Low to High"],
                ["discount_desc", "Discount - High to Low"],
              ] as [SortKey, string][]).map(([key, label]) => (
                <li key={key}>
                  <label className="flex items-center gap-2 px-4 py-1.5 cursor-pointer hover:bg-muted">
                    <input
                      type="radio"
                      name="sort"
                      checked={sort === key}
                      onChange={() => setSort(key)}
                    />
                    {label}
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Authors */}
          <div className="bg-white border rounded-lg overflow-hidden">
            <div className="px-4 py-3 border-b flex items-center justify-between">
              <span className="font-bold text-sm">Filter</span>
              <button onClick={() => { setSelectedAuthors([]); setAuthorQuery(""); }} className="text-xs text-primary hover:underline">Reset Filter</button>
            </div>
            <div className="px-4 py-3">
              <div className="text-xs font-semibold mb-2">By Authors</div>
              <div className="relative mb-2">
                <Search className="h-3.5 w-3.5 absolute left-2 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={authorQuery}
                  onChange={(e) => setAuthorQuery(e.target.value)}
                  placeholder="Search"
                  className="w-full border rounded pl-7 pr-2 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary/30"
                />
              </div>
              <ul className="max-h-48 overflow-y-auto space-y-1 text-xs">
                {filteredAuthors.slice(0, 50).map((a) => (
                  <li key={a.id}>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedAuthors.includes(a.id)}
                        onChange={() => toggleAuthor(a.id)}
                      />
                      {a.name_bn}
                    </label>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>

        {/* Main */}
        <main>
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <h1 className="text-xl font-bold border-l-4 border-primary pl-3">
              {heading} {q && `— "${q}"`}
            </h1>
            <Link to="/books" search={{ q: "", cat: "", tag: "" }} className="text-xs text-primary hover:underline">
              View All
            </Link>
          </div>

          {isLoading ? (
            <div>লোড হচ্ছে...</div>
          ) : (
            <div className="bg-white border rounded-lg p-4">
              {books?.length ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
                  {books.map((b) => <BookCard key={b.id} book={b} />)}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-12">কোনো বই পাওয়া যায়নি।</p>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
