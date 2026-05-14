import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/return-policy")({
  component: () => <div className="container mx-auto px-4 py-12 max-w-3xl"><h1 className="text-3xl font-bold border-l-4 border-primary pl-3 mb-4">রিটার্ন এবং রিফান্ড পলিসি</h1><p className="text-muted-foreground">পণ্য পাওয়ার ৩ দিনের মধ্যে রিটার্ন করা যাবে।</p></div>,
});
