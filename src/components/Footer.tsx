import { Link } from "@tanstack/react-router";
import { Headphones, UserPlus, Building2, Store, MapPin, HelpCircle, Facebook, Send, Instagram, Youtube } from "lucide-react";
import logo from "@/assets/logo.png";

function Col({ title, items }: { title: string; items: { label: string; to?: string; href?: string }[] }) {
  return (
    <div>
      <h3 className="font-bold text-foreground mb-4">{title}</h3>
      <ul className="space-y-2.5 text-sm text-foreground/75">
        {items.map((it) => (
          <li key={it.label} className="flex items-start gap-2">
            <span className="mt-2 h-1 w-1 rounded-full bg-foreground/50 shrink-0" />
            {it.to ? (
              <Link to={it.to as any} className="hover:text-primary">{it.label}</Link>
            ) : (
              <a href={it.href ?? "#"} className="hover:text-primary">{it.label}</a>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 0 1-1.587-5.946C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 0 1 8.413 3.488 11.82 11.82 0 0 1 3.48 8.414c-.003 6.554-5.338 11.89-11.893 11.89a11.9 11.9 0 0 1-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.86 9.86 0 0 0 1.51 5.26l-.999 3.648 3.978-1.607zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.076 4.487.71.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"/>
  </svg>
);

const social = [
  { Icon: Facebook, color: "bg-[#1877f2]" },
  { Icon: Send, color: "bg-[#229ED9]" },
  { Icon: WhatsAppIcon, color: "bg-[#25d366]" },
  { Icon: Instagram, color: "bg-gradient-to-br from-[#feda75] via-[#d62976] to-[#4f5bd5]" },
  { Icon: Youtube, color: "bg-[#ff0000]" },
];

export function Footer() {
  return (
    <footer className="bg-background border-t mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          {/* Contact column */}
          <div className="lg:col-span-3">
            <img src={logo} alt="Goodluck Publications" className="h-12 w-auto mb-5" />
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <Headphones className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                <div>
                  <div className="text-foreground/70">Customer Care</div>
                  <div className="font-semibold">Hotline: 16297 <span className="text-foreground/70 font-normal">(9 AM to 8 PM)</span></div>
                  <a href="mailto:care@goodluckpub.com" className="font-semibold hover:underline">care@goodluckpub.com</a>
                </div>
              </li>
              <li className="flex gap-3">
                <UserPlus className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                <div>
                  <div className="text-foreground/70">To be a seller!</div>
                  <a href="mailto:seller@goodluckpub.com" className="font-semibold hover:underline">seller@goodluckpub.com</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Building2 className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                <div>
                  <div className="text-foreground/70">Corporate Sales</div>
                  <div className="font-semibold">01708166238 <span className="text-foreground/70 font-normal">(Whatsapp)</span></div>
                  <a href="mailto:sales@goodluckpub.com" className="font-semibold hover:underline">sales@goodluckpub.com</a>
                </div>
              </li>
              <li className="flex gap-3">
                <Store className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                <div>
                  <div className="text-foreground/70">Retailer</div>
                  <div className="font-semibold">01708166185 <span className="text-foreground/70 font-normal">(Whatsapp)</span></div>
                  <a href="mailto:wholesale@goodluckpub.com" className="font-semibold hover:underline">wholesale@goodluckpub.com</a>
                </div>
              </li>
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                <div>
                  <div className="text-foreground/70">Address</div>
                  <div className="font-semibold">৩৮/২ বাংলাবাজার, ঢাকা-১১০০</div>
                </div>
              </li>
              <li className="flex gap-3">
                <HelpCircle className="h-5 w-5 text-foreground/60 shrink-0 mt-0.5" />
                <div>
                  <div className="text-foreground/70">For any other info</div>
                  <a href="mailto:admin@goodluckpub.com" className="font-semibold hover:underline">admin@goodluckpub.com</a>
                </div>
              </li>
            </ul>
          </div>

          {/* Link columns */}
          <div className="lg:col-span-7 grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-6">
              <Col
                title="হোম"
                items={[
                  { label: "বই", to: "/books" },
                  { label: "ইলেকট্রনিক্স", href: "#" },
                  { label: "অ্যাক্সেসরিজ", href: "#" },
                  { label: "গিফট ভাউচার", href: "#" },
                  { label: "স্টেশনারি", href: "#" },
                ]}
              />
              <Col
                title="শপ বাই"
                items={[
                  { label: "বইয়ের ক্যাটাগরি", to: "/books" },
                  { label: "ইলেকট্রনিক্স ক্যাটাগরি", href: "#" },
                  { label: "বইমেলা ২০২৬", href: "#" },
                  { label: "ইসলামিক বই", href: "#" },
                  { label: "প্রি-অর্ডার", href: "#" },
                ]}
              />
            </div>

            <div className="space-y-6">
              <Col
                title="পণ্যসমূহ"
                items={[
                  { label: "লেখকগণ", href: "#" },
                  { label: "প্রকাশনাগণ", href: "#" },
                  { label: "তালিকা", href: "#" },
                  { label: "রিভিউ", href: "#" },
                ]}
              />
              <Col
                title="আমাদের সম্পর্কে"
                items={[
                  { label: "আমাদের সম্পর্কে", to: "/about" },
                  { label: "সাইট ম্যাপ", href: "#" },
                  { label: "ক্যারিয়ার", href: "#" },
                ]}
              />
            </div>

            <Col
              title="সাপোর্ট"
              items={[
                { label: "অর্ডার ট্র্যাক করুন", href: "#" },
                { label: "যোগাযোগ করুন", to: "/contact" },
                { label: "আমার পণ্য খুঁজুন", href: "#" },
                { label: "সচরাচর জিজ্ঞাসা", href: "#" },
                { label: "হেল্প ডেস্ক", href: "#" },
                { label: "লেখক/প্রকাশক রিকোয়েস্ট", href: "#" },
                { label: "রিটেইলার রিকোয়েস্ট", href: "#" },
              ]}
            />

            <Col
              title="পলিসি"
              items={[
                { label: "শর্তাবলী", to: "/terms" },
                { label: "গোপনীয়তা পলিসি", to: "/privacy" },
                { label: "শিপিং রিটার্ন পলিসি", to: "/return-policy" },
                { label: "রিফান্ড পলিসি", to: "/return-policy" },
              ]}
            />
          </div>

          {/* Join Us */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-foreground mb-4">JOIN US</h3>
            <div className="flex flex-wrap gap-2">
              {social.map(({ Icon, color }, i) => (
                <a key={i} href="#" className={`${color} h-9 w-9 rounded flex items-center justify-center text-white hover:opacity-90 transition`}>
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-10 pt-6 border-t text-center text-xs text-foreground/70">
          © 2026 Goodluck Publications. All rights reserved.{" "}
          <span className="text-foreground/60">
            Design and Developed By{" "}
            <a
              href="https://digitalwebars.com/"
              className="font-medium text-foreground hover:text-primary hover:underline underline-offset-2"
              rel="noopener noreferrer"
              target="_blank"
            >
              Digital Webars
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
