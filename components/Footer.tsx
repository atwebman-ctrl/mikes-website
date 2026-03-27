import Link from "next/link";

const S = {
  bg: "#090c12",
  border: "#222733",
  fg: "#ede9e1",
  fgMuted: "#7a7870",
  fgDim: "#43413c",
  accent: "#c9a84c",
} as const;

export default function Footer() {
  return (
    <footer style={{ background: S.bg, borderTop: `1px solid ${S.border}` }}>
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div className="grid md:grid-cols-3 gap-10 md:gap-16 mb-12">

          {/* Brand */}
          <div className="md:col-span-2">
            <p
              style={{ color: S.fg, fontFamily: "Georgia, serif", letterSpacing: "-0.02em" }}
              className="text-xl font-bold mb-3"
            >
              The Western Standard
            </p>
            <p style={{ color: S.fgMuted, lineHeight: 1.72, fontSize: "0.9375rem", maxWidth: "420px" }} className="sans">
              A journal of ideas in defense of Western civilization, free
              markets, and the principles of ordered liberty that made the
              modern world possible.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p
              style={{
                fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                fontSize: "0.6875rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: S.fgDim,
              }}
              className="mb-4"
            >
              Navigation
            </p>
            <div className="flex flex-col gap-3">
              {[
                { href: "/", label: "Home" },
                { href: "/essays", label: "Essays" },
                { href: "/about", label: "About" },
                { href: "/contact", label: "Contact" },
              ].map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  style={{ color: S.fgMuted, fontSize: "0.9rem" }}
                  className="sans hover:text-gray-300 transition-colors"
                >
                  {label}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${S.border}`, paddingTop: "1.5rem" }} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p style={{ color: S.fgDim, fontSize: "0.75rem" }} className="sans">
            © {new Date().getFullYear()} The Western Standard. All rights reserved.
          </p>
          <p style={{ color: S.fgDim, fontSize: "0.75rem" }} className="sans">
            Independent. Uncompromising. Est. 2024.
          </p>
        </div>
      </div>
    </footer>
  );
}
