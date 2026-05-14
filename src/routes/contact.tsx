import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "যোগাযোগ — Goodluck Publications" }] }),
  component: () => (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <h1 className="text-3xl font-bold border-l-4 border-primary pl-3 mb-4">যোগাযোগ</h1>
      <p>হটলাইন: <strong className="text-primary">16297</strong></p>
      <p>ইমেইল: support@goodluckpub.com</p>
      <p>ঠিকানা: ৩৮/২ বাংলাবাজার, ঢাকা-১১০০</p>
    </div>
  ),
});
