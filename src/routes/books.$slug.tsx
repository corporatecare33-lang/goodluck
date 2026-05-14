import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useCart, bdt } from "@/lib/cart";
import { ShoppingCart, Heart, Share2, Truck, Headphones, Award, Check, X, BookOpen, Star, Package, Calendar, FileText, Hash, User } from "lucide-react";
import { useState } from "react";
import { BookCard } from "@/components/BookCard";

export const Route = createFileRoute("/books/$slug")({
  component: BookDetail,
});

function BookDetail() {
  const { slug } = Route.useParams();
  const { add } = useCart();
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [readingOpen, setReadingOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"summary" | "spec" | "author">("summary");

  const { data: book, isLoading } = useQuery({
    queryKey: ["book", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("books").select("*, authors(name_bn,bio), publishers(name_bn), categories(name_bn)").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data as any;
    },
  });

  const { data: related } = useQuery({
    queryKey: ["related", book?.category_id],
    enabled: !!book?.category_id,
    queryFn: async () => {
      const { data } = await supabase.from("books").select("id,slug,title_bn,cover_url,original_price,sale_price,type,authors(name_bn)").eq("category_id", book.category_id).neq("id", book.id).limit(6);
      return (data || []) as any[];
    },
  });

  if (isLoading) return <div className="container mx-auto py-10">লোড হচ্ছে...</div>;
  if (!book) return <div className="container mx-auto py-10">বইটি পাওয়া যায়নি।</div>;

  const discount = Math.round(((book.original_price - book.sale_price) / book.original_price) * 100);

  const handleAdd = () => {
    add({ id: book.id, slug: book.slug, title_bn: book.title_bn, cover_url: book.cover_url, unit_price: book.sale_price, original_price: book.original_price, type: book.type });
    setShowModal(true);
  };

  const handleBuyNow = () => {
    add({ id: book.id, slug: book.slug, title_bn: book.title_bn, cover_url: book.cover_url, unit_price: book.sale_price, original_price: book.original_price, type: book.type });
    navigate({ to: "/checkout" });
  };

  return (
    <div className="container mx-auto px-3 py-6">
      <nav className="text-xs text-muted-foreground mb-4">
        <Link to="/" className="hover:text-primary">হোম</Link> / <Link to="/books" className="hover:text-primary">বই</Link> / <span>{book.title_bn}</span>
      </nav>

      <div className="grid lg:grid-cols-12 gap-6">
        {/* Cover */}
        <div className="lg:col-span-3">
          <div className="relative bg-white border rounded-lg p-4">
            {book.cover_url ? <img src={book.cover_url} alt={book.title_bn} className="w-full" /> : <div className="aspect-[3/4] bg-muted" />}
            {discount > 0 && <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-sm font-bold px-2 py-1 rounded">{discount}% OFF</span>}
          </div>
          <button onClick={() => setReadingOpen(true)} className="mt-3 w-full border-2 border-secondary text-secondary font-semibold py-2 rounded hover:bg-secondary hover:text-secondary-foreground transition flex items-center justify-center gap-2">
            <BookOpen className="h-4 w-4" /> একটু পড়ে দেখুন
          </button>
        </div>

        {/* Center info */}
        <div className="lg:col-span-6">
          <h1 className="text-2xl md:text-3xl font-bold">{book.title_bn}</h1>
          {book.subtitle_bn && <p className="text-muted-foreground mt-1">{book.subtitle_bn}</p>}
          {book.authors?.name_bn && <p className="mt-2 text-sm">লেখক: <span className="text-secondary font-medium">{book.authors.name_bn}</span></p>}
          {book.publishers?.name_bn && <p className="text-sm text-muted-foreground">প্রকাশনী: {book.publishers.name_bn}</p>}
          {book.categories?.name_bn && <p className="text-sm text-muted-foreground">বিষয়: {book.categories.name_bn}</p>}

          <div className="mt-3 flex items-center gap-3 text-sm">
            <div className="flex items-center gap-1">
              {[1,2,3,4,5].map((i) => (
                <Star key={i} className={`h-4 w-4 ${i <= Math.round(Number(book.rating) || 0) ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground"}`} />
              ))}
              <span className="ml-1 font-medium">{Number(book.rating || 0).toFixed(1)}</span>
            </div>
            <span className="text-muted-foreground">({book.review_count || 0} রিভিউ)</span>
            <span className={`px-2 py-0.5 rounded text-xs font-semibold ${book.stock > 0 ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
              {book.stock > 0 ? `স্টকে আছে (${book.stock})` : "স্টকে নেই"}
            </span>
            {book.is_bestseller && <span className="bg-orange-100 text-orange-700 text-xs font-semibold px-2 py-0.5 rounded">বেস্টসেলার</span>}
            {book.is_new && <span className="bg-blue-100 text-blue-700 text-xs font-semibold px-2 py-0.5 rounded">নতুন</span>}
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-3xl text-primary font-bold">{bdt(book.sale_price)}</span>
            {book.original_price > book.sale_price && <span className="text-lg text-muted-foreground line-through">{bdt(book.original_price)}</span>}
            {discount > 0 && <span className="bg-primary/10 text-primary text-sm font-bold px-2 py-0.5 rounded">{discount}% সাশ্রয়</span>}
          </div>

          <div className="mt-4 bg-yellow-50 border border-yellow-200 text-sm p-3 rounded">
            🎁 অর্ডার করলে সাথে পাবেন ফ্রি বুকমার্ক ও বিশেষ উপহার!
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={handleAdd} className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 rounded flex items-center gap-2">
              <ShoppingCart className="h-5 w-5" /> Add to Cart
            </button>
            <button onClick={handleBuyNow} className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold px-8 py-3 rounded flex items-center gap-2">
              এখনই কিনুন
            </button>
            <button className="border-2 border-border hover:border-primary p-3 rounded"><Heart className="h-5 w-5" /></button>
            <button className="border-2 border-border hover:border-primary p-3 rounded"><Share2 className="h-5 w-5" /></button>
          </div>

          <div className="mt-8 grid sm:grid-cols-3 gap-3">
            <div className="border rounded-lg p-3 flex items-center gap-2"><Truck className="h-6 w-6 text-secondary" /><div className="text-xs"><div className="font-semibold">হোম ডেলিভারি</div><div className="text-muted-foreground">সারা বাংলাদেশে</div></div></div>
            <div className="border rounded-lg p-3 flex items-center gap-2"><Headphones className="h-6 w-6 text-secondary" /><div className="text-xs"><div className="font-semibold">২৪/৭ সাপোর্ট</div><div className="text-muted-foreground">হটলাইন 16297</div></div></div>
            <div className="border rounded-lg p-3 flex items-center gap-2"><Award className="h-6 w-6 text-secondary" /><div className="text-xs"><div className="font-semibold">পয়েন্টস</div><div className="text-muted-foreground">প্রতি কেনাকাটায়</div></div></div>
          </div>

          <div className="mt-8">
            <div className="border-b flex gap-6">
              <button onClick={() => setActiveTab("summary")} className={`py-2 border-b-2 transition ${activeTab === "summary" ? "border-primary font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>সারসংক্ষেপ</button>
              <button onClick={() => setActiveTab("spec")} className={`py-2 border-b-2 transition ${activeTab === "spec" ? "border-primary font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>স্পেসিফিকেশন</button>
              <button onClick={() => setActiveTab("author")} className={`py-2 border-b-2 transition ${activeTab === "author" ? "border-primary font-semibold text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>লেখক পরিচিতি</button>
            </div>

            {activeTab === "summary" && (
              <div className="py-4 text-sm leading-relaxed whitespace-pre-line">
                <p className="text-muted-foreground">
                  {book.description_md || "এই বইটি একটি দারুণ সংগ্রহ। বিস্তারিত বিবরণ শীঘ্রই যোগ হবে।"}
                </p>
                {book.highlights && book.highlights.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-semibold text-foreground mb-2">মূল বৈশিষ্ট্য:</h4>
                    <ul className="space-y-1">
                      {book.highlights.map((h: string, i: number) => (
                        <li key={i} className="flex gap-2"><Check className="h-4 w-4 text-primary mt-0.5 shrink-0" /><span>{h}</span></li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}

            {activeTab === "spec" && (
              <div className="py-4 text-sm">
                <table className="w-full">
                  <tbody className="divide-y">
                    <tr><td className="py-2 text-muted-foreground flex items-center gap-2 w-1/3"><BookOpen className="h-4 w-4" /> শিরোনাম</td><td className="py-2 font-medium">{book.title_bn}</td></tr>
                    {book.authors?.name_bn && <tr><td className="py-2 text-muted-foreground flex items-center gap-2"><User className="h-4 w-4" /> লেখক</td><td className="py-2 font-medium">{book.authors.name_bn}</td></tr>}
                    {book.publishers?.name_bn && <tr><td className="py-2 text-muted-foreground flex items-center gap-2"><Package className="h-4 w-4" /> প্রকাশনী</td><td className="py-2 font-medium">{book.publishers.name_bn}</td></tr>}
                    {book.categories?.name_bn && <tr><td className="py-2 text-muted-foreground flex items-center gap-2"><Hash className="h-4 w-4" /> বিষয়</td><td className="py-2 font-medium">{book.categories.name_bn}</td></tr>}
                    {book.isbn && <tr><td className="py-2 text-muted-foreground flex items-center gap-2"><Hash className="h-4 w-4" /> ISBN</td><td className="py-2 font-medium">{book.isbn}</td></tr>}
                    {book.page_count && <tr><td className="py-2 text-muted-foreground flex items-center gap-2"><FileText className="h-4 w-4" /> পৃষ্ঠা সংখ্যা</td><td className="py-2 font-medium">{book.page_count}</td></tr>}
                    <tr><td className="py-2 text-muted-foreground flex items-center gap-2"><BookOpen className="h-4 w-4" /> ধরন</td><td className="py-2 font-medium">{book.type === "pdf" ? "ডিজিটাল PDF" : "মুদ্রিত বই"}</td></tr>
                    <tr><td className="py-2 text-muted-foreground flex items-center gap-2"><Package className="h-4 w-4" /> স্টক</td><td className="py-2 font-medium">{book.stock > 0 ? `${book.stock} কপি` : "স্টকে নেই"}</td></tr>
                    <tr><td className="py-2 text-muted-foreground flex items-center gap-2"><Calendar className="h-4 w-4" /> প্রকাশকাল</td><td className="py-2 font-medium">{new Date(book.created_at).toLocaleDateString("bn-BD")}</td></tr>
                    <tr><td className="py-2 text-muted-foreground">ভাষা</td><td className="py-2 font-medium">বাংলা</td></tr>
                    <tr><td className="py-2 text-muted-foreground">কভার</td><td className="py-2 font-medium">পেপারব্যাক</td></tr>
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === "author" && (
              <div className="py-4 text-sm">
                {book.authors ? (
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                      <User className="h-10 w-10 text-secondary" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-bold text-base text-foreground">{book.authors.name_bn}</h4>
                      <p className="text-xs text-muted-foreground mt-1">লেখক ও সাহিত্যিক</p>
                      <p className="mt-3 text-muted-foreground leading-relaxed whitespace-pre-line">
                        {book.authors.bio || `${book.authors.name_bn} একজন প্রতিভাবান লেখক যিনি বাংলা সাহিত্য ও শিক্ষাক্ষেত্রে উল্লেখযোগ্য অবদান রেখেছেন। তাঁর লেখনীতে পাঠকেরা পেয়ে থাকেন গভীর চিন্তা ও সহজবোধ্য ভাষার অপূর্ব সমন্বয়।`}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-muted-foreground">লেখকের তথ্য পাওয়া যায়নি।</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="lg:col-span-3">
          <div className="border rounded-lg p-4">
            <h3 className="font-bold mb-3 text-sm">এ জাতীয় আরো বই</h3>
            <div className="space-y-3">
              {related?.slice(0, 4).map((r) => (
                <Link key={r.id} to="/books/$slug" params={{ slug: r.slug }} className="flex gap-2 hover:bg-muted p-1 rounded">
                  {r.cover_url && <img src={r.cover_url} alt="" className="w-12 h-16 object-cover rounded" />}
                  <div className="text-xs">
                    <div className="font-medium line-clamp-2">{r.title_bn}</div>
                    <div className="text-primary font-bold mt-1">{bdt(r.sale_price)}</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Related grid */}
      {related && related.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-bold border-l-4 border-primary pl-3 mb-4">পাঠকেরা একত্রে কিনে থাকেন</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            {related.map((r) => <BookCard key={r.id} book={r} />)}
          </div>
        </section>
      )}

      {/* Added modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-lg max-w-md w-full p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center"><Check className="h-8 w-8 text-green-600" /></div>
            <h3 className="text-xl font-bold mt-4">কার্টে যোগ হয়েছে!</h3>
            <p className="text-sm text-muted-foreground mt-2">{book.title_bn}</p>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 border-2 border-secondary text-secondary font-semibold py-2 rounded">আরও কিনুন</button>
              <Link to="/cart" className="flex-1 bg-primary text-primary-foreground font-semibold py-2 rounded text-center">কার্টে যান</Link>
            </div>
          </div>
        </div>
      )}

      {/* Reading mode */}
      {readingOpen && (
        <div className="fixed inset-0 bg-black/80 z-50 flex flex-col" onClick={() => setReadingOpen(false)}>
          <div className="flex items-center justify-between p-3 text-white" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              <span className="font-semibold">{book.title_bn} — Reading Mode</span>
            </div>
            <button onClick={() => setReadingOpen(false)} className="hover:text-primary"><X className="h-6 w-6" /></button>
          </div>
          <div className="flex-1 overflow-auto bg-white mx-auto w-full max-w-3xl my-2 rounded shadow-lg" onClick={(e) => e.stopPropagation()}>
            {book.sample_pdf_url ? (
              <iframe src={book.sample_pdf_url} className="w-full h-full min-h-[80vh]" title="Sample" />
            ) : (
              <div className="p-10 prose max-w-none">
                <h2 className="text-center">{book.title_bn}</h2>
                <p className="text-center text-muted-foreground text-sm">নমুনা পাঠ</p>
                <hr />
                <p className="leading-loose text-justify whitespace-pre-line">
                  {book.description_md || "এই বইটির নমুনা পাঠ এখনো যোগ হয়নি। সম্পূর্ণ বইটি কিনে পড়ুন।"}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
