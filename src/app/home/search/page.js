"use client";

import { useSearchParams } from "next/navigation";
import { useMemo } from "react";
import Link from "next/link";
import { ALL_PRODUCTS, CATEGORY_IMAGES } from "@/lib/mockData";

const CATEGORY_LABELS = {
  sarees: "Sarees",
  shirts: "Shirts",
  fabrics: "Fabrics",
  "kids-wear": "Kids Wear",
};

export default function SearchPage() {
  const searchParams = useSearchParams();
  const q = (searchParams.get("q") || "").trim().toLowerCase();

  const results = useMemo(() => {
    if (!q) return [];
    return ALL_PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        (p.fabric && p.fabric.toLowerCase().includes(q)) ||
        (CATEGORY_LABELS[p.category] && CATEGORY_LABELS[p.category].toLowerCase().includes(q))
    );
  }, [q]);

  return (
    <main className="pb-8">
      <section className="px-4 py-4">
        <h1 className="text-lg font-semibold text-amber-900">
          {q ? `Search results for "${q}"` : "Search"}
        </h1>
        {q && (
          <p className="mt-1 text-sm text-amber-700">
            {results.length} {results.length === 1 ? "product" : "products"} found
          </p>
        )}
      </section>

      {!q ? (
        <div className="px-4 text-sm text-amber-600">
          Enter a search term in the navbar to find products by name, fabric, or category.
        </div>
      ) : results.length === 0 ? (
        <div className="px-4 py-8 text-center text-sm text-amber-700">
          No products found. Try different keywords (e.g. cotton, silk, saree, shirt).
        </div>
      ) : (
        <section className="px-4">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {results.map((p) => {
              const categoryName = CATEGORY_LABELS[p.category] || p.category;
              const originalPrice =
                p.discount != null
                  ? Math.round((p.price * 100) / (100 - p.discount))
                  : null;
              return (
                <Link
                  key={`${p.category}-${p.id}`}
                  href={`/home/product/${p.id}`}
                  className="group overflow-hidden rounded-lg border border-amber-200/80 bg-white p-0 shadow-sm transition hover:border-amber-300 hover:shadow-md"
                >
                  <div className="relative aspect-[3/4] overflow-hidden bg-amber-50">
                    <img
                      src={CATEGORY_IMAGES[p.category] || CATEGORY_IMAGES["shirts"]}
                      alt={p.name}
                      className="h-full w-full object-cover transition group-hover:scale-[1.02]"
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
                      <span className="text-sm font-bold text-amber-900">{p.priceLabel}</span>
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
      )}
    </main>
  );
}
