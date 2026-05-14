import onlineExam from "@/assets/platform-online-exam.png";
import pole from "@/assets/platform-pole.png";
import internetLinked from "@/assets/platform-internet-linked.png";
import ebook from "@/assets/platform-ebook.png";
import audiobook from "@/assets/platform-audiobook.png";
import shikkhaguru from "@/assets/platform-shikkhaguru.png";
import englishPractice from "@/assets/platform-english-practice.png";

const platforms = [
  { label: "Online Exam", img: onlineExam },
  { label: "Pole", img: pole },
  { label: "Internet-O-Linked", img: internetLinked },
  { label: "Digital Question Bank", img: ebook },
  { label: "Audio Book", img: audiobook },
  { label: "ভিডিও লেসন", img: shikkhaguru },
  { label: "English Practice", img: englishPractice },
];

export function DigitalPlatforms() {
  return (
    <section className="bg-gradient-to-b from-[#0b1e3f] to-[#0a1a36] py-12 mt-10">
      <div className="container mx-auto px-3">
        <h2 className="text-center text-2xl md:text-3xl font-bold text-white mb-8">
          Our Digital Platforms
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
          {platforms.map((p) => (
            <a
              key={p.label}
              href="#"
              className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl p-4 flex items-center justify-center aspect-[4/3] transition group overflow-hidden"
            >
              <img
                src={p.img}
                alt={p.label}
                className="max-h-full max-w-full object-contain group-hover:scale-105 transition"
                loading="lazy"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
