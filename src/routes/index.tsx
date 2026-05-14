import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { BookCard } from "@/components/BookCard";
import { HeroSlider } from "@/components/HeroSlider";

import { CreativeBooks } from "@/components/CreativeBooks";
import { TopByCategory } from "@/components/TopByCategory";
import { DigitalPlatforms } from "@/components/DigitalPlatforms";
import { EventsGallery } from "@/components/EventsGallery";
import { RecentlySold } from "@/components/RecentlySold";
import { FeatureBadges } from "@/components/FeatureBadges";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Goodluck Publications — হোম" }] }),
  component: Home,
});

function useBooks(filter?: { type?: "print" | "pdf" }) {
  return useQuery({
    queryKey: ["books", filter],
    queryFn: async () => {
      let q = supabase.from("books").select("id,slug,title_bn,cover_url,original_price,sale_price,type,is_bestseller,is_new,authors(name_bn)").limit(20);
      if (filter?.type) q = q.eq("type", filter.type);
      const { data, error } = await q;
      if (error) throw error;
      return data as any[];
    },
  });
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="container mx-auto px-3 py-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold border-l-4 border-primary pl-3">{title}</h2>
        <Link to="/books" className="text-sm text-secondary hover:underline">সব দেখুন →</Link>
      </div>
      {children}
    </section>
  );
}

function Home() {
  const { data: books } = useBooks();
  const { data: pdfs } = useBooks({ type: "pdf" });

  return (
    <div>
      {/* Hero banner */}
      <HeroSlider />

      <CreativeBooks />

      <TopByCategory />

      <FeatureBadges />

      <Section title="বেস্টসেলার বই">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {books?.slice(0, 12).map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </Section>

      <RecentlySold />

      <Section title="জনপ্রিয় PDF বই">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {pdfs?.map((b) => <BookCard key={b.id} book={b} />)}
        </div>
      </Section>

      <DigitalPlatforms />

      <EventsGallery />
    </div>
  );
}
