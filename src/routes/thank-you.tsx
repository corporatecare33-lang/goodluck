import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Package, Phone, Truck, Home, ShoppingBag, Mail, Clock } from "lucide-react";

export const Route = createFileRoute("/thank-you")({
  head: () => ({ meta: [{ title: "ধন্যবাদ — অর্ডার সফল | Goodluck Publications" }] }),
  validateSearch: (s: Record<string, unknown>) => ({ order: (s.order as string) || "" }),
  component: ThankYou,
});

function ThankYou() {
  const { order } = Route.useSearch();

  return (
    <div className="container mx-auto px-3 py-10 max-w-3xl">
      {/* Hero success card */}
      <div className="bg-white border rounded-xl p-8 text-center shadow-sm">
        <div className="mx-auto w-24 h-24 bg-green-100 rounded-full flex items-center justify-center animate-pulse">
          <CheckCircle2 className="h-14 w-14 text-green-600" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold mt-6">অর্ডার সফলভাবে গৃহীত হয়েছে!</h1>
        <p className="text-muted-foreground mt-3">
          আপনার অর্ডার পেয়ে আমরা সম্মানিত। শীঘ্রই আমাদের প্রতিনিধি কল করে আপনার অর্ডার কনফার্ম করবেন।
        </p>

        {order && (
          <div className="mt-6 inline-block bg-primary/5 border-2 border-dashed border-primary rounded-lg px-6 py-4">
            <div className="text-xs text-muted-foreground uppercase tracking-wide">অর্ডার নম্বর</div>
            <div className="text-2xl md:text-3xl font-bold text-primary mt-1 tracking-wider">{order}</div>
            <div className="text-xs text-muted-foreground mt-1">এই নম্বরটি সংরক্ষণ করুন</div>
          </div>
        )}
      </div>

      {/* Next Steps timeline */}
      <div className="bg-white border rounded-xl p-6 mt-6">
        <h2 className="font-bold text-lg mb-5 flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" /> পরবর্তী ধাপসমূহ
        </h2>
        <div className="space-y-4">
          {[
            { icon: Phone, title: "অর্ডার কনফার্মেশন", desc: "২-৪ ঘন্টার মধ্যে আমাদের প্রতিনিধি কল করবেন।", done: true },
            { icon: Package, title: "প্যাকেজিং", desc: "অর্ডার কনফার্ম হলে ২৪ ঘন্টার মধ্যে প্যাকিং সম্পন্ন।", done: false },
            { icon: Truck, title: "ডেলিভারি", desc: "ঢাকার ভিতরে ১-২ দিন, ঢাকার বাইরে ৩-৫ কর্মদিবস।", done: false },
            { icon: Home, title: "ডোরস্টেপ ডেলিভারি", desc: "ক্যাশ অন ডেলিভারিতে পেমেন্ট সম্পন্ন করুন।", done: false },
          ].map((s, i) => (
            <div key={i} className="flex gap-4">
              <div className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${s.done ? "bg-green-100 text-green-600" : "bg-muted text-muted-foreground"}`}>
                <s.icon className="h-5 w-5" />
              </div>
              <div className="flex-1 pb-4 border-b last:border-0 last:pb-0">
                <div className="font-semibold">{s.title}</div>
                <div className="text-sm text-muted-foreground mt-0.5">{s.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Help section */}
      <div className="grid sm:grid-cols-2 gap-4 mt-6">
        <a href="tel:16297" className="bg-white border rounded-xl p-5 hover:border-primary transition flex items-center gap-3">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center"><Phone className="h-6 w-6 text-primary" /></div>
          <div>
            <div className="text-xs text-muted-foreground">হটলাইন</div>
            <div className="font-bold text-lg">16297</div>
          </div>
        </a>
        <a href="mailto:support@goodluckpub.com" className="bg-white border rounded-xl p-5 hover:border-primary transition flex items-center gap-3">
          <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center"><Mail className="h-6 w-6 text-secondary" /></div>
          <div>
            <div className="text-xs text-muted-foreground">ইমেইল সাপোর্ট</div>
            <div className="font-semibold text-sm">support@goodluckpub.com</div>
          </div>
        </a>
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row gap-3 mt-8">
        <Link to="/" className="flex-1 bg-white border-2 border-border hover:border-primary font-semibold py-3 rounded-lg text-center flex items-center justify-center gap-2">
          <Home className="h-5 w-5" /> হোমে ফিরুন
        </Link>
        <Link to="/books" className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 rounded-lg text-center flex items-center justify-center gap-2">
          <ShoppingBag className="h-5 w-5" /> আরও কেনাকাটা করুন
        </Link>
      </div>

      <p className="text-center text-xs text-muted-foreground mt-6">
        Goodluck Publications এর সাথে কেনাকাটা করার জন্য ধন্যবাদ ❤️
      </p>
    </div>
  );
}
