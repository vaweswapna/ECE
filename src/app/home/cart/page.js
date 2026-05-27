"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartWithProducts } from "@/context/CartContext";
import { CATEGORY_IMAGES } from "@/lib/mockData";

export default function CartPage() {
  const router = useRouter();
  const {
    rows,
    subtotal,
    discountPercent,
    discountAmount,
    total,
    appliedCoupon,
    updateQuantity,
    setQuantity,
    removeFromCart,
    applyCoupon: doApplyCoupon,
    clearCoupon,
  } = useCartWithProducts();

  const [couponInput, setCouponInput] = useState("");
  const [couponMessage, setCouponMessage] = useState(null);
  const [couponSuccess, setCouponSuccess] = useState(false);

  const handleApplyCoupon = () => {
    const result = doApplyCoupon(couponInput);
    setCouponMessage(result.message);
    setCouponSuccess(result.success);
    if (result.success) setCouponInput("");
  };

  const handleProceedToCheckout = () => {
    router.push("/home/checkout");
  };

  if (rows.length === 0) {
    return (
      <div className="min-h-screen bg-amber-50/80">
        <header className="sticky top-0 z-10 border-b border-amber-200/60 bg-amber-50/95 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3">
            <Link href="/home" className="rounded-lg p-2 text-amber-800 hover:bg-amber-100" aria-label="Back">
              ←
            </Link>
            <span className="flex-1 text-xl font-semibold text-amber-900">Cart</span>
          </div>
        </header>
        <main className="flex flex-col items-center justify-center px-4 py-16">
          <p className="text-amber-800">Your cart is empty.</p>
          <Link href="/home" className="mt-4 rounded-xl bg-amber-500 px-6 py-2.5 font-medium text-white hover:bg-amber-600">
            Continue shopping
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50/80 pb-32">
      <header className="sticky top-0 z-10 border-b border-amber-200/60 bg-amber-50/95 backdrop-blur">
        <div className="flex items-center gap-3 px-4 py-3">
          <Link href="/home" className="rounded-lg p-2 text-amber-800 hover:bg-amber-100" aria-label="Back">
            ←
          </Link>
          <span className="flex-1 text-xl font-semibold text-amber-900">Cart</span>
        </div>
      </header>

      <main className="px-4 py-4">
        {/* Product list */}
        <section className="mb-4">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-700">Items</h2>
          <ul className="space-y-1.5">
            {rows.map((row) => {
              const img =
                (row.product &&
                  (row.product.image ||
                    CATEGORY_IMAGES[row.product.category])) ||
                CATEGORY_IMAGES["shirts"];
              return (
                <li
                  key={`${row.productId}-${row.size ?? ""}`}
                  className="flex gap-2 rounded-xl border border-amber-200 bg-white p-2 shadow-sm"
                >
                  <div className="h-10 w-10 shrink-0 overflow-hidden rounded-lg bg-amber-100">
                    <img
                      src={img}
                      alt={row.product?.name || "Product"}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[11px] font-medium text-amber-900">{row.product?.name}</p>
                    {row.size && (
                      <p className="text-[11px] text-amber-600">Size: {row.size}</p>
                    )}
                    <p className="mt-0.5 text-[11px] font-semibold text-amber-700">
                      ₹{row.lineTotal.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => updateQuantity(row.productId, row.size, -1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200 bg-white text-amber-800 hover:bg-amber-50"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="min-w-[1.5rem] text-center text-xs font-medium text-amber-900">
                      {row.quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => updateQuantity(row.productId, row.size, 1)}
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-200 bg-white text-amber-800 hover:bg-amber-50"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeFromCart(row.productId, row.size)}
                    className="rounded-lg p-2 text-amber-500 hover:bg-amber-100"
                    aria-label="Remove"
                  >
                    ✕
                  </button>
                </li>
              );
            })}
          </ul>
        </section>

        {/* Apply Coupon */}
        <section className="mb-6">
          <h2 className="mb-2 text-sm font-semibold uppercase tracking-wide text-amber-700">Apply Coupon</h2>
          <div className="flex gap-2">
            <input
              type="text"
              value={couponInput}
              onChange={(e) => {
                setCouponInput(e.target.value);
                setCouponMessage(null);
              }}
              placeholder="Enter code"
              className="flex-1 rounded-xl border border-amber-200 bg-white px-4 py-2.5 text-sm text-amber-900 placeholder:text-amber-400"
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              className="rounded-xl border border-amber-400 bg-amber-500 px-4 py-2.5 text-sm font-medium text-white hover:bg-amber-600"
            >
              Apply
            </button>
          </div>
          {couponMessage && (
            <p className={`mt-2 text-sm ${couponSuccess ? "text-green-700" : "text-red-600"}`}>
              {couponMessage}
            </p>
          )}
          {appliedCoupon && (
            <p className="mt-2 flex items-center gap-2 text-sm text-amber-800">
              <span className="rounded bg-amber-200 px-2 py-0.5 font-mono font-medium">{appliedCoupon.code}</span>
              <span>{appliedCoupon.discountPercent}% off applied</span>
              <button
                type="button"
                onClick={() => { clearCoupon(); setCouponMessage(null); }}
                className="text-amber-600 underline hover:text-amber-800"
              >
                Remove
              </button>
            </p>
          )}
        </section>

        {/* Price breakdown */}
        <section className="mb-6 rounded-xl border border-amber-200 bg-white p-4 shadow-sm">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-amber-700">Price breakdown</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-amber-800">
              <span>Subtotal</span>
              <span>₹{subtotal.toLocaleString()}</span>
            </div>
            {appliedCoupon && (
              <div className="flex justify-between text-green-700">
                <span>Discount ({appliedCoupon.code})</span>
                <span>−₹{discountAmount.toLocaleString()}</span>
              </div>
            )}
            <div className="border-t border-amber-100 pt-2 flex justify-between font-semibold text-amber-900">
              <span>Total</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
          </div>
        </section>
      </main>

      {/* Proceed to Checkout */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-amber-200 bg-amber-50/95 px-4 py-3 backdrop-blur">
        <button
          type="button"
          onClick={handleProceedToCheckout}
          className="w-full rounded-xl bg-amber-500 py-3.5 font-semibold text-white shadow-lg transition hover:bg-amber-600"
        >
          Proceed to Checkout
        </button>
      </div>
    </div>
  );
}
