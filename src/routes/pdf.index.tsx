import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { BookCard } from "@/components/BookCard";

export const Route = createFileRoute("/pdf/")({
  head: () => ({ meta: [{ title: "PDF বই — Goodluck Publications" }] }),
  component: PdfPage,
});

function PdfPage() {
  const { data, isLoading } = useQuery({
    queryKey: ["pdf-list"],
    queryFn: async () => {
      const { data, error } = await supabase.from("books").select("id,slug,title_bn,cover_url,original_price,sale_price,type,authors(name_bn)").eq("type", "pdf");
      if (error) throw error;
      return data as any[];
    },
  });

  return (
    <div className="container mx-auto px-3 py-6">
      <div className="bg-secondary text-secondary-foreground rounded-lg p-6 mb-6">
        <h1 className="text-2xl font-bold">PDF বই সংগ্রহ</h1>
        <p className="opacity-90 text-sm mt-1">তাৎক্ষণিক ডাউনলোড — অর্ডারের পর সরাসরি লিংক পাবেন।</p>
      </div>
      {isLoading ? <div>লোড হচ্ছে...</div> : (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {data?.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      )}
    </div>
  );
}
