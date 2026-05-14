import prize from "@/assets/feature-prize.webp";
import reading from "@/assets/feature-reading.webp";
import point from "@/assets/feature-point.webp";

const items = [
  { img: prize, alt: "বই হাতে পেয়ে মূল্য পরিশোধ করুন" },
  { img: reading, alt: "বই অর্ডার করার আগে একটু পড়ে দেখুন" },
  { img: point, alt: "অর্ডার করলেই থাকছে পয়েন্ট" },
];

export function FeatureBadges() {
  return (
    <section className="container mx-auto px-3 pt-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
        {items.map((it) => (
          <div
            key={it.alt}
            className="bg-white border rounded-xl p-2 hover:shadow-md transition flex items-center justify-center"
          >
            <img
              src={it.img}
              alt={it.alt}
              className="h-16 md:h-20 w-auto object-contain"
              loading="lazy"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
