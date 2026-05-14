import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useCart, bdt } from "@/lib/cart";
import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/checkout")({
  component: Checkout,
});

function Checkout() {
  const { items, subtotal, clear } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    customer_name: "",
    phone: "",
    address: "",
    area: "inside",
    payment_method: "cod",
    coupon_code: "",
  });

  const delivery = form.area === "inside" ? 60 : 120;
  const total = subtotal + delivery;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;
    setLoading(true);
    try {
      const { data, error } = await supabase.rpc("create_order", {
        p_customer_name: form.customer_name,
        p_phone: form.phone,
        p_address: form.address,
        p_area: form.area,
        p_payment_method: form.payment_method,
        p_coupon_code: form.coupon_code || "",
        p_subtotal: subtotal,
        p_delivery_charge: delivery,
        p_total: total,
        p_items: items.map((i) => ({
          book_id: i.id,
          title_bn: i.title_bn,
          qty: i.qty,
          unit_price: i.unit_price,
        })),
      });
      if (error) throw error;
      const order = Array.isArray(data) ? data[0] : data;
      if (!order?.order_no) throw new Error("অর্ডার নম্বর তৈরি হয়নি");

      navigate({ to: "/thank-you", search: { order: order.order_no } });
      setTimeout(() => clear(), 100);
    } catch (err: any) {
      alert("অর্ডার করতে সমস্যা হয়েছে: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return <div className="container mx-auto py-16 text-center">কার্ট খালি।</div>;
  }

  return (
    <form onSubmit={submit} className="container mx-auto px-3 py-6 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white border rounded-lg p-5">
          <h2 className="font-bold text-lg mb-4">ডেলিভারি তথ্য</h2>
          <div className="space-y-3">
            <input required placeholder="আপনার নাম *" value={form.customer_name} onChange={(e) => setForm({...form, customer_name: e.target.value})} className="w-full border rounded px-3 py-2" />
            <input required placeholder="মোবাইল নম্বর *" value={form.phone} onChange={(e) => setForm({...form, phone: e.target.value})} className="w-full border rounded px-3 py-2" />
            <textarea required placeholder="সম্পূর্ণ ঠিকানা *" rows={3} value={form.address} onChange={(e) => setForm({...form, address: e.target.value})} className="w-full border rounded px-3 py-2" />
            <div className="grid grid-cols-2 gap-3">
              <label className={`border rounded p-3 cursor-pointer ${form.area === "inside" ? "border-primary bg-primary/5" : ""}`}>
                <input type="radio" name="area" checked={form.area === "inside"} onChange={() => setForm({...form, area: "inside"})} className="mr-2" />
                ঢাকার ভিতরে (৳60)
              </label>
              <label className={`border rounded p-3 cursor-pointer ${form.area === "outside" ? "border-primary bg-primary/5" : ""}`}>
                <input type="radio" name="area" checked={form.area === "outside"} onChange={() => setForm({...form, area: "outside"})} className="mr-2" />
                ঢাকার বাইরে (৳120)
              </label>
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-lg p-5">
          <h2 className="font-bold text-lg mb-4">পেমেন্ট মেথড</h2>
          <div className="space-y-2">
            {[{v:"cod",l:"ক্যাশ অন ডেলিভারি"},{v:"bkash",l:"bKash"},{v:"nagad",l:"নগদ"}].map((p) => (
              <label key={p.v} className={`block border rounded p-3 cursor-pointer ${form.payment_method === p.v ? "border-primary bg-primary/5" : ""}`}>
                <input type="radio" name="pm" checked={form.payment_method === p.v} onChange={() => setForm({...form, payment_method: p.v})} className="mr-2" />
                {p.l}
              </label>
            ))}
          </div>
        </div>

        <input placeholder="কুপন কোড (অপশনাল)" value={form.coupon_code} onChange={(e) => setForm({...form, coupon_code: e.target.value})} className="w-full border rounded px-3 py-2" />
      </div>

      <aside className="bg-white border rounded-lg p-4 h-fit sticky top-4">
        <h2 className="font-bold mb-4">অর্ডার সারাংশ</h2>
        <div className="space-y-2 text-sm max-h-64 overflow-auto">
          {items.map((i) => (
            <div key={i.id} className="flex justify-between gap-2">
              <span className="line-clamp-1">{i.title_bn} × {i.qty}</span>
              <span className="font-medium shrink-0">{bdt(i.unit_price * i.qty)}</span>
            </div>
          ))}
        </div>
        <div className="border-t mt-3 pt-3 space-y-1.5 text-sm">
          <div className="flex justify-between"><span>সাবটোটাল</span><span>{bdt(subtotal)}</span></div>
          <div className="flex justify-between"><span>ডেলিভারি</span><span>{bdt(delivery)}</span></div>
          <div className="flex justify-between font-bold text-lg pt-2 border-t"><span>মোট</span><span className="text-primary">{bdt(total)}</span></div>
        </div>
        <button type="submit" disabled={loading} className="w-full mt-4 bg-primary hover:bg-primary/90 disabled:opacity-50 text-primary-foreground font-semibold py-3 rounded">
          {loading ? "অর্ডার হচ্ছে..." : "অর্ডার করুন"}
        </button>
      </aside>
    </form>
  );
}
