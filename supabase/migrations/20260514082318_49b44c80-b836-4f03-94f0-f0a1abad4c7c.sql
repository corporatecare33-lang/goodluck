
-- Categories
CREATE TABLE public.categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_bn text NOT NULL,
  slug text NOT NULL UNIQUE,
  parent_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  sort_order int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.authors (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_bn text NOT NULL,
  bio text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.publishers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name_bn text NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TYPE public.book_type AS ENUM ('print','pdf');

CREATE TABLE public.books (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  title_bn text NOT NULL,
  subtitle_bn text,
  author_id uuid REFERENCES public.authors(id) ON DELETE SET NULL,
  publisher_id uuid REFERENCES public.publishers(id) ON DELETE SET NULL,
  category_id uuid REFERENCES public.categories(id) ON DELETE SET NULL,
  cover_url text,
  original_price numeric(10,2) NOT NULL,
  sale_price numeric(10,2) NOT NULL,
  stock int NOT NULL DEFAULT 100,
  description_md text,
  highlights text[],
  type public.book_type NOT NULL DEFAULT 'print',
  pdf_file_path text,
  sample_pdf_url text,
  page_count int,
  isbn text,
  is_bestseller boolean NOT NULL DEFAULT false,
  is_new boolean NOT NULL DEFAULT false,
  rating numeric(2,1) NOT NULL DEFAULT 0,
  review_count int NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX ON public.books (category_id);
CREATE INDEX ON public.books (type);
CREATE INDEX ON public.books (is_bestseller);
CREATE INDEX ON public.books (is_new);

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_no text NOT NULL UNIQUE DEFAULT 'GL-' || to_char(now(),'YYMMDD') || '-' || lpad((floor(random()*100000))::text,5,'0'),
  customer_name text NOT NULL,
  phone text NOT NULL,
  address text NOT NULL,
  area text NOT NULL,
  payment_method text NOT NULL,
  coupon_code text,
  subtotal numeric(10,2) NOT NULL,
  delivery_charge numeric(10,2) NOT NULL,
  total numeric(10,2) NOT NULL,
  status text NOT NULL DEFAULT 'pending',
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  book_id uuid NOT NULL REFERENCES public.books(id) ON DELETE RESTRICT,
  title_bn text NOT NULL,
  qty int NOT NULL,
  unit_price numeric(10,2) NOT NULL
);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.authors ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.publishers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;

CREATE POLICY "public read categories" ON public.categories FOR SELECT USING (true);
CREATE POLICY "public read authors" ON public.authors FOR SELECT USING (true);
CREATE POLICY "public read publishers" ON public.publishers FOR SELECT USING (true);
CREATE POLICY "public read books" ON public.books FOR SELECT USING (true);
CREATE POLICY "anyone can create orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "anyone can create order items" ON public.order_items FOR INSERT WITH CHECK (true);

-- ============== SEED ==============
INSERT INTO public.categories (name_bn, slug, sort_order) VALUES
('একাডেমিক বই','academic',1),
('ইসলামি বই','islamic',2),
('ইংরেজি ভাষার বই','english',3),
('ভর্তি প্রস্তুতি','admission',4),
('ছোটদের বই','kids',5),
('উপন্যাস','novel',6),
('PDF বই','pdf',7);

INSERT INTO public.publishers (name_bn) VALUES
('গুড লাক প্রকাশনী'),
('লাইভ একাডেমিক টিম'),
('সাইফুল ইসলাম প্রকাশনী');

INSERT INTO public.authors (name_bn, bio) VALUES
('সালেহ আহমেদ','ইংরেজি ভাষাবিদ ও শিক্ষাবিদ'),
('সাইফুল ইসলাম','লেখক ও গবেষক'),
('মুনজেরিন শহীদ','বহুল পঠিত শিক্ষাবিষয়ক লেখক'),
('হুমায়ূন আহমেদ','বাংলা সাহিত্যের কিংবদন্তি'),
('জাফর ইকবাল','বিজ্ঞান কথাসাহিত্যিক'),
('লাইভ একাডেমিক টিম','সম্পাদনা পর্ষদ');

-- Print books
INSERT INTO public.books (slug,title_bn,subtitle_bn,author_id,publisher_id,category_id,cover_url,original_price,sale_price,description_md,highlights,type,is_bestseller,is_new,rating,review_count,page_count)
SELECT v.slug, v.title_bn, v.subtitle_bn,
  (SELECT id FROM public.authors WHERE name_bn = v.author_name),
  (SELECT id FROM public.publishers WHERE name_bn = v.publisher_name),
  (SELECT id FROM public.categories WHERE slug = v.cat_slug),
  v.cover_url, v.original_price, v.sale_price, v.description_md, v.highlights,
  v.type::public.book_type, v.is_bestseller, v.is_new, v.rating, v.review_count, v.page_count
FROM (VALUES
('english-wizard-grammar','English Wizard Grammar','A Complete & Exclusive Solution for English Language & Grammar','লাইভ একাডেমিক টিম','লাইভ একাডেমিক টিম','english','https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=600',1100::numeric,550::numeric,'BCS-সহ সকল প্রকার পরীক্ষায় সফলতার জন্য একটি সম্পূর্ণ ইংরেজি গ্রন্থ।',ARRAY['নতুন নতুন Term ও Technique','নতুন Rule-এ Packet আকারে সাজানো','কঠিন Topic-এর সহজ ব্যাখ্যা','MCQ App ও Website-এ Video Tutorial','Magic Rules of English Pronunciation'],'print',true,true,4.7::numeric,1751,720),
('bcs-preliminary-analysis','BCS Preliminary Analysis','সাম্প্রতিক বিসিএস এর পূর্ণাঙ্গ বিশ্লেষণ','সাইফুল ইসলাম','গুড লাক প্রকাশনী','admission','https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=600',790::numeric,590::numeric,'বিসিএস প্রিলিমিনারি প্রস্তুতির জন্য পূর্ণাঙ্গ গাইড।',ARRAY['বিগত বছরের প্রশ্ন','বিষয়ভিত্তিক বিশ্লেষণ','মডেল টেস্ট'],'print',false,false,4.5::numeric,420,560),
('vocab-therapy','VOCAB Therapy','ইংলিশ মূলপাঠের বোনাস','সাইফুল ইসলাম','সাইফুল ইসলাম প্রকাশনী','english','https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600',299::numeric,199::numeric,'প্রতিদিন ব্যবহৃত শব্দ সহজে শেখার অনন্য বই।',ARRAY['দৈনন্দিন শব্দভাণ্ডার','উচ্চারণ গাইড','ব্যবহারিক উদাহরণ'],'print',true,false,4.6::numeric,892,180),
('english-therapy','English Therapy','ইংলিশ দুর্বলদের জন্য সম্পূর্ণ সমাধান','সাইফুল ইসলাম','সাইফুল ইসলাম প্রকাশনী','english','https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600',599::numeric,499::numeric,'যারা ইংরেজিতে দুর্বল তাদের জন্য একদম শুরু থেকে।',ARRAY['Step-by-Step পাঠ','সহজ ব্যাখ্যা','অনুশীলনী'],'print',true,false,4.5::numeric,1751,420),
('shobar-jonno-vocabulary','সবার জন্য Vocabulary',NULL,'মুনজেরিন শহীদ','গুড লাক প্রকাশনী','english','https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?w=600',440::numeric,359::numeric,'সব শ্রেণির পাঠকের জন্য Vocabulary শেখার বই।',ARRAY['থিম-ভিত্তিক শব্দ','উচ্চারণ','মুখস্থ পদ্ধতি'],'print',false,true,4.4::numeric,1899,260),
('ghore-bose-spoken-english','ঘরে বসে Spoken English',NULL,'মুনজেরিন শহীদ','গুড লাক প্রকাশনী','english','https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600',360::numeric,299::numeric,'বাড়িতে বসেই ইংরেজি বলা শিখুন।',ARRAY['কথোপকথন','দৈনন্দিন বাক্য','অডিও সাপোর্ট'],'print',true,false,4.6::numeric,4027,300),
('common-mistake-english','Common Mistake in English','বাংলা সংস্করণ','লাইভ একাডেমিক টিম','লাইভ একাডেমিক টিম','english','https://images.unsplash.com/photo-1509266272358-7701da638078?w=600',175::numeric,89::numeric,'ইংরেজি লেখায় ও কথায় সাধারণ ভুল ও সংশোধন।',ARRAY['বাক্য সংশোধন','গ্রামার টিপস','উদাহরণ'],'print',false,false,4.3::numeric,9,180),
('cliffs-toefl-grammar','ক্লিফস টোয়েফল গ্রামার',NULL,'লাইভ একাডেমিক টিম','লাইভ একাডেমিক টিম','english','https://images.unsplash.com/photo-1535905557558-afc4877a26fc?w=600',480::numeric,199::numeric,'TOEFL পরীক্ষার গ্রামার অংশের পূর্ণাঙ্গ প্রস্তুতি।',ARRAY['গ্রামার রুলস','মডেল প্রশ্ন','অনুশীলনী'],'print',false,false,4.0::numeric,9,340),
('kids-spoken-english','কিডস স্পোকেন ইংলিশ','মাহফুজ আলম','লাইভ একাডেমিক টিম','গুড লাক প্রকাশনী','kids','https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600',450::numeric,310::numeric,'ছোটদের জন্য মজার মজার ইংলিশ স্পোকেন বই।',ARRAY['রঙিন ছবি','সহজ বাক্য','গল্প'],'print',true,true,4.5::numeric,210,150),
('katha-katha-english-shikhun','কথায় কথায় ইংরেজি শিখুন','মাহফুজ আলম','মুনজেরিন শহীদ','গুড লাক প্রকাশনী','english','https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=600',250::numeric,129::numeric,'কথায় কথায় ইংরেজি শেখার সহজ উপায়।',ARRAY['দৈনন্দিন কথোপকথন','বাংলা থেকে ইংরেজি','অনুশীলনী'],'print',false,false,5.0::numeric,3,200),
('amar-asher-krishi','আমার আশের কৃষি',NULL,'সালেহ আহমেদ','গুড লাক প্রকাশনী','novel','https://images.unsplash.com/photo-1589998059171-988d887df646?w=600',175::numeric,159::numeric,'কৃষিকাজ ও গ্রামীণ জীবনের গল্প।',ARRAY['গ্রামীণ জীবন','চাষাবাদ পদ্ধতি'],'print',false,false,4.0::numeric,12,180),
('nobiyo-jibon-kotha','নবীয় জীবন কথা',NULL,'সাইফুল ইসলাম','গুড লাক প্রকাশনী','islamic','https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=600',400::numeric,309::numeric,'নবী রাসূলদের জীবনের শিক্ষণীয় ঘটনা।',ARRAY['নবী জীবনী','শিক্ষণীয় ঘটনা'],'print',false,false,4.4::numeric,15,420),
('islami-itihash','তাফাতীয় ইতিহাস (১ম খণ্ড)',NULL,'সাইফুল ইসলাম','গুড লাক প্রকাশনী','islamic','https://images.unsplash.com/photo-1585036156171-384164a8c675?w=600',900::numeric,450::numeric,'ইসলামের ইতিহাসের পূর্ণাঙ্গ আলোচনা।',ARRAY['ইসলামের ইতিহাস','খিলাফত যুগ'],'print',false,false,4.6::numeric,30,520),
('islam-shokol-jonno','ইসলাম সবার জন্য',NULL,'সাইফুল ইসলাম','গুড লাক প্রকাশনী','islamic','https://images.unsplash.com/photo-1604866830893-c13cafa515d5?w=600',160::numeric,80::numeric,'ইসলামের মৌলিক বিষয়ের সরল উপস্থাপনা।',ARRAY['মৌলিক ইসলাম','সহজ ভাষা'],'print',false,true,4.7::numeric,21,200),
('chader-bondhu','চাঁদের বন্ধু',NULL,'হুমায়ূন আহমেদ','গুড লাক প্রকাশনী','novel','https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=600',350::numeric,280::numeric,'হুমায়ূন আহমেদের জনপ্রিয় কিশোর উপন্যাস।',ARRAY['কিশোর উপন্যাস','মজার গল্প'],'print',true,false,4.8::numeric,1500,250)
) AS v(slug,title_bn,subtitle_bn,author_name,publisher_name,cat_slug,cover_url,original_price,sale_price,description_md,highlights,type,is_bestseller,is_new,rating,review_count,page_count);

-- PDF books
INSERT INTO public.books (slug,title_bn,subtitle_bn,author_id,publisher_id,category_id,cover_url,original_price,sale_price,description_md,highlights,type,sample_pdf_url,is_new,rating,review_count,page_count)
SELECT v.slug, v.title_bn, v.subtitle_bn,
  (SELECT id FROM public.authors WHERE name_bn = v.author_name),
  (SELECT id FROM public.publishers WHERE name_bn = v.publisher_name),
  (SELECT id FROM public.categories WHERE slug = v.cat_slug),
  v.cover_url, v.original_price, v.sale_price, v.description_md, v.highlights,
  v.type::public.book_type, v.sample_pdf_url, v.is_new, v.rating, v.review_count, v.page_count
FROM (VALUES
('pdf-bcs-shortcut','BCS Preliminary শর্টকাট PDF','দ্রুত প্রস্তুতির জন্য সংক্ষিপ্ত নোট','সাইফুল ইসলাম','গুড লাক প্রকাশনী','pdf','https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=600',300::numeric,150::numeric,'BCS এর গুরুত্বপূর্ণ টপিকের শর্টকাট নোট PDF।',ARRAY['৩০০+ পৃষ্ঠা','দ্রুত রিভিশন','মোবাইলে পড়া যায়'],'pdf','#',true,4.6::numeric,120,320),
('pdf-english-grammar','English Grammar Mastery PDF','ফাউন্ডেশন থেকে অ্যাডভান্সড','লাইভ একাডেমিক টিম','লাইভ একাডেমিক টিম','pdf','https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=600',400::numeric,200::numeric,'ইংরেজি গ্রামারের সম্পূর্ণ PDF গাইড।',ARRAY['সব Tense','Voice & Narration','Practice Test'],'pdf','#',true,4.7::numeric,210,450),
('pdf-vocab-builder','Vocab Builder PDF','৫০০০+ শব্দ','মুনজেরিন শহীদ','গুড লাক প্রকাশনী','pdf','https://images.unsplash.com/photo-1532153975070-2e9ab71f1b14?w=600',250::numeric,99::numeric,'৫০০০+ ইংরেজি শব্দের PDF বই।',ARRAY['৫০০০+ শব্দ','উচ্চারণ','উদাহরণ বাক্য'],'pdf','#',false,4.5::numeric,300,200),
('pdf-islamic-stories','ইসলামি গল্প সংকলন PDF',NULL,'সাইফুল ইসলাম','গুড লাক প্রকাশনী','pdf','https://images.unsplash.com/photo-1585036156171-384164a8c675?w=600',150::numeric,75::numeric,'নবী-রাসুলদের জীবনের শিক্ষণীয় গল্প PDF।',ARRAY['৫০+ গল্প','শিক্ষণীয় বার্তা','ইলাস্ট্রেশন'],'pdf','#',true,4.8::numeric,180,220)
) AS v(slug,title_bn,subtitle_bn,author_name,publisher_name,cat_slug,cover_url,original_price,sale_price,description_md,highlights,type,sample_pdf_url,is_new,rating,review_count,page_count);
