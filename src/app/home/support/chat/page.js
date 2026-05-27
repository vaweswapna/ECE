"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";

const QUICK_ACTIONS = [
  { id: "track", label: "Track order" },
  { id: "return", label: "Return / exchange" },
  { id: "payment", label: "Payment issue" },
  { id: "support", label: "Talk to support" },
];

export default function SupportChatPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const orderId = searchParams.get("orderId") || "ORD-123456";

  const [messages, setMessages] = useState([
    {
      id: 1,
      from: "bot",
      text: "Hi! I'm Aara Assistant. How can I help you with this order?",
      timestamp: "Now",
    },
  ]);

  useEffect(() => {
    // Scroll to bottom on new messages
    const container = document.getElementById("support-chat-scroll");
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages]);

  const addMessage = (from, text) => {
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        from,
        text,
        timestamp: "Now",
      },
    ]);
  };

  const handleQuickAction = (id) => {
    if (id === "track") {
      addMessage("user", "Track my order status.");
      addMessage(
        "bot",
        "Your order is currently Packed and will be shipped soon."
      );
    } else if (id === "return") {
      addMessage("user", "I want to return / exchange this order.");
      addMessage(
        "bot",
        "You can request a return within 7 days of delivery. A support agent will review your request shortly."
      );
    } else if (id === "payment") {
      addMessage("user", "I have a question about payment.");
      addMessage(
        "bot",
        "Please share a few details about your payment issue. If needed, an agent will join the chat."
      );
    } else if (id === "support") {
      addMessage("user", "I want to talk to support.");
      addMessage(
        "admin",
        "Hi, this is Aara Support. We have received your request and will assist you shortly."
      );
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-amber-50/80">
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
          <div className="flex flex-1 flex-col">
            <span className="text-sm font-semibold text-amber-900">
              Support chat
            </span>
            <span className="text-[11px] text-amber-700">
              Order ID:{" "}
              <span className="font-mono font-medium">{orderId}</span>
            </span>
          </div>
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        {/* Quick actions */}
        <section className="px-4 pt-3 pb-2">
          <p className="mb-1 text-[11px] font-medium text-amber-800">
            Quick actions
          </p>
          <div className="flex flex-wrap gap-1.5">
            {QUICK_ACTIONS.map((qa) => (
              <button
                key={qa.id}
                type="button"
                onClick={() => handleQuickAction(qa.id)}
                className="rounded-full border border-amber-200 bg-white px-3 py-1 text-[11px] font-medium text-amber-800 shadow-sm hover:bg-amber-50"
              >
                {qa.label}
              </button>
            ))}
          </div>
        </section>

        {/* Chat messages */}
        <section
          id="support-chat-scroll"
          className="flex-1 overflow-y-auto px-4 pb-4"
        >
          <div className="space-y-2">
            {messages.map((m) => {
              const isUser = m.from === "user";
              const isAdmin = m.from === "admin";
              const alignClass = isUser || isAdmin ? "items-end" : "items-start";
              const bubbleClass = isUser
                ? "bg-amber-500 text-white rounded-2xl rounded-br-none"
                : isAdmin
                ? "bg-amber-900 text-white rounded-2xl rounded-bl-none"
                : "bg-white text-amber-900 border border-amber-200 rounded-2xl rounded-bl-none";

              const label =
                m.from === "bot" ? "Assistant" : isAdmin ? "Support" : "You";

              return (
                <div key={m.id} className={`flex ${alignClass}`}>
                  <div className="max-w-[80%]">
                    <p className="mb-0.5 text-[10px] text-amber-600">
                      {label}
                    </p>
                    <div
                      className={`px-3 py-2 text-[11px] shadow-sm ${bubbleClass}`}
                    >
                      {m.text}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Footer hint */}
        <div className="border-t border-amber-200 bg-amber-50/95 px-4 py-2 text-center text-[10px] text-amber-700">
          This is a demo chat. Messages are not sent to a real agent.
        </div>
      </main>
    </div>
  );
}

