"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeftIcon } from "@heroicons/react/24/outline";

export default function PrivacyPage() {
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
          <span className="flex-1 text-lg font-semibold text-amber-900">Privacy Policy</span>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-6 text-sm text-amber-900">
        <h1 className="mb-4 text-xl font-bold">Privacy Policy</h1>
        <p className="mb-4 text-amber-800/90">
          Last updated: {new Date().toLocaleDateString("en-IN")}. Aara Fashion respects your privacy and is committed to protecting your personal data.
        </p>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">1. Information We Collect</h2>
          <p className="text-amber-800/90">
            We may collect your name, email, phone number, delivery address, and payment details when you place an order or create an account. We also collect usage data such as device and browsing information to improve our service.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">2. How We Use It</h2>
          <p className="text-amber-800/90">
            We use your information to process orders, send updates, provide customer support, improve our website, and send promotional communications (with your consent). We do not sell your personal data to third parties.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">3. Data Security</h2>
          <p className="text-amber-800/90">
            We implement appropriate technical and organizational measures to protect your data against unauthorized access, loss, or misuse. Payment information is processed through secure channels.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">4. Your Rights</h2>
          <p className="text-amber-800/90">
            You may request access, correction, or deletion of your personal data. You can opt out of marketing emails at any time. For requests, contact us at support@aarafashion.in.
          </p>
        </section>

        <section className="mb-6">
          <h2 className="mb-2 font-semibold text-amber-900">5. Contact</h2>
          <p className="text-amber-800/90">
            For privacy-related questions, email support@aarafashion.in or use our <Link href="/home/support/chat" className="text-amber-600 underline hover:text-amber-700">Support</Link> page.
          </p>
        </section>

        <Link href="/home" className="inline-block rounded-xl border border-amber-300 bg-white px-4 py-2 text-sm font-medium text-amber-800 hover:bg-amber-50">
          Back to Home
        </Link>
      </main>
    </div>
  );
}
