"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

const TABS = { phone: "phone", email: "email" };

export default function AuthPage() {
  const router = useRouter();
  const [tab, setTab] = useState(TABS.phone);
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showOtp, setShowOtp] = useState(false);

  const handlePhoneSubmit = (e) => {
    e.preventDefault();
    if (!phone.trim()) return;
    setShowOtp(true);
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (typeof window !== "undefined") localStorage.setItem("user", "phone_user");
    router.replace("/home");
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (typeof window !== "undefined") localStorage.setItem("user", "email_user");
    router.replace("/home");
  };

  const continueAsGuest = () => {
    if (typeof window !== "undefined") localStorage.setItem("guest", "true");
    router.replace("/home");
  };

  return (
    <div className="min-h-screen bg-amber-50 px-6 py-12">
      <div className="mx-auto max-w-sm">
        <h1 className="mb-2 text-2xl font-bold text-amber-900">Welcome</h1>
        <p className="mb-8 text-amber-800/80">Login or register to continue (dummy — no DB)</p>

        <div className="mb-6 flex rounded-xl bg-amber-100 p-1">
          <button
            onClick={() => { setTab(TABS.phone); setShowOtp(false); }}
            className={`flex-1 rounded-lg py-2 text-sm font-medium ${tab === TABS.phone ? "bg-white text-amber-900 shadow" : "text-amber-700"}`}
          >
            Phone + OTP
          </button>
          <button
            onClick={() => setTab(TABS.email)}
            className={`flex-1 rounded-lg py-2 text-sm font-medium ${tab === TABS.email ? "bg-white text-amber-900 shadow" : "text-amber-700"}`}
          >
            Email + Password
          </button>
        </div>

        {tab === TABS.phone && (
          <form onSubmit={showOtp ? handleOtpSubmit : handlePhoneSubmit} className="space-y-4">
            {!showOtp ? (
              <>
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-amber-900 placeholder:text-amber-400"
                />
                <button type="submit" className="w-full rounded-xl bg-amber-500 py-3 font-medium text-white">
                  Send OTP
                </button>
              </>
            ) : (
              <>
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-amber-900 placeholder:text-amber-400"
                />
                <button type="submit" className="w-full rounded-xl bg-amber-500 py-3 font-medium text-white">
                  Verify & Continue
                </button>
                <button type="button" onClick={() => setShowOtp(false)} className="w-full text-sm text-amber-600">
                  Change number
                </button>
              </>
            )}
          </form>
        )}

        {tab === TABS.email && (
          <form onSubmit={handleEmailSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-amber-900 placeholder:text-amber-400"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-amber-200 bg-white px-4 py-3 text-amber-900 placeholder:text-amber-400"
            />
            <button type="submit" className="w-full rounded-xl bg-amber-500 py-3 font-medium text-white">
              Login / Register
            </button>
          </form>
        )}

        <div className="mt-8 border-t border-amber-200 pt-6">
          <button
            onClick={continueAsGuest}
            className="w-full rounded-xl border-2 border-amber-400 py-3 font-medium text-amber-800"
          >
            Continue as Guest
          </button>
          <p className="mt-4 text-center text-xs text-amber-600">
            No database — any input or guest opens the app.
          </p>
        </div>
      </div>
    </div>
  );
}
