"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const STATUS_FLOW = ["Pending", "Packed", "Shipped", "Out for Delivery", "Delivered"];

export default function OrdersPage() {
  const router = useRouter();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = window.localStorage.getItem("ece-orders");
      const parsed = raw ? JSON.parse(raw) : [];
      setOrders(Array.isArray(parsed) ? parsed : []);
    } catch {
      setOrders([]);
    }
  }, []);

  const formatDate = (iso) => {
    if (!iso) return "";
    const d = new Date(iso);
    return d.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  if (!orders.length) {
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
              My Orders
            </span>
          </div>
        </header>
        <main className="flex flex-col items-center justify-center px-4 py-16">
          <p className="text-amber-800 text-sm">You have no orders yet.</p>
          <Link
            href="/home"
            className="mt-4 rounded-xl bg-amber-500 px-6 py-2.5 text-xs font-semibold text-white hover:bg-amber-600"
          >
            Start shopping
          </Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50/80 pb-4">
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
            My Orders
          </span>
        </div>
      </header>

      <main className="px-4 py-4">
        <div className="space-y-2">
          {orders.map((order) => {
            const status = order.status || "Pending";
            const statusIndex = STATUS_FLOW.indexOf(status);
            const badgeColor =
              status === "Delivered"
                ? "bg-green-100 text-green-800 border-green-300"
                : status === "Pending"
                ? "bg-amber-100 text-amber-800 border-amber-300"
                : "bg-blue-100 text-blue-800 border-blue-300";

            return (
              <Link
                key={order.id}
                href={`/home/order/track?orderId=${encodeURIComponent(order.id)}`}
                className="block rounded-xl border border-amber-200 bg-white px-3 py-2.5 text-xs shadow-sm hover:border-amber-400"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-amber-900 truncate">
                      {order.id}
                    </p>
                    <p className="mt-0.5 text-[11px] text-amber-600">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${badgeColor}`}
                  >
                    {status}
                  </span>
                </div>
                {typeof order.total === "number" && (
                  <p className="mt-1 text-[11px] text-amber-800">
                    Total: ₹{order.total.toLocaleString()}
                  </p>
                )}
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
