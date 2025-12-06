"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import type { User } from "@supabase/supabase-js";

export default function Topbar() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [initialLoading, setInitialLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function loadUser() {
      const { data, error } = await supabase.auth.getUser();
      if (error) console.error("Topbar getUser error:", error);

      if (mounted) {
        setUser(data.user ?? null);
        setInitialLoading(false);
      }
    }

    loadUser();

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;
        setUser(session?.user ?? null);
      }
    );

    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, []);

  function handleLogin() {
    router.push("/login");
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  const Avatar = ({ email }: { email: string }) => {
    const letter = email?.[0]?.toUpperCase() ?? "U";

    return (
      <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-900 text-slate-50 text-xs font-semibold shadow-sm">
        {letter}
      </div>
    );
  };

  // stato loading: barra stile macOS con placeholder leggero
  if (initialLoading) {
    return (
      <header className="h-14 flex items-center justify-between px-6 border-b border-slate-200/60 bg-white/70 backdrop-blur-md">
        <div className="text-sm font-semibold tracking-[-0.02em] text-slate-800">
          Dashboard aziendale
        </div>
        <div className="flex items-center gap-3">
          <div className="h-7 w-24 rounded-full bg-slate-200/60 animate-pulse" />
        </div>
      </header>
    );
  }

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-slate-200/60 bg-white/70 backdrop-blur-md">
      {/* Left: “title” super sobrio */}
      <div className="flex items-center gap-2">
        <div className="h-5 w-5 rounded-md bg-slate-900" />
        <span className="text-sm font-semibold tracking-[-0.02em] text-slate-800">
          Company Dashboard
        </span>
      </div>

      {/* Right: stato utente stile macOS control center */}
      <div className="flex items-center gap-3">
        {user ? (
          <>
            <div className="flex items-center gap-2 rounded-full bg-slate-100/80 px-2.5 py-1 shadow-sm">
              <Avatar email={user.email ?? ""} />
              <span className="max-w-[160px] truncate text-xs text-slate-700">
                {user.email}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="rounded-full border border-slate-300/80 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100/80 hover:border-slate-400 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <button
            onClick={handleLogin}
            className="rounded-full border border-slate-300/80 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-100/80 hover:border-slate-400 transition"
          >
            Login
          </button>
        )}
      </div>
    </header>
  );
}
