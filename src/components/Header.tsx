import { Link } from "@tanstack/react-router";
import { Search, ShoppingCart, User, Phone, Smartphone, Menu, X, LogOut } from "lucide-react";
import logo from "@/assets/logo.png";
import { useCart } from "@/lib/cart";
import { getBookCoverUrl } from "@/lib/book-cover";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

const mainNav = [
  { to: "/", label: "হোম" },
  { to: "/books", label: "বই" },
  { to: "/books?cat=kids", label: "কিডস জোন" },
  { to: "/books?tag=institutional", label: "প্রাতিষ্ঠানিক অর্ডার" },
  { to: "/books?tag=bestseller-award", label: "বেস্টসেলার অ্যাওয়ার্ড, ২৫" },
  { to: "/books?tag=offer", label: "আজকের অফার !" },
  { to: "/books?tag=mela", label: "বইমেলা ২০২৬" },
  
];
const subNav = ["লেখক", "বিষয়", "প্রকাশনী", "বইমেলা ২০২৬", "একাডেমিক বই", "ই-বুক", "অতিরিক্ত ছাড়ের বই", "প্যারালাল TEXT", "ভর্তি প্রস্তুতি", "ইসলামি বই", "ইংরেজি ভাষার বই", "পশ্চিমবঙ্গের বই"];

type Suggestion = { id: string; slug: string; title_bn: string; cover_url: string | null; sale_price: number };

export function Header() {
  const { count } = useCart();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<{ email: string | null } | null>(null);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [sugLoading, setSugLoading] = useState(false);
  const [showSug, setShowSug] = useState(false);
  const [animPlaceholder, setAnimPlaceholder] = useState("");

  // Typewriter animation for search placeholder
  useEffect(() => {
    const samples = [
      "নন্দিত নরকে",
      "হিমু সমগ্র",
      "ফেলুদা সমগ্র",
      "হুমায়ূন আহমেদ",
      "ভর্তি গণিত",
      "ইতিহাসের পাতায় বাংলাদেশ",
      "বিজ্ঞান ও প্রযুক্তি",
    ];
    let wordIdx = 0;
    let charIdx = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const word = samples[wordIdx];
      if (!deleting) {
        charIdx++;
        setAnimPlaceholder(word.slice(0, charIdx));
        if (charIdx === word.length) { deleting = true; timer = setTimeout(tick, 1400); return; }
        timer = setTimeout(tick, 90);
      } else {
        charIdx--;
        setAnimPlaceholder(word.slice(0, charIdx));
        if (charIdx === 0) { deleting = false; wordIdx = (wordIdx + 1) % samples.length; timer = setTimeout(tick, 250); return; }
        timer = setTimeout(tick, 40);
      }
    };
    timer = setTimeout(tick, 400);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setUser(data.session?.user ? { email: data.session.user.email ?? null } : null);
    });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ? { email: session.user.email ?? null } : null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const term = q.trim();
    if (term.length < 1) { setSuggestions([]); return; }
    setSugLoading(true);
    const t = setTimeout(async () => {
      const { data } = await supabase
        .from("books")
        .select("id, slug, title_bn, cover_url, sale_price")
        .ilike("title_bn", `%${term}%`)
        .limit(8);
      setSuggestions((data ?? []) as Suggestion[]);
      setSugLoading(false);
    }, 200);
    return () => clearTimeout(t);
  }, [q]);

  const logout = async () => {
    await supabase.auth.signOut();
    toast.success("লগআউট হয়েছে");
  };


  return (
    <header className="border-b bg-white">
      {/* Top bar */}
      <div className="bg-muted/60 border-b text-xs">
        <div className="container mx-auto flex items-center justify-between px-3 py-1.5">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Phone className="h-3.5 w-3.5 text-primary" />
            <span>হটলাইন: <strong className="text-primary">16297</strong></span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-muted-foreground">
            <a href="#" className="hover:text-primary">অর্ডার ট্র্যাক</a>
            <a href="#" className="hover:text-primary">উদ্যোক্তা হোন</a>
            <a href="#" className="hover:text-primary">ঘরে বসে আয়</a>
            <a href="#" className="hover:text-primary">বই ডোনেশন</a>
          </div>
        </div>
      </div>

      {/* Main bar */}
      <div className="container mx-auto flex items-center gap-2 md:gap-5 px-3 py-3 max-w-6xl">
        <button
          className="lg:hidden p-1 -ml-1"
          onClick={() => setOpen(true)}
          aria-label="Menu"
        >
          <Menu className="h-6 w-6" />
        </button>

        <Link to="/" className="hidden md:flex items-center shrink-0">
          <img src={logo} alt="Goodluck Publications" className="h-9 md:h-12 w-auto" />
        </Link>

        <div className="flex-1 max-w-2xl relative">
          <form
            onSubmit={(e) => { e.preventDefault(); setShowSug(false); window.location.href = `/books?q=${encodeURIComponent(q)}`; }}
            className="flex items-stretch rounded-md border-2 border-primary overflow-hidden"
          >
            <input
              value={q}
              onChange={(e) => { setQ(e.target.value); setShowSug(true); }}
              onFocus={() => setShowSug(true)}
              onBlur={() => setTimeout(() => setShowSug(false), 150)}
              placeholder={animPlaceholder ? `${animPlaceholder}|` : "বই, লেখক বা বিষয়..."}
              className="flex-1 px-3 md:px-4 py-2 outline-none text-sm min-w-0"
            />
            <button className="bg-primary text-primary-foreground px-3 md:px-4 flex items-center gap-1 text-sm font-medium" aria-label="Search">
              <Search className="h-4 w-4" /> <span className="hidden sm:inline">খুঁজুন</span>
            </button>
          </form>
          {showSug && q.trim().length >= 1 && (
            <div onMouseDown={(e) => e.preventDefault()} className="absolute left-0 right-0 top-full mt-1 bg-white border rounded-md shadow-lg z-40 max-h-96 overflow-y-auto">
              {sugLoading && <div className="px-3 py-2 text-xs text-muted-foreground">খুঁজছি...</div>}
              {!sugLoading && suggestions.length === 0 && (
                <div className="px-3 py-3 text-xs text-muted-foreground">কোন বই পাওয়া যায়নি</div>
              )}
              {suggestions.map((s) => (
                <Link
                  key={s.id}
                  to="/books/$slug"
                  params={{ slug: s.slug }}
                  onClick={() => { setShowSug(false); setQ(""); }}
                  className="flex items-center gap-3 px-3 py-2 hover:bg-muted text-sm"
                >
                  <img src={getBookCoverUrl(s.slug, s.cover_url)} alt={s.title_bn} className="h-10 w-8 object-cover rounded" loading="lazy" />
                  <div className="flex-1 min-w-0">
                    <div className="truncate font-medium">{s.title_bn}</div>
                    <div className="text-xs text-primary">৳{s.sale_price}</div>
                  </div>
                </Link>
              ))}
              {suggestions.length > 0 && (
                <Link
                  to="/books"
                  search={{ q } as any}
                  onClick={() => setShowSug(false)}
                  className="block text-center text-xs text-primary py-2 border-t hover:bg-muted"
                >
                  সব ফলাফল দেখুন →
                </Link>
              )}
            </div>
          )}
        </div>

        <div className="hidden xl:flex items-center gap-2 border rounded-md px-3 py-1.5">
          <Smartphone className="h-5 w-5 text-secondary" />
          <div className="text-xs leading-tight">
            <div className="text-muted-foreground">ডাউনলোড করুন</div>
            <div className="font-semibold">Goodluck App</div>
          </div>
        </div>

        {user ? (
          <button onClick={logout} className="hidden md:flex items-center gap-1.5 text-sm hover:text-primary" title={user.email ?? ""}>
            <LogOut className="h-5 w-5" /> লগআউট
          </button>
        ) : (
          <Link to="/auth" className="hidden md:flex items-center gap-1.5 text-sm hover:text-primary">
            <User className="h-5 w-5" /> Sign in
          </Link>
        )}

        <Link to="/cart" className="relative shrink-0">
          <ShoppingCart className="h-6 w-6 md:h-7 md:w-7 text-foreground" />
          {count > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full h-5 w-5 flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>
      </div>

      {/* Main nav — desktop only */}
      <div className="container mx-auto px-3 hidden lg:block">
        <nav className="bg-secondary text-secondary-foreground rounded-md mt-1">
          <div className="flex flex-wrap items-center justify-center gap-1 text-base px-2">
            {mainNav.map((n) => (
              <Link
                key={n.label}
                to={n.to as any}
                className="px-4 py-3 whitespace-nowrap font-semibold hover:bg-white/15 transition rounded"
              >
                {n.label}
              </Link>
            ))}
          </div>
        </nav>
      </div>

      {/* Sub nav — desktop only */}
      <div className="bg-white mt-2 border-t border-b hidden lg:block">
        <div className="container mx-auto px-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-muted-foreground py-1 text-sm">
          {subNav.map((s) => (
            <a key={s} href="#" className="px-3 py-2 whitespace-nowrap hover:text-primary">{s}</a>
          ))}
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[85%] max-w-sm bg-white shadow-xl flex flex-col overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b">
              <img src={logo} alt="Goodluck" className="h-9 w-auto" />
              <button onClick={() => setOpen(false)} aria-label="Close"><X className="h-6 w-6" /></button>
            </div>
            <div className="p-4 border-b">
              {user ? (
                <button onClick={() => { logout(); setOpen(false); }} className="flex items-center gap-2 text-sm font-medium">
                  <LogOut className="h-5 w-5" /> লগআউট
                </button>
              ) : (
                <Link to="/auth" onClick={() => setOpen(false)} className="flex items-center gap-2 text-sm font-medium">
                  <User className="h-5 w-5" /> Sign in / রেজিস্টার
                </Link>
              )}
            </div>
            <nav className="p-2">
              <div className="text-xs font-semibold text-muted-foreground px-3 pt-2 pb-1">ক্যাটেগরি</div>
              {mainNav.map((n) => (
                <Link
                  key={n.label}
                  to={n.to as any}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2.5 text-sm rounded hover:bg-muted"
                >
                  {n.label}
                </Link>
              ))}
              <div className="text-xs font-semibold text-muted-foreground px-3 pt-4 pb-1 border-t mt-2">আরও</div>
              {subNav.map((s) => (
                <a key={s} href="#" className="block px-3 py-2 text-sm rounded hover:bg-muted text-muted-foreground">{s}</a>
              ))}
              <div className="text-xs font-semibold text-muted-foreground px-3 pt-4 pb-1 border-t mt-2">সাহায্য</div>
              <a href="#" className="block px-3 py-2 text-sm rounded hover:bg-muted">অর্ডার ট্র্যাক</a>
              <a href="#" className="block px-3 py-2 text-sm rounded hover:bg-muted">উদ্যোক্তা হোন</a>
              <a href="#" className="block px-3 py-2 text-sm rounded hover:bg-muted">ঘরে বসে আয়</a>
              <a href="#" className="block px-3 py-2 text-sm rounded hover:bg-muted">বই ডোনেশন</a>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
