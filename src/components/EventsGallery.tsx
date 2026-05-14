import { useEffect, useState } from "react";
import { MapPin, Clock } from "lucide-react";

const galleryImages = [
  // Motivational hardcovers stacked with one open on top
  "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=1200&q=80",
  // Stack of business / self-help books
  "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=1200&q=80",
  
  // Tall stack of hardcover books on wooden desk
  "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=1200&q=80",
  // Open book on a tall stack, cozy reading scene
  "https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?w=1200&q=80",
];

type EventItem = {
  monthRange: string;
  dateRange: string;
  year: string;
  cover: string;
  title: string;
  venue: string;
  time: string;
};

const featured = {
  cover:
    "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=900&q=80",
  date: "4 May 2026",
  title: "বাংলাদেশের শিক্ষা সংস্কারের রূপরেখা: দ্য লার্নিং নেশন বইয়ের...",
  venue: "বাংলাদেশ-চীন মৈত্রী সম্মেলন কেন্দ্র শের-ই-বাংলা নগর, আগারগাঁও, ঢাকা",
};

const events: EventItem[] = [
  {
    monthRange: "MAR–APR",
    dateRange: "31–18",
    year: "2026",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&q=80",
    title: "স্বাধীনতা বইমেলা ২০২৬-চট্টগ্রাম",
    venue: "এম.এ.আজিজ ষ্টেডিয়াম জিমনেসিয়াম চত্বর, চট্টগ্রাম",
    time: "৩৬ মার্চ থেকে ১৮ এপ্রিল পর্যন্ত",
  },
  {
    monthRange: "FEB–MAR",
    dateRange: "26–15",
    year: "2026",
    cover: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&q=80",
    title: "অমর একুশে বইমেলা–২০২৬",
    venue: "সোহরাওয়ার্দী উদ্যান",
    time: "২৬শে ফেব্রুয়ারি – ১৫ই মার্চ, ২০২৬, বেলা ২.০০টা থেকে রাত ৯.০০টা পর্যন্ত",
  },
  {
    monthRange: "JAN",
    dateRange: "10–12",
    year: "2026",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&q=80",
    title: "৯ম নন-ফিকশন বইমেলা ২০২৫",
    venue: "ব্যবসায় শিক্ষা অনুষদ প্রাঙ্গণ, ঢাকা বিশ্ববিদ্যালয়",
    time: "১০-১২ জানুয়ারি, ২০২৬, সকাল ১০টা থেকে সন্ধ্যা ৬টা পর্যন্ত",
  },
];

export function EventsGallery() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((i) => (i + 1) % galleryImages.length), 3500);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="container mx-auto px-3 py-12">
      <div className="grid lg:grid-cols-2 gap-10">
        {/* Events */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Events</h2>

          {/* Featured event */}
          <div className="rounded-xl overflow-hidden border bg-card mb-6 shadow-sm">
            <img src={featured.cover} alt="" className="w-full h-64 object-cover" loading="lazy" />
            <div className="p-5">
              <span className="inline-block bg-secondary/15 text-secondary text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {featured.date}
              </span>
              <h3 className="font-bold text-base leading-snug mb-3">{featured.title}</h3>
              <div className="flex items-start gap-2 text-xs text-muted-foreground mb-2">
                <MapPin className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                <span>{featured.venue}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-4">
                <Clock className="h-4 w-4 text-primary shrink-0" />
                <span>{featured.date}</span>
              </div>
              <button className="bg-primary text-primary-foreground text-sm font-semibold px-5 py-2 rounded-md hover:opacity-90 transition">
                View Details
              </button>
            </div>
          </div>

          {/* Event list */}
          <ul className="space-y-5">
            {events.map((e, i) => (
              <li key={i} className="flex gap-4 pb-5 border-b last:border-b-0">
                <div className="text-center shrink-0 w-16 text-secondary">
                  <div className="text-[11px] font-bold uppercase tracking-wide">{e.monthRange}</div>
                  <div className="text-base font-bold">{e.dateRange}</div>
                  <div className="text-[11px] text-muted-foreground">{e.year}</div>
                </div>
                <img src={e.cover} alt="" className="w-24 h-24 object-cover rounded-md shrink-0" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-sm leading-snug mb-1 line-clamp-2">{e.title}</h4>
                  <p className="text-xs text-muted-foreground line-clamp-1 mb-1">{e.venue}</p>
                  <p className="text-xs text-muted-foreground line-clamp-2">{e.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Gallery */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold mb-6 text-right">Gallery</h2>
          <div className="relative rounded-xl overflow-hidden bg-muted aspect-[4/3] lg:aspect-auto lg:h-[640px]">
            {galleryImages.map((src, i) => (
              <img
                key={i}
                src={src}
                alt={`Gallery ${i + 1}`}
                loading="lazy"
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ${i === idx ? "opacity-100" : "opacity-0"}`}
              />
            ))}

            {/* Dots */}
            <div className="absolute bottom-14 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
              {galleryImages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Show image ${i + 1}`}
                  className={`h-2 rounded-full transition-all ${i === idx ? "w-6 bg-white" : "w-2 bg-white/60"}`}
                />
              ))}
            </div>

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-black/55 text-white text-sm font-medium px-5 py-3">
              Gallery
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
