"use client";

import { createContext, useContext, useCallback, useMemo, useState, useEffect } from "react";
import { getProductById } from "@/lib/mockData";
import { COUPONS } from "@/lib/mockData";

const CART_STORAGE_KEY = "ece-cart";
const COUPON_STORAGE_KEY = "ece-cart-coupon";
const WISHLIST_STORAGE_KEY = "ece-wishlist";

const CartContext = createContext(null);

function loadCart() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveCart(items) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

function loadAppliedCoupon() {
  if (typeof window === "undefined") return null;
  try {
    const code = localStorage.getItem(COUPON_STORAGE_KEY);
    return code && COUPONS[code] != null ? { code, discountPercent: COUPONS[code] } : null;
  } catch {
    return null;
  }
}

function saveAppliedCoupon(coupon) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(COUPON_STORAGE_KEY, coupon ? coupon.code : "");
  } catch {}
}

function loadWishlist() {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveWishlist(items) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items));
  } catch {}
}

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [appliedCoupon, setAppliedCouponState] = useState(null);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    setItems(loadCart());
    setAppliedCouponState(loadAppliedCoupon());
    setWishlist(loadWishlist());
  }, []);

  const addToCart = useCallback((productId, quantity = 1, size = null) => {
    setItems((prev) => {
      const next = [...prev];
      const existing = next.find((i) => i.productId === productId && i.size === size);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + quantity;
      } else {
        next.push({ productId, quantity, size });
      }
      saveCart(next);
      return next;
    });
  }, []);

  const updateQuantity = useCallback((productId, size, delta) => {
    setItems((prev) => {
      const next = prev.map((i) => {
        if (i.productId !== productId || i.size !== size) return i;
        const q = Math.max(0, (i.quantity || 1) + delta);
        return q === 0 ? null : { ...i, quantity: q };
      }).filter(Boolean);
      saveCart(next);
      return next;
    });
  }, []);

  const setQuantity = useCallback((productId, size, quantity) => {
    const q = Math.max(0, Number(quantity) || 0);
    setItems((prev) => {
      if (q === 0) {
        const next = prev.filter((i) => !(i.productId === productId && i.size === size));
        saveCart(next);
        return next;
      }
      const next = prev.map((i) => {
        if (i.productId !== productId || i.size !== size) return i;
        return { ...i, quantity: q };
      });
      saveCart(next);
      return next;
    });
  }, []);

  const removeFromCart = useCallback((productId, size) => {
    setItems((prev) => {
      const next = prev.filter((i) => !(i.productId === productId && i.size === size));
      saveCart(next);
      return next;
    });
  }, []);

  const applyCoupon = useCallback((code) => {
    const trimmed = (code || "").trim().toUpperCase();
    if (!trimmed) {
      setAppliedCouponState(null);
      saveAppliedCoupon(null);
      return { success: false, message: "Enter a coupon code" };
    }
    if (COUPONS[trimmed] != null) {
      const coupon = { code: trimmed, discountPercent: COUPONS[trimmed] };
      setAppliedCouponState(coupon);
      saveAppliedCoupon(coupon);
      return { success: true, message: `${trimmed} applied! ${COUPONS[trimmed]}% off` };
    }
    return { success: false, message: "Invalid or expired coupon" };
  }, []);

  const clearCoupon = useCallback(() => {
    setAppliedCouponState(null);
    saveAppliedCoupon(null);
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    saveCart([]);
    setAppliedCouponState(null);
    saveAppliedCoupon(null);
  }, []);

  const toggleWishlist = useCallback((productId) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      saveWishlist(next);
      return next;
    });
  }, []);

  const value = useMemo(() => ({
    items,
    appliedCoupon,
    wishlist,
    addToCart,
    updateQuantity,
    setQuantity,
    removeFromCart,
    applyCoupon,
    clearCoupon,
    clearCart,
    toggleWishlist,
  }), [items, appliedCoupon, wishlist, addToCart, updateQuantity, setQuantity, removeFromCart, applyCoupon, clearCoupon, clearCart, toggleWishlist]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

export function useCartWithProducts() {
  const { items, appliedCoupon, ...actions } = useCart();
  const rows = useMemo(() => {
    return items.map((item) => {
      const product = getProductById(item.productId);
      const qty = item.quantity || 1;
      const price = product ? product.price : 0;
      const lineTotal = price * qty;
      return {
        ...item,
        product,
        quantity: qty,
        lineTotal,
      };
    }).filter((r) => r.product);
  }, [items]);

  const subtotal = useMemo(() => rows.reduce((sum, r) => sum + r.lineTotal, 0), [rows]);
  const discountPercent = appliedCoupon ? appliedCoupon.discountPercent : 0;
  const discountAmount = Math.round((subtotal * discountPercent) / 100);
  const total = Math.max(0, subtotal - discountAmount);

  return {
    items,
    rows,
    subtotal,
    discountPercent,
    discountAmount,
    total,
    appliedCoupon,
    ...actions,
  };
}
