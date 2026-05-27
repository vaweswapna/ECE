"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SplashScreen() {
  const router = useRouter();
  const [phase, setPhase] = useState("logo"); // logo | loading

  useEffect(() => {
    const t1 = setTimeout(() => setPhase("loading"), 800);
    return () => clearTimeout(t1);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => {
      const seenOnboarding = typeof window !== "undefined" && localStorage.getItem("onboarding_done") === "true";
      const hasAuth = typeof window !== "undefined" && (localStorage.getItem("guest") === "true" || localStorage.getItem("user") != null);
      if (!seenOnboarding) router.replace("/onboarding");
      else if (!hasAuth) router.replace("/auth");
      else router.replace("/home");
    }, 2500);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-amber-50">
      <div className="flex flex-col items-center gap-8">
        <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-amber-500 text-3xl font-bold text-white shadow-lg">
          E
        </div>
        <h1 className="text-2xl font-bold tracking-tight text-amber-900">Fashion Store</h1>
        {phase === "loading" && (
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-bounce rounded-full bg-amber-500 [animation-delay:-0.3s]" />
            <div className="h-2 w-2 animate-bounce rounded-full bg-amber-500 [animation-delay:-0.15s]" />
            <div className="h-2 w-2 animate-bounce rounded-full bg-amber-500" />
          </div>
        )}
      </div>
    </div>
  );
}
