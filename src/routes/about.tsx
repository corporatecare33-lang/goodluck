import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/about")({
  head: () => ({ meta: [{ title: "আমাদের সম্পর্কে — Goodluck Publications" }] }),
  component: () => (
    <div className="container mx-auto px-4 py-12 max-w-3xl prose">
      <h1 className="text-3xl font-bold border-l-4 border-primary pl-3 mb-4">আমাদের সম্পর্কে</h1>
      <p className="text-muted-foreground">Goodluck Publications বাংলাদেশের অন্যতম বই প্রকাশনা প্রতিষ্ঠান। একাডেমিক, ইসলামি, শিশু-কিশোর এবং সাহিত্য বিষয়ক বইয়ের বিশাল সংগ্রহ নিয়ে আমরা পাঠকের পাশে আছি।</p>
    </div>
  ),
});
