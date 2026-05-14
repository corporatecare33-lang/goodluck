import { createFileRoute, Link } from "@tanstack/react-router";
import { useCart, bdt } from "@/lib/cart";
import { Trash2, Minus, Plus } from "lucide-react";

export const Route = createFileRoute("/cart")({
  component: CartPage,
});

function CartPage() {
  const { items, remove, setQty, subtotal } = useCart();
  const delivery = items.length > 0 ? 60 : 0;

  if (items.length === 0) {
    return (
      <div className="container mx-auto px-3 py-16 text-center">
        <h1 className="text-2xl font-bold">আপনার কার্ট খালি</h1>
        <Link to="/books" className="inline-block mt-4 bg-primary text-primary-foreground font-semibold px-6 py-3 rounded">কেনাকাটা শুরু করুন</Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-3 py-6 grid lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white border rounded-lg">
        <div className="px-4 py-3 border-b font-bold">আমার কার্ট ({items.length} আইটেম)</div>
        {items.map((it) => (
          <div key={it.id} className="flex gap-3 p-4 border-b">
            {it.cover_url && <img src={it.cover_url} alt="" className="w-16 h-20 object-cover rounded" />}
            <div className="flex-1">
              <div className="font-medium text-sm">{it.title_bn}</div>
              <div className="text-primary font-bold mt-1">{bdt(it.unit_price)}</div>
              <div className="mt-2 flex items-center gap-3">
                <div className="flex items-center border rounded">
                  <button onClick={() => setQty(it.id, it.qty - 1)} className="p-1.5"><Minus className="h-3 w-3" /></button>
                  <span className="px-3 text-sm">{it.qty}</span>
                  <button onClick={() => setQty(it.id, it.qty + 1)} className="p-1.5"><Plus className="h-3 w-3" /></button>
                </div>
                <button onClick={() => remove(it.id)} className="text-muted-foreground hover:text-primary"><Trash2 className="h-4 w-4" /></button>
              </div>
            </div>
            <div className="text-right font-bold">{bdt(it.unit_price * it.qty)}</div>
          </div>
        ))}
      </div>

      <aside className="bg-white border rounded-lg p-4 h-fit sticky top-4">
        <h2 className="font-bold mb-4">চেকআউট সারাংশ</h2>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span>সাবটোটাল</span><span>{bdt(subtotal)}</span></div>
          <div className="flex justify-between"><span>ডেলিভারি চার্জ</span><span>{bdt(delivery)}</span></div>
          <div className="flex justify-between font-bold text-lg pt-2 border-t"><span>সর্বমোট</span><span className="text-primary">{bdt(subtotal + delivery)}</span></div>
        </div>
        <Link to="/checkout" className="block w-full mt-4 bg-primary text-primary-foreground font-semibold py-3 rounded text-center">
          অর্ডার করতে এগিয়ে যান
        </Link>
      </aside>
    </div>
  );
}
