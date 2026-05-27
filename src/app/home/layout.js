"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import {
  ShoppingBagIcon,
  MagnifyingGlassIcon,
  PhoneIcon,
  EnvelopeIcon,
  QuestionMarkCircleIcon,
  HeartIcon,
} from "@heroicons/react/24/outline";
import { FaInstagram, FaFacebookF, FaWhatsapp } from "react-icons/fa";

const SOCIAL_LINKS = {
  instagram: "https://instagram.com/aarafashion",
  facebook: "https://facebook.com/aarafashion",
  whatsapp: "https://wa.me/919876543210",
};

export default function HomeLayout({ children }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const { items, wishlist } = useCart();
  const cartCount = items.reduce((sum, i) => sum + (i.quantity || 1), 0);
  const wishlistCount = wishlist?.length || 0;

  const handleSearch = (e) => {
    e.preventDefault();
    const q = search.trim();
    if (q) router.push(`/home/search?q=${encodeURIComponent(q)}`);
  };

  return (
    <div className="min-h-screen bg-amber-50/80 flex flex-col">
      <header className="sticky top-0 z-20 border-b border-amber-200/70 bg-amber-50/95 backdrop-blur flex-shrink-0">
        <div className="flex items-center gap-3 px-4 py-2.5">
          {/* Left: logo + brand */}
          <Link href="/home" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-500 text-xs font-bold text-white shadow-sm">
              AF
            </div>
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-semibold text-amber-900">
                Aara Fashion
              </p>
              <p className="text-[10px] text-amber-700/80">
                Everyday ethnic styles
              </p>
            </div>
          </Link>

          {/* Middle: search */}
          <form
            onSubmit={handleSearch}
            className="flex flex-1 justify-center"
          >
            <div className="relative w-full max-w-[320px]">
              <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2">
                <MagnifyingGlassIcon className="h-4 w-4 text-amber-300" />
              </span>
              <input
                type="search"
                placeholder="Search for sarees, shirts, fabrics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-amber-200 bg-white/90 pl-9 pr-3 py-2 text-[11px] text-amber-900 placeholder:text-amber-400 shadow-sm focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 focus-visible:ring-offset-amber-50"
              />
            </div>
          </form>

          {/* Right: quick actions */}
          <div className="flex items-center gap-1.5">
            <Link
              href="/home/support/chat"
              className="hidden shrink-0 items-center gap-1.5 rounded-full border border-amber-200 bg-white px-3 py-1.5 text-[11px] font-medium text-amber-800 shadow-sm hover:bg-amber-50 lg:flex"
              title="Help & Support"
            >
              <QuestionMarkCircleIcon className="h-4 w-4 text-amber-600" />
              <span>Support</span>
            </Link>
            <Link
              href="/home/orders"
              className="hidden shrink-0 items-center gap-1.5 rounded-full border border-amber-200 bg-white px-3 py-1.5 text-[11px] font-medium text-amber-800 shadow-sm hover:bg-amber-50 md:flex"
            >
              My Orders
            </Link>
            <Link
              href="/home/wishlist"
              className="relative hidden shrink-0 items-center justify-center rounded-full border border-amber-200 bg-white p-2.5 text-amber-800 shadow-sm hover:bg-amber-50 sm:flex"
              aria-label={`Wishlist${wishlistCount ? ` (${wishlistCount} items)` : ""}`}
            >
              <HeartIcon className="h-4 w-4" />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-white">
                  {wishlistCount > 99 ? "99+" : wishlistCount}
                </span>
              )}
            </Link>
            <Link
              href="/home/cart"
              className="relative flex shrink-0 items-center justify-center rounded-full border border-amber-200 bg-white p-2.5 text-amber-800 shadow-sm hover:bg-amber-50"
              aria-label={`Cart${cartCount ? ` (${cartCount} items)` : ""}`}
            >
              <ShoppingBagIcon className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-amber-500 px-1 text-[10px] font-bold text-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-6 border-t border-amber-200 bg-amber-100/80 text-amber-900">
        <div className="mx-auto max-w-5xl px-4 py-8 grid gap-6 text-xs sm:text-sm md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-amber-500 text-xs font-bold text-white shadow-sm">
                AF
              </div>
              <div className="leading-tight">
                <p className="text-sm font-semibold text-amber-900">
                  Aara Fashion
                </p>
                <p className="text-[11px] text-amber-800/80">
                  Everyday ethnic styles
                </p>
              </div>
            </div>
            <p className="max-w-xs text-[11px] text-amber-800/90">
              Curated sarees, shirts, fabrics and kids wear picked with love for
              everyday celebrations.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-amber-900">
              Contact us
            </h3>
            <p className="flex items-center gap-2 text-[11px]">
              <PhoneIcon className="h-4 w-4 text-amber-600" />
              <span>+91-98765-43210</span>
            </p>
            <p className="flex items-center gap-2 text-[11px]">
              <EnvelopeIcon className="h-4 w-4 text-amber-600" />
              <span>support@aarafashion.in</span>
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-amber-900">
              Follow us
            </h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="inline-flex items-center justify-center rounded-full bg-white/80 p-2.5 text-amber-900 shadow-sm hover:bg-white"
              >
                <FaInstagram className="h-5 w-5 text-pink-500" />
              </Link>
              <Link
                href={SOCIAL_LINKS.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="inline-flex items-center justify-center rounded-full bg-white/80 p-2.5 text-amber-900 shadow-sm hover:bg-white"
              >
                <FaFacebookF className="h-5 w-5 text-blue-600" />
              </Link>
              <Link
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="inline-flex items-center justify-center rounded-full bg-white/80 p-2.5 text-amber-900 shadow-sm hover:bg-white"
              >
                <FaWhatsapp className="h-5 w-5 text-green-600" />
              </Link>
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-semibold text-amber-900">
              Today&apos;s quote
            </h3>
            <p className="rounded-xl border border-amber-200 bg-amber-50/80 p-3 text-[11px] italic text-amber-800">
              &quot;Style is a way to say who you are without speaking.&quot;
            </p>
          </div>
        </div>

        <div className="border-t border-amber-200/70 bg-amber-100/90">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3 text-[11px] text-amber-700">
            <span>© {new Date().getFullYear()} Aara Fashion. All rights reserved.</span>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <Link href="/home/support/chat" className="hover:text-amber-900">Help</Link>
              <Link href="/home/support/chat" className="hover:text-amber-900">Contact</Link>
              <Link href="/home/terms" className="hover:text-amber-900">Terms</Link>
              <Link href="/home/privacy" className="hover:text-amber-900">Privacy</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

