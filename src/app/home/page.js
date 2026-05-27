"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORIES, ALL_PRODUCTS, CATEGORY_IMAGES } from "@/lib/mockData";

const CATEGORY_LABELS = {
  sarees: "Sarees",
  shirts: "Shirts",
  fabrics: "Fabrics",
  "kids-wear": "Kids Wear",
};

const OFFERS = [
  {
    label: "Limited offer",
    title: "Flat 20% off on first order",
    subtitle: "Use code WELCOME20",
    gradientFrom: "from-amber-400",
    gradientTo: "to-amber-600",
  },
  {
    label: "Weekend deal",
    title: "Buy 2, get 1 free",
    subtitle: "Auto-applied at checkout",
    gradientFrom: "from-rose-400",
    gradientTo: "to-orange-500",
  },
  {
    label: "Festive special",
    title: "Extra 15% off on sarees",
    subtitle: "Use code FESTIVE15",
    gradientFrom: "from-amber-500",
    gradientTo: "to-emerald-500",
  },
];

export default function HomePage() {
  const [offerIndex, setOfferIndex] = useState(0);
  const [activeFilter, setActiveFilter] = useState("all");

  useEffect(() => {
    const id = setInterval(
      () => setOfferIndex((i) => (i + 1) % OFFERS.length),
      4000
    );
    return () => clearInterval(id);
  }, []);

  const currentOffer = OFFERS[offerIndex];
  const filteredProducts =
    activeFilter === "all"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((p) => p.category === activeFilter);

  return (
    <main className="pb-10 bg-gradient-to-b from-amber-50/80 via-amber-50 to-white">
      <div className="mx-auto max-w-6xl space-y-8 px-4">
        {/* Hero / offers */}
        <section className="pt-4 grid gap-4 md:grid-cols-[2fr,1.3fr] items-stretch">
          <div
            className={`relative overflow-hidden rounded-3xl bg-gradient-to-r p-6 sm:p-7 text-white shadow-lg transition-all duration-500 ${currentOffer.gradientFrom} ${currentOffer.gradientTo}`}
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/80">
              {currentOffer.label}
            </p>
            <h2 className="mt-1 text-2xl font-bold sm:text-3xl">
              {currentOffer.title}
            </h2>
            <p className="mt-2 text-sm sm:text-base text-white/90">
              {currentOffer.subtitle}
            </p>
            <button
              type="button"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-amber-700 shadow-sm transition hover:bg-white"
            >
              Shop offers
              <span aria-hidden="true">→</span>
            </button>
            <div className="mt-4 flex gap-1.5">
              {OFFERS.map((_, idx) => (
                <span
                  key={idx}
                  className={`h-1.5 w-4 rounded-full transition ${
                    idx === offerIndex ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-rows-3">
            <div className="rounded-2xl border border-amber-100 bg-white/90 p-3 shadow-sm">
              <p className="text-xs font-semibold text-amber-900">
                Free delivery over ₹999
              </p>
              <p className="mt-1 text-[11px] text-amber-700">
                Fast shipping on all prepaid orders.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-100 bg-white/90 p-3 shadow-sm">
              <p className="text-xs font-semibold text-amber-900">
                Easy returns
              </p>
              <p className="mt-1 text-[11px] text-amber-700">
                Hassle‑free 7 day return policy.
              </p>
            </div>
            <div className="rounded-2xl border border-amber-100 bg-white/90 p-3 shadow-sm">
              <p className="text-xs font-semibold text-amber-900">
                Best‑selling picks
              </p>
              <p className="mt-1 text-[11px] text-amber-700">
                Curated looks updated every week.
              </p>
            </div>
          </div>
        </section>

        {/* Categories */}
        <section>
          <div className="mb-3 flex items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-amber-900">
              Shop by category
            </h3>
            <span className="hidden text-[11px] text-amber-600 sm:inline">
              Tap a category to explore all styles
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.id}
                href={`/home/category/${cat.slug}`}
                className="group flex flex-col items-center justify-center rounded-2xl border border-amber-200 bg-white/95 py-4 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md"
              >
                <div className="h-14 w-14 overflow-hidden rounded-full bg-amber-50">
                  <img
                    src={CATEGORY_IMAGES[cat.slug] || CATEGORY_IMAGES["shirts"]}
                    alt={cat.name}
                    className="h-full w-full object-cover transition group-hover:scale-[1.05]"
                    loading="lazy"
                  />
                </div>
                <span className="mt-2 text-sm font-medium text-amber-900">
                  {cat.name}
                </span>
                <span className="mt-0.5 text-[11px] text-amber-600">
                  View collection →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Trending / New Arrivals */}
        <section className="pb-2">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-lg font-semibold text-amber-900">
              Trending / New Arrivals
            </h3>
            <div className="flex flex-wrap gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => setActiveFilter("all")}
                className={`rounded-full px-3 py-1 ${
                  activeFilter === "all"
                    ? "bg-amber-500 text-white"
                    : "bg-amber-100 text-amber-800"
                }`}
              >
                All
              </button>
              {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveFilter(key)}
                  className={`rounded-full px-3 py-1 capitalize ${
                    activeFilter === key
                      ? "bg-amber-500 text-white"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {filteredProducts.map((p) => {
              const categoryName = CATEGORY_LABELS[p.category] || p.category;
              const originalPrice =
                p.discount != null
                  ? Math.round((p.price * 100) / (100 - p.discount))
                  : null;
              return (
                <Link
                  key={`${p.category}-${p.id}`}
                  href={`/home/product/${p.id}`}
                  className="group overflow-hidden rounded-lg border border-amber-200/80 bg-white p-0 shadow-sm transition hover:-translate-y-0.5 hover:border-amber-300 hover:shadow-md"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-amber-50">
                    <img
                      src={CATEGORY_IMAGES[p.category] || CATEGORY_IMAGES["shirts"]}
                      alt={p.name}
                      className="h-full w-full object-cover transition group-hover:scale-[1.03]"
                      loading="lazy"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                    {p.discount != null && (
                      <span className="absolute left-1.5 top-1.5 rounded bg-amber-500 px-1 py-0.5 text-[9px] font-semibold text-white">
                        {p.discount}% OFF
                      </span>
                    )}
                    <span className="absolute right-1.5 top-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[9px] font-medium text-amber-800 shadow-sm">
                      {categoryName}
                    </span>
                  </div>
                  <div className="p-2">
                    <p className="line-clamp-2 min-h-[2rem] text-[12px] font-medium text-amber-900 group-hover:text-amber-700">
                      {p.name}
                    </p>
                    <p className="mt-0.5 text-[10px] text-amber-600">
                      {p.fabric} · {categoryName}
                    </p>
                    <div className="mt-1 flex items-center gap-1.5">
                      <span className="text-sm font-bold text-amber-900">
                        {p.priceLabel}
                      </span>
                      {originalPrice != null && (
                        <span className="text-[10px] text-amber-500 line-through">
                          ₹{originalPrice.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </main>
  );
}