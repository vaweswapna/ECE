"use client";

import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const orderId = searchParams.get("orderId") || "ORD-123456";

  const eta = (() => {
    const d = new Date();
    d.setDate(d.getDate() + 5);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  })();

  const trackingHref = `/home/order/track?orderId=${encodeURIComponent(orderId)}`;

  return (
    <div className="min-h-screen bg-amber-50/80 flex flex-col items-center justify-center px-4">
      <div className="rounded-2xl border border-amber-200 bg-white p-6 text-center shadow-sm max-w-sm w-full">
        <p className="text-3xl mb-3">✓</p>
        <h1 className="text-lg font-bold text-amber-900">Order placed successfully</h1>
        <p className="mt-1 text-xs text-amber-700">Thank you for your purchase.</p>

        <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-left text-xs text-amber-900">
          <p className="font-semibold">Order ID</p>
          <p className="font-mono text-[11px]">{orderId}</p>
          <p className="mt-2 text-amber-800">
            <span className="font-semibold">Estimated delivery:</span> {eta}
          </p>
        </div>

        <button
          type="button"
          onClick={() => router.push(trackingHref)}
          className="mt-5 inline-block w-full rounded-xl bg-amber-500 py-2.5 text-xs font-semibold text-white hover:bg-amber-600"
        >
          Track Order
        </button>

        <Link
          href="/home"
          className="mt-2 inline-block w-full rounded-xl border border-amber-300 bg-white py-2.5 text-xs font-semibold text-amber-800 hover:bg-amber-50"
        >
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
