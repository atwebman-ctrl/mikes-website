"use client";

import { useState } from "react";

const S = {
  bg: "#0c0f16",
  border: "#222733",
  borderMid: "#2d3240",
  fg: "#ede9e1",
  fgMuted: "#7a7870",
  fgDim: "#43413c",
  accent: "#c9a84c",
} as const;

export default function NewsletterSignup() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitted">("idle");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email) return;
    setStatus("submitted");
  }

  return (
    <section style={{ background: "#111520", borderTop: `1px solid ${S.border}` }} className="py-16 md:py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-xl">
          <p
            style={{
              fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
              fontSize: "0.6875rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: S.accent,
            }}
            className="mb-4"
          >
            Stay Informed
          </p>
          <h2
            style={{
              color: S.fg,
              fontFamily: "Georgia, serif",
              lineHeight: 1.2,
              letterSpacing: "-0.02em",
            }}
            className="text-2xl md:text-3xl font-bold mb-3"
          >
            New essays, delivered to your inbox.
          </h2>
          <p
            style={{ color: S.fgMuted, lineHeight: 1.7, fontSize: "0.9375rem" }}
            className="sans mb-8"
          >
            No noise. No newsletters about newsletters. When we publish something
            worth reading, we'll send it.
          </p>

          {status === "submitted" ? (
            <div
              style={{ border: `1px solid ${S.accent}44`, color: S.accent, padding: "14px 20px" }}
              className="sans text-sm"
            >
              You're on the list. We'll be in touch.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 sm:gap-0">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                style={{
                  background: "#0c0f16",
                  border: `1px solid ${S.borderMid}`,
                  color: S.fg,
                  outline: "none",
                  fontSize: "0.9rem",
                  padding: "12px 16px",
                  flex: 1,
                  width: "100%",
                }}
                className="sans focus:border-amber-600 transition-colors sm:[border-right:none]"
              />
              <button
                type="submit"
                style={{
                  background: S.accent,
                  color: "#0c0f16",
                  fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  padding: "12px 24px",
                  border: `1px solid ${S.accent}`,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                }}
                className="w-full sm:w-auto hover:opacity-90 transition-opacity"
              >
                Stay Informed
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
