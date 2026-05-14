import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/terms")({
  component: () => <div className="container mx-auto px-4 py-12 max-w-3xl"><h1 className="text-3xl font-bold border-l-4 border-primary pl-3 mb-4">টার্মস এন্ড কন্ডিশনস</h1><p className="text-muted-foreground">সাইট ব্যবহারের শর্তাবলি।</p></div>,
});
