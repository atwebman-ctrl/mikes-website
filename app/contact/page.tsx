"use client";

import { useState } from "react";

const S = {
  bg: "#0c0f16",
  bgRaised: "#111520",
  bgInput: "#0e1119",
  border: "#222733",
  borderMid: "#2d3240",
  fg: "#ede9e1",
  fgBody: "#bfbbb3",
  fgMuted: "#7a7870",
  fgDim: "#43413c",
  accent: "#c9a84c",
} as const;

const inputStyle = {
  background: S.bgInput,
  border: `1px solid ${S.borderMid}`,
  color: S.fg,
  outline: "none",
  width: "100%",
  padding: "12px 14px",
  fontSize: "0.9rem",
  fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
};

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1200);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="grid md:grid-cols-2 gap-5">
        <div className="flex flex-col gap-2">
          <label style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontSize: "0.6875rem", letterSpacing: "0.16em", textTransform: "uppercase", color: S.fgMuted }}>
            Name
          </label>
          <input id="name" name="name" type="text" required placeholder="Your name" style={inputStyle} className="focus:border-amber-600 transition-colors" />
        </div>
        <div className="flex flex-col gap-2">
          <label style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontSize: "0.6875rem", letterSpacing: "0.16em", textTransform: "uppercase", color: S.fgMuted }}>
            Email
          </label>
          <input id="email" name="email" type="email" required placeholder="your@email.com" style={inputStyle} className="focus:border-amber-600 transition-colors" />
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontSize: "0.6875rem", letterSpacing: "0.16em", textTransform: "uppercase", color: S.fgMuted }}>
          Subject
        </label>
        <select id="subject" name="subject" required style={{ ...inputStyle, cursor: "pointer" }} className="focus:border-amber-600 transition-colors">
          <option value="">Select a subject</option>
          <option value="essay-submission">Essay Submission</option>
          <option value="general-inquiry">General Inquiry</option>
          <option value="letters-editor">Letter to the Editor</option>
          <option value="other">Other</option>
        </select>
      </div>

      <div className="flex flex-col gap-2">
        <label style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontSize: "0.6875rem", letterSpacing: "0.16em", textTransform: "uppercase", color: S.fgMuted }}>
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={7}
          required
          placeholder="Your message..."
          style={{ ...inputStyle, resize: "vertical" }}
          className="focus:border-amber-600 transition-colors"
        />
      </div>

      {status === "sent" ? (
        <div style={{ border: `1px solid ${S.accent}44`, color: S.accent, padding: "14px 16px" }} className="sans text-sm">
          Thank you. Your message has been received. We will be in touch.
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === "sending"}
          style={{
            background: S.accent,
            color: S.bg,
            fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
            fontSize: "0.6875rem",
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            fontWeight: 700,
            padding: "13px 28px",
            border: "none",
            cursor: "pointer",
          }}
          className="w-full sm:w-auto hover:opacity-90 transition-opacity disabled:opacity-50"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>
      )}
    </form>
  );
}

export default function Contact() {
  return (
    <div style={{ background: S.bg }}>

      {/* Header */}
      <div style={{ background: S.bgRaised, borderBottom: `1px solid ${S.border}` }} className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-6">
          <p
            style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: S.accent }}
            className="mb-4"
          >
            The Western Standard
          </p>
          <h1
            style={{ color: S.fg, fontFamily: "Georgia, serif", letterSpacing: "-0.025em" }}
            className="text-3xl md:text-5xl font-bold mb-4"
          >
            Get in Touch
          </h1>
          <p style={{ color: S.fgMuted, maxWidth: "480px", lineHeight: 1.7 }} className="sans text-sm md:text-base">
            We welcome essay submissions, letters to the editor, and substantive
            correspondence from readers who take ideas seriously.
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-6xl mx-auto px-6 py-14 md:py-20">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16">

          {/* Sidebar */}
          <div className="flex flex-col gap-8">
            {[
              {
                label: "Essay Submissions",
                body: "We publish long-form essays of 1,500–6,000 words on economics, political philosophy, history, culture, and law. We are looking for original argument. Include a short pitch explaining your thesis and why it matters now. We respond within three weeks.",
              },
              {
                label: "Letters to the Editor",
                body: "Substantive responses to our essays are encouraged. We publish letters that advance or challenge the argument. Letters may be edited for length and clarity.",
              },
              {
                label: "General Inquiries",
                body: "For permissions, partnerships, or reader feedback, use the form. We read every message, though we cannot guarantee a personal reply to all.",
              },
            ].map((item, i) => (
              <div key={item.label} style={{ borderTop: `1px solid ${S.border}`, paddingTop: "1.5rem" }}>
                <p
                  style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontSize: "0.6875rem", letterSpacing: "0.16em", textTransform: "uppercase", color: S.accent }}
                  className="mb-3"
                >
                  {item.label}
                </p>
                <p style={{ color: S.fgMuted, lineHeight: 1.75 }} className="sans text-sm">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="md:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
