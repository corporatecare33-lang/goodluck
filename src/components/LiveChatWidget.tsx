import { useEffect, useRef, useState } from "react";
import { MessagesSquare, Send, Smile, Paperclip, Mic, ChevronDown, Headset } from "lucide-react";

type Msg = { from: "agent" | "user"; text: string };

// Smart keyword-based reply engine (Bangla + English)
function getSmartReply(input: string): string {
  const t = input.toLowerCase();

  if (/(hi|hello|hey|আসসালাম|সালাম|হ্যালো|হাই|নমস্কার)/.test(t))
    return "ওয়ালাইকুম আসসালাম! 😊 আপনি কোন বিষয়ে সাহায্য চাইছেন বলুন — অর্ডার, ডেলিভারি, বই, নাকি অন্য কিছু?";

  if (/(price|দাম|মূল্য|কত টাকা|কত)/.test(t))
    return "প্রতিটি বইয়ের মূল্য বিস্তারিত পেইজে দেওয়া আছে। নির্দিষ্ট বইয়ের নাম বললে আমি সরাসরি লিংক দিতে পারি।";

  if (/(delivery|ডেলিভারি|শিপিং|পৌঁছাবে|কতদিন)/.test(t))
    return "ঢাকার ভেতরে ১-২ কর্মদিবস এবং ঢাকার বাইরে ৩-৫ কর্মদিবসে ডেলিভারি দেওয়া হয়। 🚚";

  if (/(order|অর্ডার|কিনব|কিভাবে)/.test(t))
    return "যেই বইটি চান সেটি কার্টে যোগ করে চেকআউট করুন। প্রয়োজন হলে আমি ধাপে ধাপে গাইড করতে পারি।";

  if (/(payment|পেমেন্ট|বিকাশ|নগদ|কার্ড|রকেট)/.test(t))
    return "আমরা বিকাশ, নগদ, রকেট, কার্ড এবং ক্যাশ অন ডেলিভারি — সব মাধ্যম সাপোর্ট করি। 💳";

  if (/(pdf|ই-?বুক|ebook)/.test(t))
    return "আমাদের PDF সংগ্রহ দেখতে চাইলে উপরের মেনু থেকে 'PDF বই' সেকশনে যান — অর্ডারের সাথে সাথেই ডাউনলোড লিংক পাবেন।";

  if (/(return|refund|ফেরত|রিফান্ড)/.test(t))
    return "ডেলিভারির ৭ দিনের মধ্যে অক্ষত অবস্থায় ফেরত দিলে রিফান্ড পাওয়া যাবে। বিস্তারিত: রিটার্ন পলিসি পেইজ।";

  if (/(contact|যোগাযোগ|ফোন|নাম্বার|number)/.test(t))
    return "আমাদের হটলাইন: 16297 (সকাল ৯টা – রাত ৮টা)। অথবা মেইল: care@goodluckpub.com 📞";

  if (/(thanks|thank|ধন্যবাদ)/.test(t))
    return "আপনাকেও ধন্যবাদ! 🌸 আরও কিছু জানতে চাইলে নির্দ্বিধায় বলুন।";

  return "আপনার মেসেজটি পেয়েছি। আমাদের একজন প্রতিনিধি কিছুক্ষণের মধ্যেই আপনাকে বিস্তারিত জানাবেন। 🙏";
}

export function LiveChatWidget() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [unread, setUnread] = useState(1);
  const [showPreview, setShowPreview] = useState(true);
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const greetedRef = useRef(false);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Auto-hide the preview bubble after 5s, keep the unread badge
  useEffect(() => {
    const t = setTimeout(() => setShowPreview(false), 5000);
    return () => clearTimeout(t);
  }, []);

  // Auto-greet 4-5s after panel opens for the first time
  useEffect(() => {
    if (!open || greetedRef.current) return;
    greetedRef.current = true;
    setTyping(true);
    const t = setTimeout(() => {
      setTyping(false);
      setMessages([
        {
          from: "agent",
          text: "আসসালামু আলাইকুম 👋 — Goodluck Publications-এ আপনাকে স্বাগতম! আমি Goodluck-এর সহায়ক। বই, অর্ডার, ডেলিভারি বা পেমেন্ট — যেকোনো বিষয়ে জিজ্ঞেস করতে পারেন।",
        },
      ]);
    }, 4500);
    return () => clearTimeout(t);
  }, [open]);

  // Auto-scroll
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing]);

  // Unread badge nudge after 6s if user never opens
  useEffect(() => {
    if (open) { setUnread(0); return; }
    const t = setTimeout(() => setUnread((u) => (u === 0 ? 1 : u)), 6000);
    return () => clearTimeout(t);
  }, [open]);

  const send = () => {
    const t = text.trim();
    if (!t) return;
    setMessages((m) => [...m, { from: "user", text: t }]);
    setText("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "agent", text: getSmartReply(t) }]);
    }, 1200 + Math.random() * 800);
  };

  return (
    <>
      {/* Launcher — chat-bubble shape, like Tawk/Intercom */}
      {!open && (
        <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2">
          {showPreview && (
            <div className="relative max-w-[260px] rounded-2xl rounded-br-sm bg-white shadow-2xl border px-3 py-2.5 animate-in slide-in-from-bottom-2 fade-in duration-300">
              <button
                onClick={(e) => { e.stopPropagation(); setShowPreview(false); }}
                aria-label="Dismiss preview"
                className="absolute -top-2 -right-2 h-5 w-5 rounded-full bg-gray-200 hover:bg-gray-300 text-gray-700 text-xs flex items-center justify-center shadow"
              >
                ×
              </button>
              <button onClick={() => setOpen(true)} className="text-left">
                <div className="text-[11px] font-semibold text-[#0e9488] mb-0.5">Goodluck Support</div>
                <div className="text-xs text-gray-700 leading-snug">
                  আসসালামু আলাইকুম 👋 কোনো সাহায্য লাগবে? আমরা এখন অনলাইনে আছি।
                </div>
              </button>
            </div>
          )}
          <button
            onClick={() => setOpen(true)}
            aria-label="Open live chat"
            className="group"
          >
            <span className="relative h-16 w-16 rounded-full bg-gradient-to-br from-[#0e9488] to-[#0b7a70] text-white shadow-2xl flex items-center justify-center hover:scale-105 transition">
              <MessagesSquare className="h-7 w-7" />
              {unread > 0 && (
                <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-red-500 text-white text-[11px] font-bold flex items-center justify-center border-2 border-white">
                  {unread}
                </span>
              )}
            </span>
          </button>
        </div>
      )}

      {/* Panel */}
      {open && (
        <div className="fixed bottom-5 right-5 z-50 w-[360px] max-w-[calc(100vw-2rem)] rounded-2xl bg-white shadow-2xl border overflow-hidden flex flex-col animate-in slide-in-from-bottom-4 fade-in duration-300">
          {/* Header */}
          <div className="bg-gradient-to-br from-[#0e9488] to-[#0b7a70] text-white px-4 pt-4 pb-5 relative">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-3 top-3 text-white/90 hover:text-white"
              aria-label="Minimize"
            >
              <ChevronDown className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="h-10 w-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Headset className="h-5 w-5" />
                </div>
                <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-400 border-2 border-[#0e9488]" />
              </div>
              <div>
                <div className="font-semibold text-sm">Goodluck Support</div>
                <div className="text-xs text-white/80 flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> Online — সাধারণত ১ মিনিটে রিপ্লাই
                </div>
              </div>
            </div>
          </div>

          {/* Body */}
          <div
            ref={bodyRef}
            className="flex-1 bg-[#f5f7f9] px-3 py-3 space-y-2 overflow-y-auto"
            style={{ minHeight: 320, maxHeight: 380 }}
          >
            {messages.length === 0 && !typing && (
              <div className="text-center text-xs text-muted-foreground pt-12">
                সংযোগ স্থাপন করা হচ্ছে...
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex gap-2 ${m.from === "user" ? "justify-end" : ""}`}>
                {m.from === "agent" && (
                  <div className="h-7 w-7 rounded-full bg-[#0e9488] flex items-center justify-center shrink-0">
                    <Headset className="h-3.5 w-3.5 text-white" />
                  </div>
                )}
                <div
                  className={`text-xs leading-relaxed rounded-2xl px-3 py-2 max-w-[78%] shadow-sm ${
                    m.from === "agent"
                      ? "bg-white border rounded-tl-sm"
                      : "bg-[#0e9488] text-white rounded-tr-sm"
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex gap-2">
                <div className="h-7 w-7 rounded-full bg-[#0e9488] flex items-center justify-center shrink-0">
                  <Headset className="h-3.5 w-3.5 text-white" />
                </div>
                <div className="bg-white border rounded-2xl rounded-tl-sm px-3 py-2.5 shadow-sm">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/60 animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Composer */}
          <div className="border-t bg-white p-2">
            <div className="border rounded-lg px-3 py-2">
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && send()}
                placeholder="আপনার মেসেজ লিখুন..."
                className="w-full text-sm outline-none bg-transparent"
              />
              <div className="flex items-center justify-between mt-1.5 text-muted-foreground">
                <div className="flex items-center gap-3">
                  <Smile className="h-4 w-4 cursor-pointer hover:text-foreground" />
                  <Paperclip className="h-4 w-4 cursor-pointer hover:text-foreground" />
                  <Mic className="h-4 w-4 cursor-pointer hover:text-foreground" />
                </div>
                <button onClick={send} className="text-[#0e9488] hover:opacity-80" aria-label="Send">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </div>
            <div className="text-[10px] text-center text-muted-foreground mt-1.5">
              Powered by Goodluck Publications
            </div>
          </div>
        </div>
      )}
    </>
  );
}
