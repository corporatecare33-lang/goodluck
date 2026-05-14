## ব্র্যান্ড ও কালার

- **ব্র্যান্ড**: Goodluck Publications (গুড লাক প্রকাশনী)
- **লোগো**: আপলোডকৃত `good_luck.png` → `src/assets/logo.png` এ কপি হবে; হেডার + ফুটার-এ ব্যবহার
- **ফুটার ক্রেডিট**: "Design and Developed By [Digital Webars](https://digitalwebars.com)"
- **কালার প্যালেট** (লোগোর সাথে মিল):
  - Primary Blue: `#1E88E5` → `#1565C0` gradient (লোগোর নীল)
  - Accent Red: `#E53935` (লোগোর `.com` লাল) — সব **প্রাইমারি বাটন (Add to Cart, Order, Buy Now ইত্যাদি) লাল**
  - Sale/Discount badge: লাল
  - Background: সাদা / very light gray
  - Footer: ডার্ক ব্যাকগ্রাউন্ড (image-1 মতো) সাথে সফট নীল/লাল গ্লো অ্যাক্সেন্ট
- design tokens সব `src/styles.css`-এ oklch ফরম্যাটে (`--primary` = red, `--secondary` = blue) — কম্পোনেন্টে কোনো hardcoded রং নয়

## লক্ষ্য

panjeree.com-এর মতো একটি বাংলা বুক পাবলিকেশন ওয়েবসাইট। হেডার (image-3), সিঙ্গেল প্রোডাক্ট পেজ (image-5/6/7/8) এবং ফুটার (image-1) স্ক্রিনশট অনুযায়ী হুবহু কপি। PDF বিক্রির আলাদা সেকশন + সিম্পল চেকআউট + Thank You পেজ।

## টেক স্ট্যাক

- TanStack Start (file-based routing under `src/routes/`)
- Tailwind v4 + shadcn/ui (বাটন variant `primary` red-themed)
- Lovable Cloud — প্রোডাক্ট ডেটা, অর্ডার, PDF ফাইল স্টোরেজ
- ক্লায়েন্ট সাইড কার্ট (Context + localStorage)

## রুট স্ট্রাকচার

```
src/routes/
  __root.tsx              → Header + Footer wrapper
  index.tsx               → হোম (ব্যানার, Recently Sold, Best Seller, ক্যাটাগরি গ্রিড)
  books.tsx               → সব বই লিস্টিং + sidebar filter
  books.$slug.tsx         → সিঙ্গেল প্রোডাক্ট পেজ
  pdf.tsx                 → PDF বই বিক্রির আলাদা সেকশন
  pdf.$slug.tsx           → সিঙ্গেল PDF প্রোডাক্ট
  cart.tsx                → কার্ট পেজ
  checkout.tsx            → সিম্পল চেকআউট ফর্ম
  thank-you.tsx           → অর্ডার সফল পেজ
  about.tsx, contact.tsx, privacy.tsx, terms.tsx, return-policy.tsx
```

## হেডার (image-3 হুবহু কপি, Goodluck লোগো সহ)

- **টপ বার**: Hotline নম্বর + ডান পাশে ছোট লিংক (অর্ডার ট্র্যাক, উদ্যোক্তা, ঘরে বসে আয়, বই ডোনেশন)
- **মেইন বার**: Goodluck লোগো + বড় সার্চ বার (লাল সার্চ আইকন) + Download App ব্লক + Sign in + কার্ট আইকন (লাল ব্যাজ)
- **ট্যাব নেভ**: হোম | বই (active) | ইলেকট্রনিক্স | সুপার স্টোর | কিডস জোন | **PDF বই** | বেস্টসেলার | আজকের অফার | বইমেলা ২০২৬ | Just for you ✨
- **নিচের সারি**: লেখক ▾ | বিষয় ▾ | প্রকাশনী ▾ | একাডেমিক বই | ই-বুক | অতিরিক্ত ছাড়ের বই | প্যারালাল TEXT | ভর্তি প্রস্তুতি | ইসলামি বই | ইংরেজি ভাষার বই | পশ্চিমবঙ্গের বই

PDF বই → মেইন ট্যাবে যুক্ত।

## সিঙ্গেল প্রোডাক্ট পেজ (image-5/6/7/8 হুবহু)

- বাঁয়ে: বুক কভার + লাল 50% OFF ব্যাজ + "একটু পড়ে দেখুন" PDF প্রিভিউ ট্রিগার (image-8 মডাল)
- মাঝে: টাইটেল, লেখক, ক্যাটাগরি, দাম (নতুন/পুরনো লাল), অফার ব্যানার, "একটু পড়ে দেখুন" (নীল আউটলাইন) + **লাল "Add to Cart"** বাটন, Wishlist, Share
- ডানে: "এ জাতীয় আরো বই" সাইডবার
- নিচে: তিনটি অ্যাকশন বাটন (সমগ্র বাংলাদেশে হোম ডেলিভারি / অডিও / পয়েন্টস)
- "পাঠকেরা একত্রে কিনে থাকেন" বান্ডেল সেকশন (Add All to Cart — লাল)
- "এই ই-বুক গুলোও দেখতে পারেন" carousel
- ট্যাব: Summary | Specification | Author (image-6)
- Reviews & Ratings, Product Q/A
- "Customers Also Bought" carousel
- Add to Cart চাপলে কনফার্মেশন মডাল (image-7) — Buy More / Go to Cart (লাল)

## কার্ট পেজ (image-9)

- বাঁয়ে: Select All, লাইন আইটেম (qty +/-, delete), মূল/ডিসকাউন্ট প্রাইস
- ডানে: Checkout Summary — Subtotal, Delivery Charge, Gift Wrap, পয়েন্টস নোটিস, **লাল "অর্ডার করতে এগিয়ে যান"** বাটন
- নিচে: "এখন যা জনপ্রিয়" carousel

## চেকআউট (image-10 — সিম্পল)

- নাম *, ফোন *, সম্পূর্ণ ঠিকানা *
- ডেলিভারি এরিয়া (ঢাকার ভিতরে ৳50 / বাইরে ৳100)
- পেমেন্ট মেথড (Cash on Delivery / Bkash / নগদ — শুধু সিলেক্ট, কোনো গেটওয়ে নয়)
- কুপন কোড (অপশনাল)
- ডান পাশে অর্ডার সামারি, **লাল "অর্ডার করুন"** বাটন
- সাবমিট → orders + order_items ইনসার্ট → `/thank-you?order=XXX`

## Thank You পেজ

- বড় সবুজ চেকমার্ক, "অর্ডার সফল হয়েছে"
- অর্ডার নম্বর, মোট টাকা, ডেলিভারি ঠিকানা সারাংশ
- "আমরা শীঘ্রই কল করে কনফার্ম করব"
- লাল "আরও কেনাকাটা করুন" বাটন → হোম
- PDF অর্ডার হলে: signed download লিংক

## ফুটার (image-1 হুবহু কপি, Goodluck ব্র্যান্ডিং)

- উপরে সেন্টারে Goodluck Publications লোগো
- ৩ কলাম (লাল/সবুজ/বেগুনি rounded আইকন ব্যাজ):
  - **যোগাযোগ**: ফোন, ইমেইল, ঠিকানা, ট্রেড লাইসেন্স
  - **গুরুত্বপূর্ণ লিংক**: অভিযোগ, টার্মস এন্ড কন্ডিশনস, আমাদের সম্পর্কে, গোপনীয়তা নীতি, রিটার্ন এবং রিফান্ড পলিসি
  - **সোশ্যাল মিডিয়া**: Facebook, YouTube + "GET IT ON Google Play" কার্ড
- পেমেন্ট সারি: "পেমেন্ট করুন" + bKash / Nagad / Visa কার্ড ব্যাজ
- কপিরাইট বার: `© 2026 Goodluck Publications. সর্বস্বত্ব সংরক্ষিত। · Design and Developed By Digital Webars` (digitalwebars.com লিংক)
- ডার্ক navy ব্যাকগ্রাউন্ড + কর্নারে সফট নীল ও লাল গ্লো

## PDF বই সেকশন (`/pdf`)

- হেডার মেইন মেনুতে "PDF বই" লিংক
- লিস্টিং: PDF বইয়ের গ্রিড, "ডাউনলোডেবল PDF" নীল ব্যাজ
- সিঙ্গেল PDF: একই লেআউট, লাল "Add to Cart" + নীল "নমুনা দেখুন"
- কেনার পর Thank You পেজে Supabase signed URL ডাউনলোড লিংক

## ডেটাবেস (Lovable Cloud)

- `categories` (id, name_bn, slug, parent_id)
- `authors` (id, name_bn, bio)
- `publishers` (id, name_bn)
- `books` (id, slug, title_bn, author_id, publisher_id, category_id, cover_url, original_price, sale_price, discount_pct, stock, description_md, type ['print'|'pdf'], pdf_file_path, sample_pdf_url, is_bestseller, is_new)
- `orders` (id, customer_name, phone, address, area, payment_method, subtotal, delivery_charge, total, status, created_at)
- `order_items` (id, order_id, book_id, qty, unit_price)
- Storage bucket: `pdf-books` (private, signed URL)
- MVP-তে কোনো অথ নয়; চেকআউট গেস্ট

## কম্পোনেন্ট

`Header`, `Footer`, `BookCard`, `CategorySidebar`, `BannerCarousel`, `ProductGallery`, `BundleBuy`, `RelatedBooks`, `CartContext`, `AddedToCartModal`, `PdfPreviewModal`, `RatingStars`, `PriceTag`

## ডেলিভারেবল ফেজ

1. Lovable Cloud enable + স্কিমা + seed (১৫–২০টা ডেমো বই, ৪–৫টা PDF) + লোগো ও কালার টোকেন
2. Header + Footer + হোমপেজ
3. বই লিস্টিং + ফিল্টার
4. সিঙ্গেল প্রোডাক্ট পেজ (সব মডাল সহ)
5. PDF সেকশন
6. কার্ট + চেকআউট + Thank You
7. SEO meta প্রতি রুটে

## প্রশ্ন

প্ল্যান অনুমোদন করলে আমি বিল্ড শুরু করব। Lovable Cloud (ডাটাবেস + PDF স্টোরেজ) enable করার অনুমতি দেবেন?
