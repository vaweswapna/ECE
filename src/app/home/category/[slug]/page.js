"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useMemo, useEffect } from "react";
import { CATEGORIES, PRODUCTS_BY_CATEGORY, FILTER_OPTIONS, CATEGORY_IMAGES } from "@/lib/mockData";
import { ChevronLeftIcon, FunnelIcon } from "@heroicons/react/24/outline";

function FilterBottomSheet({ open, onClose, filters, setFilters, categorySlug, onApply }) {
  const products = PRODUCTS_BY_CATEGORY[categorySlug] || [];
  const priceRange = useMemo(() => {
    if (!products.length) return [0, 5000];
    const prices = products.map((p) => p.price);
    return [Math.min(...prices), Math.max(...prices)];
  }, [products]);
  const sizes = useMemo(() => {
    const set = new Set();
    products.forEach((p) => (p.sizes || []).forEach((s) => set.add(s)));
    return Array.from(set);
  }, [products]);
  const fabrics = useMemo(() => {
    const set = new Set();
    products.forEach((p) => p.fabric && set.add(p.fabric));
    return Array.from(set);
  }, [products]);

  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-x-0 bottom-0 z-50 max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-amber-100 bg-white px-4 py-3">
          <h3 className="text-lg font-semibold text-amber-900">Filters</h3>
          <button onClick={onClose} className="rounded-full p-2 text-amber-600 hover:bg-amber-50">✕</button>
        </div>
        <div className="space-y-6 px-4 py-4 pb-8">
          <div>
            <p className="mb-2 text-sm font-medium text-amber-800">Price range</p>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={priceRange[0]}
                max={priceRange[1]}
                value={filters.maxPrice}
                onChange={(e) => setFilters((f) => ({ ...f, maxPrice: Number(e.target.value) }))}
                className="flex-1 accent-amber-500"
              />
              <span className="text-sm font-medium text-amber-900">₹{filters.maxPrice.toLocaleString()}</span>
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-amber-800">Color</p>
            <div className="flex flex-wrap gap-2">
              {FILTER_OPTIONS.colors.slice(0, 10).map((color) => (
                <button
                  key={color}
                  onClick={() => setFilters((f) => ({
                    ...f,
                    color: f.color === color ? null : color,
                  }))}
                  className={`h-8 w-8 rounded-full border-2 shadow-inner ${filters.color === color ? "border-amber-600 ring-2 ring-amber-300" : "border-amber-200"}`}
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-amber-800">Size</p>
            <div className="flex flex-wrap gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setFilters((f) => ({
                    ...f,
                    size: f.size === size ? null : size,
                  }))}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${filters.size === size ? "border-amber-500 bg-amber-100 text-amber-900" : "border-amber-200 bg-white text-amber-800"}`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-2 text-sm font-medium text-amber-800">Fabric type</p>
            <div className="flex flex-wrap gap-2">
              {fabrics.map((fabric) => (
                <button
                  key={fabric}
                  onClick={() => setFilters((f) => ({
                    ...f,
                    fabric: f.fabric === fabric ? null : fabric,
                  }))}
                  className={`rounded-lg border px-3 py-1.5 text-sm font-medium ${filters.fabric === fabric ? "border-amber-500 bg-amber-100 text-amber-900" : "border-amber-200 bg-white text-amber-800"}`}
                >
                  {fabric}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => setFilters({ maxPrice: priceRange[1], color: null, size: null, fabric: null })}
              className="flex-1 rounded-xl border border-amber-300 py-2.5 font-medium text-amber-800"
            >
              Clear
            </button>
            <button
              onClick={() => { onApply(); onClose(); }}
              className="flex-1 rounded-xl bg-amber-500 py-2.5 font-medium text-white"
            >
              Apply
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default function CategoryPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug || "";
  const category = CATEGORIES.find((c) => c.slug === slug);
  const rawProducts = PRODUCTS_BY_CATEGORY[slug] || [];
  const defaultMaxPrice = useMemo(() => {
    const prices = rawProducts.map((p) => p.price);
    return prices.length ? Math.max(...prices) : 5000;
  }, [rawProducts]);
  const [filterOpen, setFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    maxPrice: 5000,
    color: null,
    size: null,
    fabric: null,
  });
  const [filtersApplied, setFiltersApplied] = useState(false);

  useEffect(() => {
    setFilters({ maxPrice: defaultMaxPrice, color: null, size: null, fabric: null });
    setFiltersApplied(false);
  }, [slug, defaultMaxPrice]);

  const products = useMemo(() => {
    let list = rawProducts;
    if (filtersApplied) {
      list = list.filter((p) => p.price <= filters.maxPrice);
      if (filters.color) list = list.filter((p) => (p.colors || []).includes(filters.color));
      if (filters.size) list = list.filter((p) => (p.sizes || []).includes(filters.size));
      if (filters.fabric) list = list.filter((p) => p.fabric === filters.fabric);
    }
    return list;
  }, [rawProducts, filters, filtersApplied]);

  if (!category) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-amber-50 px-4">
        <p className="text-amber-800">Category not found.</p>
        <Link href="/home" className="mt-4 text-amber-600 underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50/80">
      <header className="sticky top-0 z-10 border-b border-amber-200/60 bg-amber-50/95 backdrop-blur">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => router.back()}
            className="rounded-lg p-2 text-amber-800 hover:bg-amber-100"
            aria-label="Back"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <span className="flex-1 text-xl font-semibold text-amber-900">{category.name}</span>
          <button
            onClick={() => setFilterOpen(true)}
            className={`rounded-xl border px-4 py-2 text-sm font-medium ${filtersApplied ? "border-amber-500 bg-amber-100 text-amber-900" : "border-amber-200 bg-white text-amber-800"}`}
          >
            <span className="flex items-center gap-1.5">
              <FunnelIcon className="h-4 w-4" />
              <span>Filter</span>
            </span>
          </button>
        </div>
      </header>

      <main className="px-4 py-4">
        <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7">
          {products.map((p) => (
            <Link
              key={p.id}
              href={`/home/product/${p.id}`}
              className="rounded-lg border border-amber-200 bg-white shadow-sm transition hover:shadow"
            >
              <div className="relative aspect-square overflow-hidden rounded-t-lg bg-amber-100">
                <img
                  src={CATEGORY_IMAGES[slug] || CATEGORY_IMAGES["shirts"]}
                  alt={p.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
                {p.discount != null && (
                  <span className="absolute left-0.5 top-0.5 rounded px-1 py-0.5 text-[9px] font-bold text-white bg-amber-500">
                    {p.discount}% OFF
                  </span>
                )}
              </div>
              <div className="p-1.5">
                <p className="truncate text-[10px] font-medium leading-tight text-amber-900">{p.name}</p>
                <div className="mt-0.5 flex items-center gap-0.5">
                  <span className="text-[10px] font-semibold leading-tight text-amber-700">{p.priceLabel}</span>
                  {p.discount != null && (
                    <span className="text-[9px] leading-tight text-amber-500 line-through">
                      ₹{Math.round(p.price * 100 / (100 - p.discount)).toLocaleString()}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </main>

      <FilterBottomSheet
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        filters={filters}
        setFilters={setFilters}
        categorySlug={slug}
        onApply={() => setFiltersApplied(true)}
      />
    </div>
  );
}
