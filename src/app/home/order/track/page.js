"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

const STATUS_FLOW = [
  "Pending",
  "Packed",
  "Shipped",
  "Out for Delivery",
  "Delivered",
];

export default function OrderTrackPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId") || "ORD-123456";

  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem("ece-orders");
      const list = raw ? JSON.parse(raw) : [];
      const found =
        Array.isArray(list) && list.find((o) => o.id === orderId);
      setOrder(found || null);
    } catch {
      setOrder(null);
    }
  }, [orderId]);

  const formatDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const status = order?.status || "Pending";
  const currentIndex = Math.max(
    0,
    STATUS_FLOW.indexOf(status) === -1 ? 0 : STATUS_FLOW.indexOf(status)
  );

  const eta = order?.eta ? formatDate(order.eta) : formatDate(new Date());
  const trackingId = order?.trackingId || "TRK-123456";
  const address = order?.address || null;
  const items = Array.isArray(order?.items) ? order.items : [];

  return (
    <div className="min-h-screen bg-amber-50/80">
      <header className="sticky top-0 z-10 border-b border-amber-200/60 bg-amber-50/95 backdrop-blur">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            type="button"
            onClick={() => router.back()}
            className="rounded-lg p-2 text-amber-800 hover:bg-amber-100"
            aria-label="Back"
          >
            ←
          </button>
          <span className="flex-1 text-xl font-semibold text-amber-900">
            Order details
          </span>
        </div>
      </header>

      <main className="px-4 py-4 space-y-4">
        {/* Order summary */}
        <section className="rounded-xl border border-amber-200 bg-white px-3 py-2 text-xs text-amber-900">
          <p className="font-semibold">Order ID</p>
          <p className="font-mono text-[11px]">{orderId}</p>
          <p className="mt-1 text-amber-800">
            <span className="font-semibold">Tracking ID:</span> {trackingId}
          </p>
          <p className="mt-1 text-amber-800">
            <span className="font-semibold">Estimated delivery:</span> {eta}
          </p>
        </section>

        {/* Status timeline */}
        <section className="rounded-xl border border-amber-200 bg-white px-3 py-3">
          <p className="mb-3 text-xs font-semibold text-amber-800">
            Order status
          </p>
          <ol className="space-y-2">
            {STATUS_FLOW.map((label, idx) => {
              const done = idx <= currentIndex;
              const isCurrent = idx === currentIndex;
              return (
                <li key={label} className="flex items-start gap-2 text-xs">
                  <div
                    className={`mt-0.5 flex h-4 w-4 items-center justify-center rounded-full border text-[9px] ${
                      done
                        ? "border-amber-500 bg-amber-500 text-white"
                        : "border-amber-300 bg-white text-amber-400"
                    }`}
                  >
                    {done ? "✓" : ""}
                  </div>
                  <div>
                    <p
                      className={`font-medium ${
                        done ? "text-amber-900" : "text-amber-600"
                      }`}
                    >
                      {label}
                    </p>
                    {isCurrent && (
                      <p className="text-[11px] text-amber-600">
                        Your order is currently here.
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Delivery address */}
        {address && (
          <section className="rounded-xl border border-amber-200 bg-white px-3 py-3 text-xs text-amber-900">
            <p className="mb-1 text-xs font-semibold text-amber-800">
              Delivery address
            </p>
            <p className="font-medium">
              {address.name} {address.label ? `(${address.label})` : ""}
            </p>
            <p>
              {address.line1}
              {address.city ? `, ${address.city}` : ""}
              {address.state ? `, ${address.state}` : ""}{" "}
              {address.pincode || ""}
            </p>
            {address.phone && (
              <p className="mt-0.5 text-amber-700">Phone: {address.phone}</p>
            )}
          </section>
        )}

        {/* Items list */}
        {items.length > 0 && (
          <section className="rounded-xl border border-amber-200 bg-white px-3 py-3 text-xs text-amber-900">
            <p className="mb-2 text-xs font-semibold text-amber-800">
              Items in this order
            </p>
            <ul className="space-y-1.5">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.name}`}
                  className="flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="truncate font-medium text-amber-900">
                      {item.name}
                    </p>
                    <p className="text-[11px] text-amber-600">
                      Qty: {item.quantity}
                    </p>
                  </div>
                  <p className="shrink-0 text-[11px] font-semibold text-amber-800">
                    {item.priceLabel}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* Support CTA */}
        <section className="rounded-xl border border-amber-200 bg-white px-3 py-3 text-xs text-amber-900">
          <p className="mb-1 font-semibold">Need help with this order?</p>
          <p className="text-[11px] text-amber-700 mb-2">
            Our support team is here to assist you with delivery or payment
            issues.
          </p>
          <button
            type="button"
            onClick={() =>
              router.push(`/home/support/chat?orderId=${encodeURIComponent(orderId)}`)
            }
            className="w-full rounded-xl border border-amber-300 bg-amber-50 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-100"
          >
            Contact support
          </button>
        </section>

        <div className="pb-4 text-center">
          <Link
            href="/home/orders"
            className="inline-block rounded-xl border border-amber-300 bg-white px-4 py-2 text-xs font-semibold text-amber-800 hover:bg-amber-50"
          >
            Back to My Orders
          </Link>
        </div>
      </main>
    </div>
  );
}
