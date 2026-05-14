import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useCart, bdt } from "@/lib/cart";
import { ShoppingCart, Download, Check } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/pdf/$slug")({
  component: PdfDetail,
});

function PdfDetail() {
  const { slug } = Route.useParams();
  const { add } = useCart();
  const [showModal, setShowModal] = useState(false);

  const { data: book, isLoading } = useQuery({
    queryKey: ["pdf", slug],
    queryFn: async () => {
      const { data, error } = await supabase.from("books").select("*, authors(name_bn), publishers(name_bn), categories(name_bn)").eq("slug", slug).maybeSingle();
      if (error) throw error;
      return data as any;
    },
  });

  if (isLoading) return <div className="container mx-auto py-10">লোড হচ্ছে...</div>;
  if (!book) return <div className="container mx-auto py-10">পাওয়া যায়নি।</div>;

  const handleAdd = () => {
    add({ id: book.id, slug: book.slug, title_bn: book.title_bn, cover_url: book.cover_url, unit_price: book.sale_price, original_price: book.original_price, type: book.type });
    setShowModal(true);
  };

  return (
    <div className="container mx-auto px-3 py-6 grid md:grid-cols-3 gap-8">
      <div>
        <div className="bg-white border rounded-lg p-4 relative">
          {book.cover_url ? <img src={book.cover_url} alt="" className="w-full" /> : <div className="aspect-[3/4] bg-muted" />}
          <span className="absolute top-3 right-3 bg-secondary text-secondary-foreground text-xs font-bold px-2 py-1 rounded">PDF</span>
        </div>
      </div>
      <div className="md:col-span-2">
        <span className="inline-block bg-secondary/10 text-secondary text-xs font-bold px-2 py-0.5 rounded">ডাউনলোডেবল PDF</span>
        <h1 className="text-3xl font-bold mt-2">{book.title_bn}</h1>
        {book.authors?.name_bn && <p className="mt-2 text-secondary">{book.authors.name_bn}</p>}
        <div className="mt-4 flex items-baseline gap-3">
          <span className="text-3xl text-primary font-bold">{bdt(book.sale_price)}</span>
          {book.original_price > book.sale_price && <span className="text-lg text-muted-foreground line-through">{bdt(book.original_price)}</span>}
        </div>
        <p className="mt-4 text-muted-foreground text-sm whitespace-pre-line">{book.description_md}</p>
        <div className="mt-6 flex gap-3">
          <button onClick={handleAdd} className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-3 rounded flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" /> কার্টে যোগ করুন
          </button>
          <button className="border-2 border-secondary text-secondary font-semibold px-6 py-3 rounded flex items-center gap-2">
            <Download className="h-5 w-5" /> নমুনা দেখুন
          </button>
        </div>
      </div>
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={() => setShowModal(false)}>
          <div className="bg-white rounded-lg max-w-md w-full p-6 text-center" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center"><Check className="h-8 w-8 text-green-600" /></div>
            <h3 className="text-xl font-bold mt-4">কার্টে যোগ হয়েছে!</h3>
            <div className="flex gap-3 mt-6">
              <button onClick={() => setShowModal(false)} className="flex-1 border-2 border-secondary text-secondary font-semibold py-2 rounded">আরও কিনুন</button>
              <Link to="/cart" className="flex-1 bg-primary text-primary-foreground font-semibold py-2 rounded text-center">কার্টে যান</Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
