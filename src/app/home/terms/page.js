"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

export default function TermsPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-amber-50/80 pb-8">
      <header className="sticky top-0 z-10 border-b border-amber-200/60 bg-amber-50/95 backdrop-blur">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => router.back()}
            className="rounded-lg p-2 text-amber-800 hover:bg-amber-100"
            aria-label="Back"
          >
            <ChevronLeftIcon className="h-5 w-5" />
          </button>
          <span className="flex-1 text-lg font-semibold text-amber-900">Terms of Use</span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6 text-sm text-amber-900">
        <h1 className="mb-4 text-xl font-bold">Terms of Use</h1>
        <p className="mb-4 text-amber-800/90">
          Last updated: {new Date().toLocaleDateString("en-IN")}. Please read these terms carefully before using Aara Fashion.
        </p>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">1. Acceptance</h2>
          <p className="text-amber-800/90">
            By accessing or using our website and services, you agree to be bound by these Terms of Use. If you do not agree, please do not use our platform.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">2. Use of Service</h2>
          <p className="text-amber-800/90">
            You may use Aara Fashion only for lawful purposes. You must not misuse the site, attempt to gain unauthorized access, or use it in any way that could harm the platform or other users.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">3. Orders & Payments</h2>
          <p className="text-amber-800/90">
            All orders are subject to availability. We reserve the right to refuse or cancel orders. Prices are in INR and inclusive of applicable taxes unless stated otherwise. Payment terms are as displayed at checkout.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">4. Returns & Refunds</h2>
          <p className="text-amber-800/90">
            Our return and refund policy is available on the product and checkout pages. Please refer to those for eligibility and process.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">5. Contact</h2>
          <p className="text-amber-800/90">
            For questions about these terms, contact us at support@aarafashion.in or via the <Link href="/home/support/chat" className="text-amber-600 underline hover:text-amber-700">Support</Link> page.
          </p>
        </section>

        <Link href="/home" className="inline-block rounded-xl border border-amber-300 bg-white px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-50">
          Back to Home
        </Link>
      </main>
    </div>
  );
}
