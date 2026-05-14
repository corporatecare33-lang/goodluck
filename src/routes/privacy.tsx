import { createFileRoute } from "@tanstack/react-router";
export const Route = createFileRoute("/privacy")({
  component: () => <div className="container mx-auto px-4 py-12 max-w-3xl"><h1 className="text-3xl font-bold border-l-4 border-primary pl-3 mb-4">গোপনীয়তা নীতি</h1><p className="text-muted-foreground">আপনার ব্যক্তিগত তথ্য সুরক্ষিত রাখতে আমরা প্রতিশ্রুতিবদ্ধ।</p></div>,
});
