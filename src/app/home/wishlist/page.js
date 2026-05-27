"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { CATEGORY_IMAGES, getProductById } from "@/lib/mockData";

export default function WishlistPage() {
  const { wishlist } = useCart();

  if (!wishlist || wishlist.length === 0) {
    return (
      <div className="min-h-[60vh] px-4 py-8 flex flex-col items-center justify-center text-center">
        <p className="text-sm font-semibold text-amber-900">Your wishlist is empty</p>
        <p className="mt-1 text-xs text-amber-700">
          Tap the heart on any product to save it here.
        </p>
        <Link
          href="/home"
          className="mt-4 rounded-full bg-amber-500 px-4 py-2 text-xs font-semibold text-white shadow hover:bg-amber-600"
        >
          Browse products
        </Link>
      </div>
    );
  }

  return (
    <div className="px-4 py-4">
      <h1 className="text-lg font-semibold text-amber-900">My Wishlist</h1>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
        {wishlist.map((productId) => {
          const product = getProductById(productId);
          if (!product) return null;
          const imageUrl =
            CATEGORY_IMAGES[product.category] || CATEGORY_IMAGES["shirts"];
          return (
            <Link
              key={productId}
              href={`/home/product/${productId}`}
              className="group overflow-hidden rounded-lg border border-amber-200 bg-white shadow-sm hover:border-amber-300 hover:shadow-md"
            >
              <div className="aspect-[3/4] w-full bg-amber-50">
                <img
                  src={imageUrl}
                  alt={product.name}
                  className="h-full w-full object-cover transition group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
              <div className="p-2">
                <p className="line-clamp-2 text-[12px] font-medium text-amber-900">
                  {product.name}
                </p>
                <p className="mt-0.5 text-[10px] font-semibold text-amber-700">
                  {product.priceLabel}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

