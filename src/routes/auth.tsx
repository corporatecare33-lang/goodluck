import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/" });
    });
  }, [navigate]);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success("সফলভাবে লগইন হয়েছে");
        navigate({ to: "/" });
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
            data: { full_name: name },
          },
        });
        if (error) throw error;
        toast.success("একাউন্ট তৈরি হয়েছে! এখন লগইন করুন।");
        setMode("login");
      }
    } catch (err: any) {
      toast.error(err.message ?? "কিছু সমস্যা হয়েছে");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-muted/30">
      <main className="flex items-center justify-center px-4 py-10 min-h-[70vh]">
        <div className="w-full max-w-md bg-white rounded-lg shadow-sm border p-6 md:p-8">
          <div className="flex border-b mb-6">
            <button
              onClick={() => setMode("login")}
              className={`flex-1 py-2.5 text-sm font-semibold border-b-2 transition ${mode === "login" ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}
            >
              লগইন
            </button>
            <button
              onClick={() => setMode("register")}
              className={`flex-1 py-2.5 text-sm font-semibold border-b-2 transition ${mode === "register" ? "border-primary text-primary" : "border-transparent text-muted-foreground"}`}
            >
              রেজিস্টার
            </button>
          </div>

          <h1 className="text-2xl font-bold mb-1">
            {mode === "login" ? "স্বাগতম!" : "নতুন একাউন্ট"}
          </h1>
          <p className="text-sm text-muted-foreground mb-5">
            {mode === "login" ? "আপনার একাউন্টে লগইন করুন" : "Goodluck Publications এ যোগ দিন"}
          </p>

          <form onSubmit={onSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label className="text-sm font-medium block mb-1">নাম</label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:border-primary"
                  placeholder="আপনার পূর্ণ নাম"
                />
              </div>
            )}
            <div>
              <label className="text-sm font-medium block mb-1">ইমেইল</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:border-primary"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">পাসওয়ার্ড</label>
              <input
                required
                type="password"
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border rounded-md px-3 py-2 text-sm outline-none focus:border-primary"
                placeholder="••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-primary-foreground py-2.5 rounded-md font-semibold hover:bg-primary/90 transition disabled:opacity-60"
            >
              {loading ? "অপেক্ষা করুন..." : mode === "login" ? "লগইন করুন" : "একাউন্ট তৈরি করুন"}
            </button>
          </form>

          <p className="text-xs text-center text-muted-foreground mt-5">
            <Link to="/" className="hover:text-primary">← হোমে ফিরুন</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
