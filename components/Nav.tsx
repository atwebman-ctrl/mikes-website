"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [
  { href: "/essays", label: "Essays" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header style={{ background: "#0c0f16", borderBottom: "1px solid #222733" }} className="sticky top-0 z-50">
      {/* Gold accent line */}
      <div style={{ background: "#c9a84c", height: "2px", opacity: 0.7 }} />

      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Wordmark */}
        <Link href="/" className="flex items-baseline gap-3">
          <span
            style={{
              color: "#ede9e1",
              fontFamily: "Georgia, serif",
              fontSize: "1.2rem",
              letterSpacing: "-0.02em",
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            The Western Standard
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                fontSize: "0.6875rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                color: pathname === href ? "#c9a84c" : "#7a7870",
                transition: "color 0.15s",
              }}
            >
              {label}
            </Link>
          ))}
          <Link
            href="/essays"
            style={{
              fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
              fontSize: "0.6875rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              background: "#c9a84c",
              color: "#0c0f16",
              padding: "6px 16px",
              fontWeight: 600,
            }}
          >
            Read
          </Link>
        </nav>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col gap-[5px] p-2 -mr-2"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {[
            open ? "rotate-45 translate-y-[7px]" : "",
            open ? "opacity-0" : "",
            open ? "-rotate-45 -translate-y-[7px]" : "",
          ].map((cls, i) => (
            <span
              key={i}
              style={{ background: "#7a7870" }}
              className={`block w-5 h-0.5 transition-all duration-200 origin-center ${cls}`}
            />
          ))}
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div style={{ background: "#111520", borderTop: "1px solid #222733" }}>
          <div className="max-w-6xl mx-auto px-6 py-2">
            {[{ href: "/", label: "Home" }, ...links].map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                style={{
                  fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                  fontSize: "0.8rem",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  color: pathname === href ? "#c9a84c" : "#7a7870",
                  borderBottom: "1px solid #222733",
                  display: "block",
                  padding: "14px 0",
                }}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
