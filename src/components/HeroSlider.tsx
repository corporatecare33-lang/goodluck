import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/hero-1.webp";
import hero2 from "@/assets/hero-2.webp";
import hero3 from "@/assets/hero-3.webp";
import hero4 from "@/assets/hero-4.webp";

const banners = [hero1, hero2, hero3, hero4];

export function HeroSlider() {
  const [emblaRef, embla] = useEmblaCarousel({ loop: true }, [Autoplay({ delay: 3500, stopOnInteraction: false })]);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!embla) return;
    const onSel = () => setSelected(embla.selectedScrollSnap());
    embla.on("select", onSel);
    onSel();
  }, [embla]);

  return (
    <section className="bg-background">
      <div className="container mx-auto px-3 py-4 relative">
        <div className="overflow-hidden rounded-lg" ref={emblaRef}>
          <div className="flex">
            {banners.map((src, i) => (
              <div key={i} className="min-w-0 shrink-0 grow-0 basis-full">
                <div className="block w-full aspect-[1040/260] bg-muted">
                  <img src={src} alt={`Banner ${i + 1}`} className="w-full h-full object-cover" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          aria-label="Previous"
          onClick={() => embla?.scrollPrev()}
          className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground rounded-full h-10 w-10 flex items-center justify-center shadow"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          aria-label="Next"
          onClick={() => embla?.scrollNext()}
          className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-foreground rounded-full h-10 w-10 flex items-center justify-center shadow"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
        <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex gap-1.5">
          {banners.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => embla?.scrollTo(i)}
              className={`h-2 rounded-full transition-all ${i === selected ? "w-6 bg-primary" : "w-2 bg-white/70"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
