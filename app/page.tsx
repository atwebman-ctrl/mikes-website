import Link from "next/link";
import NewsletterSignup from "@/components/NewsletterSignup";

const leadEssay = {
  slug: "the-case-for-free-markets",
  category: "Economics",
  title: "The Case for Free Markets in an Age of Uncertainty",
  excerpt:
    "Every generation must re-learn what the last forgot: that the spontaneous order of voluntary exchange produces outcomes no central authority could design, plan, or improve upon. When politicians demand intervention, they are not offering solutions — they are offering the illusion of control over a system too complex for any mind to grasp. The market is not perfect. It is merely indispensable.",
  author: "James Whitfield",
  date: "March 2024",
  readTime: "12 min",
};

const secondaryEssays = [
  {
    slug: "decline-of-the-west-myth",
    category: "Civilization",
    title: "The 'Decline of the West' Is a Choice, Not a Fate",
    excerpt:
      "Civilisations do not have biological life-cycles. They are built, sustained, and abandoned by people making choices. The West's inheritance is a tradition, and traditions die when they stop being transmitted.",
    author: "Catherine Holt",
    date: "February 2024",
  },
  {
    slug: "marxism-persistent-appeal",
    category: "Philosophy",
    title: "Why Marxism Persists Despite Its Record",
    excerpt:
      "One hundred million dead. Economies destroyed. And yet the ideology responsible retains a grip on the academy. The explanation is not ignorance — it is that Marxism satisfies a hunger for moral certainty that refutation alone cannot address.",
    author: "Robert Ashby",
    date: "January 2024",
  },
];

const S = {
  bg: "#0c0f16",
  bgRaised: "#111520",
  border: "#222733",
  borderMid: "#2d3240",
  fg: "#ede9e1",
  fgBody: "#bfbbb3",
  fgMuted: "#7a7870",
  fgDim: "#43413c",
  accent: "#c9a84c",
} as const;

export default function Home() {
  return (
    <div style={{ background: S.bg }}>

      {/* ─── Hero ─── */}
      <section style={{ borderBottom: `1px solid ${S.border}` }}>
        <div className="max-w-6xl mx-auto px-6 pt-16 pb-14 md:pt-28 md:pb-20">

          {/* Overline */}
          <p className="sans label mb-8" style={{ color: S.accent }}>
            A Journal of Ideas
          </p>

          {/* Headline */}
          <h1
            style={{
              color: S.fg,
              fontFamily: "Georgia, serif",
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              maxWidth: "820px",
            }}
            className="text-5xl sm:text-6xl md:text-7xl font-bold mb-8"
          >
            Freedom is not the default. It has to be argued for.
          </h1>

          {/* Rule */}
          <div style={{ borderTop: `1px solid ${S.borderMid}`, marginBottom: "2rem" }} />

          {/* Subhead + CTA row */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
            <p
              style={{ color: S.fgMuted, lineHeight: 1.72, maxWidth: "520px" }}
              className="sans text-base"
            >
              The Western Standard publishes serious, uncompromising essays in
              defense of free markets, individual liberty, and the Western
              tradition — against Marxism, collectivism, and the soft tyranny of
              ideological conformity.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <Link
                href="/essays"
                style={{
                  background: S.accent,
                  color: S.bg,
                  fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  fontWeight: 700,
                  padding: "12px 28px",
                  display: "inline-block",
                  textAlign: "center",
                }}
                className="hover:opacity-90 transition-opacity"
              >
                Read Our Essays
              </Link>
              <Link
                href="/about"
                style={{
                  border: `1px solid ${S.borderMid}`,
                  color: S.fgMuted,
                  fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                  fontSize: "0.6875rem",
                  letterSpacing: "0.16em",
                  textTransform: "uppercase",
                  padding: "12px 28px",
                  display: "inline-block",
                  textAlign: "center",
                }}
                className="hover:border-gray-500 transition-colors"
              >
                Our Mission
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured essays ─── */}
      <section style={{ borderBottom: `1px solid ${S.border}` }}>
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">

          {/* Section label */}
          <div className="flex items-center gap-4 mb-8">
            <p className="sans label" style={{ color: S.accent, whiteSpace: "nowrap" }}>
              Featured Essays
            </p>
            <div style={{ borderTop: `1px solid ${S.border}`, flex: 1 }} />
            <Link
              href="/essays"
              style={{
                fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                fontSize: "0.6875rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: S.fgDim,
                whiteSpace: "nowrap",
              }}
              className="hover:text-gray-400 transition-colors"
            >
              All Essays →
            </Link>
          </div>

          {/* Magazine grid: lead left, two secondary right */}
          <div
            className="grid md:grid-cols-12 gap-px"
            style={{ background: S.border }}
          >
            {/* Lead essay */}
            <article
              className="md:col-span-7 group flex flex-col justify-between p-8 md:p-10"
              style={{ background: S.bg }}
            >
              <div>
                <p className="sans label mb-4" style={{ color: S.accent }}>
                  {leadEssay.category}
                </p>
                <h2
                  style={{
                    color: S.fg,
                    fontFamily: "Georgia, serif",
                    lineHeight: 1.2,
                    letterSpacing: "-0.02em",
                  }}
                  className="text-2xl md:text-3xl font-bold mb-5"
                >
                  <Link href={`/essays/${leadEssay.slug}`} className="group-hover:opacity-80 transition-opacity">
                    {leadEssay.title}
                  </Link>
                </h2>
                <p
                  style={{ color: S.fgMuted, lineHeight: 1.75, fontSize: "0.9375rem" }}
                  className="sans mb-6"
                >
                  {leadEssay.excerpt}
                </p>
              </div>
              <div className="flex items-center justify-between" style={{ borderTop: `1px solid ${S.border}`, paddingTop: "1.25rem", marginTop: "0.5rem" }}>
                <div>
                  <p style={{ color: S.fgBody, fontSize: "0.8125rem" }} className="sans font-medium">
                    {leadEssay.author}
                  </p>
                  <p style={{ color: S.fgDim, fontSize: "0.6875rem" }} className="sans">
                    {leadEssay.date} · {leadEssay.readTime}
                  </p>
                </div>
                <Link
                  href={`/essays/${leadEssay.slug}`}
                  style={{
                    color: S.accent,
                    fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                    fontSize: "0.6875rem",
                    letterSpacing: "0.12em",
                    textTransform: "uppercase",
                  }}
                  className="hover:opacity-70 transition-opacity"
                >
                  Read →
                </Link>
              </div>
            </article>

            {/* Secondary essays */}
            <div className="md:col-span-5 flex flex-col gap-px" style={{ background: S.border }}>
              {secondaryEssays.map((essay) => (
                <article
                  key={essay.slug}
                  className="flex-1 group flex flex-col justify-between p-7 md:p-8"
                  style={{ background: S.bg }}
                >
                  <div>
                    <p className="sans label mb-3" style={{ color: S.accent }}>
                      {essay.category}
                    </p>
                    <h2
                      style={{
                        color: S.fg,
                        fontFamily: "Georgia, serif",
                        lineHeight: 1.28,
                        letterSpacing: "-0.018em",
                      }}
                      className="text-lg font-bold mb-3 group-hover:opacity-80 transition-opacity"
                    >
                      <Link href={`/essays/${essay.slug}`}>{essay.title}</Link>
                    </h2>
                    <p style={{ color: S.fgMuted, lineHeight: 1.68, fontSize: "0.875rem" }} className="sans">
                      {essay.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between mt-5" style={{ borderTop: `1px solid ${S.border}`, paddingTop: "1rem" }}>
                    <div>
                      <p style={{ color: S.fgBody, fontSize: "0.75rem" }} className="sans font-medium">
                        {essay.author}
                      </p>
                      <p style={{ color: S.fgDim, fontSize: "0.6875rem" }} className="sans">
                        {essay.date}
                      </p>
                    </div>
                    <Link
                      href={`/essays/${essay.slug}`}
                      style={{ color: S.accent, fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase" }}
                      className="sans hover:opacity-70 transition-opacity"
                    >
                      Read →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Mission pullquote ─── */}
      <section style={{ background: S.bgRaised, borderBottom: `1px solid ${S.border}` }} className="py-20 md:py-28">
        <div className="max-w-3xl mx-auto px-6">
          <p className="sans label mb-8 text-center" style={{ color: S.fgDim }}>
            From the Editors
          </p>
          <blockquote
            style={{
              color: S.fg,
              fontFamily: "Georgia, serif",
              lineHeight: 1.6,
              fontSize: "clamp(1.35rem, 3vw, 1.75rem)",
              letterSpacing: "-0.02em",
            }}
            className="text-center"
          >
            "Every collectivist experiment in history has ended the same way:
            with the state holding power it was never meant to have, and
            individuals holding freedoms they were never meant to lose. The
            lesson is not complicated. We simply refuse to learn it."
          </blockquote>
          <div style={{ borderTop: `1px solid ${S.borderMid}`, marginTop: "2.5rem" }} />
        </div>
      </section>

      {/* ─── Why we exist ─── */}
      <section style={{ borderBottom: `1px solid ${S.border}` }} className="py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-px" style={{ background: S.border }}>
            {[
              {
                label: "Free Markets",
                body: "We hold that voluntary exchange, private property, and the price mechanism are not merely efficient — they are morally just. The market is the only economic system compatible with human freedom.",
              },
              {
                label: "Individual Liberty",
                body: "The individual — not the class, the collective, or the state — is the basic unit of moral concern. Every ideology that subordinates the individual to the collective is an ideology we oppose.",
              },
              {
                label: "Western Tradition",
                body: "The heritage running from Athens through the Enlightenment and the English constitutional tradition produced the freest societies in history. That heritage is worth understanding and defending.",
              },
            ].map((item) => (
              <div key={item.label} className="p-8 md:p-10" style={{ background: S.bg }}>
                <p className="sans label mb-4" style={{ color: S.accent }}>
                  {item.label}
                </p>
                <p style={{ color: S.fgMuted, lineHeight: 1.72, fontSize: "0.9375rem" }} className="sans">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link
              href="/about"
              style={{
                color: S.fgMuted,
                fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                fontSize: "0.6875rem",
                letterSpacing: "0.16em",
                textTransform: "uppercase",
                border: `1px solid ${S.borderMid}`,
                padding: "10px 24px",
                display: "inline-block",
              }}
              className="hover:border-gray-500 transition-colors"
            >
              Read Our Full Mission
            </Link>
          </div>
        </div>
      </section>

      <NewsletterSignup />
    </div>
  );
}
