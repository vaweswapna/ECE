"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
const slides = [
  {
    title: "Browse latest fashion",
    subtitle: "Discover sarees, shirts, fabrics & kids wear in one place.",
    icon: "👗",
  },
  {
    title: "Easy checkout",
    subtitle: "Simple, secure payment and delivery at your doorstep.",
    icon: "🛒",
  },
  {
    title: "Track your orders",
    subtitle: "Stay updated from order to delivery.",
    icon: "📦",
  },
];

export default function OnboardingPage() {
  const router = useRouter();
  const [index, setIndex] = useState(0);

  const finish = () => {
    if (typeof window !== "undefined") localStorage.setItem("onboarding_done", "true");
    router.replace("/auth");
  };

  return (
    <div className="flex min-h-screen flex-col bg-amber-50">
      <div className="flex flex-1 flex-col items-center justify-center px-8 py-12">
        <div className="mb-8 text-6xl">{slides[index].icon}</div>
        <h2 className="mb-3 text-center text-2xl font-bold text-amber-900">{slides[index].title}</h2>
        <p className="max-w-xs text-center text-amber-800/80">{slides[index].subtitle}</p>
      </div>
      <div className="flex items-center justify-center gap-2 pb-6">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all ${i === index ? "w-6 bg-amber-500" : "w-2 bg-amber-300"}`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
      <div className="flex gap-3 px-6 pb-10">
        {index < slides.length - 1 ? (
          <>
            <button
              onClick={() => setIndex((i) => Math.min(i + 1, slides.length - 1))}
              className="flex-1 rounded-xl bg-amber-200 py-3 font-medium text-amber-900"
            >
              Next
            </button>
            <button
              onClick={finish}
              className="rounded-xl border border-amber-400 px-4 py-3 font-medium text-amber-800"
            >
              Skip
            </button>
          </>
        ) : (
          <button
            onClick={finish}
            className="w-full rounded-xl bg-amber-500 py-3 font-medium text-white"
          >
            Get Started
          </button>
        )}
      </div>
    </div>
  );
}
