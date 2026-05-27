"use client";

import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { useState, useCallback, useMemo } from "react";
import { ChevronLeftIcon, HeartIcon } from "@heroicons/react/24/outline";
import { getProductById, CATEGORY_IMAGES } from "@/lib/mockData";
import { useCart } from "@/context/CartContext";

const CARE_LABELS = {
  wash: { icon: "🧺", label: "Machine wash" },
  dry: { icon: "☀️", label: "Tumble dry low" },
  iron: { icon: "♨️", label: "Iron low heat" },
  bleach: { icon: "🚫", label: "No bleach" },
};

const SIZE_GUIDE_ROWS = [
  ["Size", "Chest (in)", "Length (in)", "Sleeve (in)"],
  ["S", "36", "28", "23"],
  ["M", "38", "29", "24"],
  ["L", "40", "30", "25"],
  ["XL", "42", "31", "26"],
];

function ImageCarousel({ slides, discount, onZoom }) {
  const [index, setIndex] = useState(0);
  return (
    <div className="relative mx-auto w-full max-w-[220px] overflow-hidden rounded-xl bg-amber-100">
      <div className="relative aspect-[3/4]">
        {slides.map((url, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onZoom()}
            className={`absolute inset-0 flex h-full w-full items-center justify-center transition-transform duration-300 ${i === index ? "translate-x-0" : i < index ? "-translate-x-full" : "translate-x-full"}`}
            style={{ visibility: i === index ? "visible" : "hidden" }}
          >
            <img
              src={url}
              alt=""
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </button>
        ))}
        {discount != null && (
          <span className="absolute left-2 top-2 rounded-lg bg-amber-500 px-2 py-0.5 text-xs font-bold text-white">
            {discount}% OFF
          </span>
        )}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setIndex((i) => (i - 1 + slides.length) % slides.length); }}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow"
              aria-label="Previous"
            >
              ←
            </button>
            <button
              type="button"
              onClick={(e) => { e.stopPropagation(); setIndex((i) => (i + 1) % slides.length); }}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow"
              aria-label="Next"
            >
              →
            </button>
            <div className="absolute bottom-2 left-0 right-0 flex justify-center gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={(e) => { e.stopPropagation(); setIndex(i); }}
                  className={`h-1.5 w-1.5 rounded-full ${i === index ? "bg-amber-600" : "bg-white/70"}`}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ZoomModal({ open, onClose, imageUrl }) {
  if (!open) return null;
  return (
    <>
      <div className="fixed inset-0 z-50 bg-black/70" onClick={onClose} aria-hidden="true" />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
        <button
          type="button"
          onClick={(e) => e.stopPropagation()}
          className="flex aspect-square max-h-[80vh] max-w-[80vw] items-center justify-center rounded-2xl bg-amber-100"
        >
          <img
            src={imageUrl}
            alt=""
            className="h-full w-full object-cover rounded-2xl"
          />
        </button>
      </div>
    </>
  );
}

function SizeGuidePopup({ open, onClose }) {
  if (!open) return null;
  return (
    <>
      <div className="fixed inset-0 z-40 bg-black/40" onClick={onClose} aria-hidden="true" />
      <div className="fixed left-1/2 top-1/2 z-50 w-[90vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white p-4 shadow-xl">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-amber-900">Size Guide</h3>
          <button onClick={onClose} className="rounded-full p-2 text-amber-600 hover:bg-amber-50">✕</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-amber-200">
                {SIZE_GUIDE_ROWS[0].map((cell, i) => (
                  <th key={i} className="py-2 pr-3 font-medium text-amber-900">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZE_GUIDE_ROWS.slice(1).map((row, ri) => (
                <tr key={ri} className="border-b border-amber-100">
                  {row.map((cell, ci) => (
                    <td key={ci} className="py-2 pr-3 text-amber-800">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-amber-600">Measurements are in inches. Fit may vary by style.</p>
      </div>
    </>
  );
}

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params?.id;
  const product = id ? getProductById(id) : null;
  const [selectedSize, setSelectedSize] = useState(null);
  const [zoomOpen, setZoomOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "Added to cart" });
  const { addToCart, wishlist, toggleWishlist } = useCart();

  const inWishlist = useMemo(
    () => wishlist?.includes(product?.id),
    [wishlist, product?.id]
  );

  const showToast = useCallback((message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast((t) => ({ ...t, show: false })), 2500);
  }, []);

  const handleAddToCart = useCallback(() => {
    if (product.sizes?.length && !selectedSize) {
      showToast("Please select a size");
      return;
    }
    addToCart(product.id, 1, product.sizes?.length ? selectedSize : null);
    showToast("Added to cart");
  }, [product.id, product.sizes, selectedSize, addToCart, showToast]);

  const handleToggleWishlist = useCallback(() => {
    toggleWishlist(product.id);
    showToast(inWishlist ? "Removed from wishlist" : "Added to wishlist");
  }, [toggleWishlist, product.id, inWishlist, showToast]);

  if (!product) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-amber-50 px-4">
        <p className="text-amber-800">Product not found.</p>
        <Link href="/home" className="mt-4 text-amber-600 underline">Back to Home</Link>
      </div>
    );
  }

  const imageUrl =
    CATEGORY_IMAGES[product.category] || CATEGORY_IMAGES["shirts"];
  const originalPrice = product.discount
    ? Math.round(product.price * 100 / (100 - product.discount))
    : null;
  const slides = [imageUrl, imageUrl, imageUrl];
  const careKeys = product.care || ["wash", "dry", "iron"];
  const coupon = product.coupon || "FESTIVE20";

  return (
    <div className="min-h-screen bg-amber-50/80 pb-24">
      <header className="sticky top-0 z-10 border-b border-amber-200/60 bg-amber-50/95 backdrop-blur">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => router.back()}
            className="rounded-lg p-2 text-amber-800 hover:bg-amber-100"
            aria-label="Back"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <span className="flex-1 truncate text-lg font-semibold text-amber-900">{product.name}</span>
        </div>
      </header>

      <main className="px-4 pt-3 flex justify-center">
        <div className="w-full max-w-xs">
          <ImageCarousel
            slides={slides}
            discount={product.discount}
            onZoom={() => setZoomOpen(true)}
          />

          <div className="mt-4">
            <h1 className="text-lg font-bold text-amber-900">{product.name}</h1>
            <div className="mt-1.5 flex items-center gap-2">
              <span className="text-base font-semibold text-amber-700">{product.priceLabel}</span>
              {originalPrice != null && (
                <span className="text-xs text-amber-500 line-through">₹{originalPrice.toLocaleString()}</span>
              )}
            </div>
          </div>

          {coupon && (
            <div className="mt-3 flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2">
              <span className="text-xs text-amber-800">Apply</span>
              <code className="rounded bg-amber-200 px-2 py-0.5 font-mono text-xs font-semibold text-amber-900">{coupon}</code>
              <span className="text-xs text-amber-700">for extra savings</span>
            </div>
          )}

          {product.sizes && product.sizes.length > 0 && (
            <div className="mt-4">
              <div className="mb-2 flex items-center justify-between">
                <p className="text-xs font-medium text-amber-800">Size</p>
                <button
                  type="button"
                  onClick={() => setSizeGuideOpen(true)}
                  className="text-xs font-medium text-amber-600 underline"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      selectedSize === size
                        ? "border-amber-500 bg-amber-100 text-amber-900"
                        : "border-amber-200 bg-white text-amber-800 hover:border-amber-300"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.fabric && (
            <div className="mt-3">
              <p className="text-xs text-amber-700"><span className="font-medium">Fabric:</span> {product.fabric}</p>
            </div>
          )}

          {careKeys.length > 0 && (
            <div className="mt-4">
              <p className="mb-2 text-xs font-medium text-amber-800">Care instructions</p>
              <div className="flex flex-wrap gap-4">
                {careKeys.map((key) => {
                  const c = CARE_LABELS[key] || { icon: "•", label: key };
                  return (
                    <div key={key} className="flex items-center gap-2 text-amber-800" title={c.label}>
                      <span className="text-lg">{c.icon}</span>
                      <span className="text-xs">{c.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {product.colors && product.colors.length > 0 && (
            <div className="mt-5 rounded-xl border border-amber-200 bg-amber-50/50 px-4 py-3">
              <p className="text-xs font-medium text-amber-700">
                Color disclaimer: Product images are for illustration. Actual color may vary slightly due to screen settings.
              </p>
              <div className="mt-2 flex gap-2">
                {product.colors.map((color) => (
                  <div
                    key={color}
                    className="h-7 w-7 rounded-full border-2 border-amber-200 shadow-inner"
                    style={{ backgroundColor: color }}
                    title={color}
                  />
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 space-y-2">
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full rounded-lg bg-amber-500 py-2.5 text-xs font-semibold text-white shadow-lg transition hover:bg-amber-600"
            >
              Add to Cart
            </button>
            <button
              type="button"
              onClick={handleToggleWishlist}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-amber-300 bg-white py-2 text-xs font-medium text-amber-800 shadow-sm transition hover:bg-amber-50"
            >
              <HeartIcon className={`h-4 w-4 ${inWishlist ? "fill-amber-500 text-amber-500" : ""}`} />
              {inWishlist ? "Remove from Wishlist" : "Add to Wishlist"}
            </button>
          </div>
        </div>
      </main>

      <ZoomModal open={zoomOpen} onClose={() => setZoomOpen(false)} imageUrl={imageUrl} />
      <SizeGuidePopup open={sizeGuideOpen} onClose={() => setSizeGuideOpen(false)} />
      {toast.show && (
        <div className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-xl bg-amber-900 px-5 py-3 text-sm font-medium text-white shadow-lg">
          {toast.message}
        </div>
      )}
    </div>
  );
}
