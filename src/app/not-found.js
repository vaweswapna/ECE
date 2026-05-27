"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-amber-50 px-4">
      <div className="text-center">
        <p className="text-6xl font-bold text-amber-200">404</p>
        <h1 className="mt-2 text-xl font-semibold text-amber-900">Page not found</h1>
        <p className="mt-2 max-w-sm text-sm text-amber-700">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
        <Link
          href="/home"
          className="mt-6 inline-block rounded-xl bg-amber-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-amber-600"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
