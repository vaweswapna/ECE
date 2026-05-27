"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCartWithProducts } from "@/context/CartContext";

const CATEGORY_ICONS = { sarees: "👗", shirts: "👔", fabrics: "🧵", "kids-wear": "👶" };

export default function CheckoutPage() {
  const router = useRouter();
  const { rows, subtotal, discountAmount, total, appliedCoupon, clearCart } = useCartWithProducts();

  const [step, setStep] = useState(1); // 1 = Address, 2 = Payment

  const [savedAddresses, setSavedAddresses] = useState([
    {
      id: "addr1",
      label: "Home",
      name: "Riya Sharma",
      line1: "123, MG Road",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
      phone: "9876543210",
    },
  ]);
  const [selectedAddressId, setSelectedAddressId] = useState("addr1");
  const [newAddress, setNewAddress] = useState({
    name: "",
    line1: "",
    city: "",
    state: "",
    pincode: "",
    phone: "",
  });

  const [paymentMethod, setPaymentMethod] = useState(null); // "COD" | "UPI"
  const [upiId, setUpiId] = useState("");

  const isNewAddressValid =
    newAddress.name &&
    newAddress.line1 &&
    newAddress.city &&
    newAddress.pincode &&
    newAddress.phone;

  const canContinueFromAddress = !!(selectedAddressId || isNewAddressValid);
  const canPlaceOrder =
    !!paymentMethod && (paymentMethod !== "UPI" || upiId.trim().length > 0);

  const handleContinueFromAddress = () => {
    if (!canContinueFromAddress) return;

    // If user filled a new address, save it and select it
    if (isNewAddressValid) {
      const id = `addr-${Date.now()}`;
      const addr = { id, label: "New", ...newAddress };
      setSavedAddresses((prev) => [...prev, addr]);
      setSelectedAddressId(id);
    }

    setStep(2);
  };

  const handlePlaceOrder = () => {
    if (!canPlaceOrder) return;
    const now = new Date();
    const orderId = `ORD-${now.getTime().toString().slice(-6)}`;
    const trackingId = `TRK-${now.getTime().toString().slice(-8)}`;

    if (typeof window !== "undefined") {
      try {
        const raw = window.localStorage.getItem("ece-orders");
        const existing = raw ? JSON.parse(raw) : [];
        const list = Array.isArray(existing) ? existing : [];

        const etaDate = new Date(now);
        etaDate.setDate(etaDate.getDate() + 5);

        const address =
          savedAddresses.find((a) => a.id === selectedAddressId) || null;

        const orderItems = rows.map((row) => ({
          productId: row.productId,
          name: row.product?.name,
          quantity: row.quantity,
          price: row.product?.price,
          priceLabel:
            row.product?.priceLabel ||
            (row.product?.price != null
              ? `₹${row.product.price.toLocaleString()}`
              : ""),
          category: row.product?.category,
        }));

        const newOrder = {
          id: orderId,
          trackingId,
          createdAt: now.toISOString(),
          eta: etaDate.toISOString(),
          status: "Pending",
          subtotal,
          discountAmount,
          total,
          address,
          items: orderItems,
        };

        const next = [newOrder, ...list];
        window.localStorage.setItem("ece-orders", JSON.stringify(next));
      } catch {
        // ignore persistence errors
      }
    }

    clearCart();
    router.push(`/home/checkout/success?orderId=${encodeURIComponent(orderId)}`);
  };

  if (rows.length === 0) {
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
            <span className="flex-1 text-xl font-semibold text-amber-900">Checkout</span>
          </div>
        </header>
        <main className="flex flex-col items-center justify-center px-4 py-16">
          <p className="text-amber-800">No items to checkout.</p>
          <Link href="/home/cart" className="mt-4 text-amber-600 underline">Back to Cart</Link>
          <Link href="/home" className="mt-2 text-amber-600 underline">Continue shopping</Link>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-amber-50/80 pb-32">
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
          <span className="flex-1 text-xl font-semibold text-amber-900">Checkout</span>
        </div>
      </header>

      <main className="px-4 py-4 space-y-6">
        {/* Step indicator */}
        <div className="flex items-center justify-between rounded-2xl border border-amber-200 bg-white px-4 py-3 text-xs font-medium text-amber-800">
          <div className="flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                step === 1 ? "bg-amber-500 text-white" : "bg-amber-100 text-amber-800"
              }`}
            >
              1
            </span>
            <span>Address</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={`flex h-6 w-6 items-center justify-center rounded-full text-[11px] font-bold ${
                step === 2 ? "bg-amber-500 text-white" : "bg-amber-100 text-amber-800"
              }`}
            >
              2
            </span>
            <span>Payment</span>
          </div>
        </div>

        {/* Step 1: Address */}
        {step === 1 && (
          <section className="space-y-4">
            <div>
              <h2 className="text-sm font-semibold text-amber-900">Saved address</h2>
              <p className="text-xs text-amber-600">Choose a delivery address.</p>
              <div className="mt-3 space-y-2">
                {savedAddresses.map((addr) => (
                  <label
                    key={addr.id}
                    className={`flex cursor-pointer gap-3 rounded-xl border px-3 py-2 text-xs ${
                      selectedAddressId === addr.id
                        ? "border-amber-500 bg-amber-50"
                        : "border-amber-200 bg-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="address"
                      className="mt-1 h-3 w-3 accent-amber-500"
                      checked={selectedAddressId === addr.id}
                      onChange={() => setSelectedAddressId(addr.id)}
                    />
                    <div className="space-y-0.5">
                      <p className="text-[11px] font-semibold text-amber-900">
                        {addr.label} • {addr.name}
                      </p>
                      <p className="text-[11px] text-amber-700">
                        {addr.line1}, {addr.city}, {addr.state} {addr.pincode}
                      </p>
                      <p className="text-[11px] text-amber-700">Phone: {addr.phone}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 text-sm font-semibold text-amber-900">Add new address</h3>
              <div className="space-y-2 rounded-xl border border-amber-200 bg-white p-3">
                <input
                  type="text"
                  placeholder="Full name"
                  value={newAddress.name}
                  onChange={(e) => setNewAddress((a) => ({ ...a, name: e.target.value }))}
                  className="w-full rounded-lg border border-amber-200 px-3 py-1.5 text-xs text-amber-900 placeholder:text-amber-300"
                />
                <input
                  type="text"
                  placeholder="House no, street"
                  value={newAddress.line1}
                  onChange={(e) => setNewAddress((a) => ({ ...a, line1: e.target.value }))}
                  className="w-full rounded-lg border border-amber-200 px-3 py-1.5 text-xs text-amber-900 placeholder:text-amber-300"
                />
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="City"
                    value={newAddress.city}
                    onChange={(e) => setNewAddress((a) => ({ ...a, city: e.target.value }))}
                    className="w-1/2 rounded-lg border border-amber-200 px-3 py-1.5 text-xs text-amber-900 placeholder:text-amber-300"
                  />
                  <input
                    type="text"
                    placeholder="State"
                    value={newAddress.state}
                    onChange={(e) => setNewAddress((a) => ({ ...a, state: e.target.value }))}
                    className="w-1/2 rounded-lg border border-amber-200 px-3 py-1.5 text-xs text-amber-900 placeholder:text-amber-300"
                  />
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Pincode"
                    value={newAddress.pincode}
                    onChange={(e) => setNewAddress((a) => ({ ...a, pincode: e.target.value }))}
                    className="w-1/2 rounded-lg border border-amber-200 px-3 py-1.5 text-xs text-amber-900 placeholder:text-amber-300"
                  />
                  <input
                    type="text"
                    placeholder="Phone"
                    value={newAddress.phone}
                    onChange={(e) => setNewAddress((a) => ({ ...a, phone: e.target.value }))}
                    className="w-1/2 rounded-lg border border-amber-200 px-3 py-1.5 text-xs text-amber-900 placeholder:text-amber-300"
                  />
                </div>
                <p className="text-[10px] text-amber-500">
                  You can either use a saved address above or fill this form and tap Continue.
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Step 2: Payment */}
        {step === 2 && (
          <>
            <section className="space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-amber-900">Payment method</h2>
                <p className="text-xs text-amber-600">Choose how you want to pay.</p>
              </div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setPaymentMethod("COD")}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-sm ${
                    paymentMethod === "COD"
                      ? "border-amber-500 bg-amber-50"
                      : "border-amber-200 bg-white"
                  }`}
                >
                  <span className="text-amber-900">Cash on Delivery (COD)</span>
                  {paymentMethod === "COD" && <span className="text-xs text-amber-600">Selected</span>}
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod("UPI")}
                  className={`flex w-full items-center justify-between rounded-xl border px-3 py-2 text-sm ${
                    paymentMethod === "UPI"
                      ? "border-amber-500 bg-amber-50"
                      : "border-amber-200 bg-white"
                  }`}
                >
                  <span className="text-amber-900">UPI</span>
                  {paymentMethod === "UPI" && <span className="text-xs text-amber-600">Selected</span>}
                </button>
              </div>
              {paymentMethod === "UPI" && (
                <div className="rounded-xl border border-amber-200 bg-white p-3">
                  <p className="mb-2 text-xs font-medium text-amber-800">Enter UPI ID</p>
                  <input
                    type="text"
                    placeholder="e.g. name@upi"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    className="w-full rounded-lg border border-amber-200 px-3 py-1.5 text-xs text-amber-900 placeholder:text-amber-300"
                  />
                </div>
              )}
            </section>

            {/* Order summary & price breakdown on payment step */}
            <section className="space-y-3">
              <div>
                <h2 className="text-sm font-semibold text-amber-900">Order summary</h2>
              </div>
              <ul className="space-y-2">
                {rows.map((row) => {
                  const icon = CATEGORY_ICONS[row.product?.category] || "👕";
                  return (
                    <li
                      key={`${row.productId}-${row.size ?? ""}`}
                      className="flex items-center gap-3 rounded-xl border border-amber-200 bg-white p-3"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-100 text-lg">
                        {icon}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-medium text-amber-900">
                          {row.product?.name}
                        </p>
                        <p className="text-[11px] text-amber-600">
                          Qty: {row.quantity} × ₹{row.product?.price?.toLocaleString()}
                        </p>
                      </div>
                      <p className="text-xs font-semibold text-amber-700">
                        ₹{row.lineTotal.toLocaleString()}
                      </p>
                    </li>
                  );
                })}
              </ul>
              <div className="rounded-xl border border-amber-200 bg-white p-4">
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between text-amber-800">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString()}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-green-700">
                      <span>Discount</span>
                      <span>−₹{discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-amber-100 pt-2 font-semibold text-amber-900">
                    <span>Total</span>
                    <span>₹{total.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Footer actions */}
      <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-amber-200 bg-amber-50/95 px-4 py-3 backdrop-blur">
        {step === 1 ? (
          <button
            type="button"
            onClick={handleContinueFromAddress}
            disabled={!canContinueFromAddress}
            className={`w-full rounded-xl py-3.5 text-sm font-semibold shadow-lg transition ${
              canContinueFromAddress
                ? "bg-amber-500 text-white hover:bg-amber-600"
                : "bg-amber-200 text-amber-500"
            }`}
          >
            Continue to Payment
          </button>
        ) : (
          <button
            type="button"
            onClick={handlePlaceOrder}
            disabled={!canPlaceOrder}
            className={`w-full rounded-xl py-3.5 text-sm font-semibold shadow-lg transition ${
              canPlaceOrder
                ? "bg-amber-500 text-white hover:bg-amber-600"
                : "bg-amber-200 text-amber-500"
            }`}
          >
            Place Order
          </button>
        )}
      </div>
    </div>
  );
}
