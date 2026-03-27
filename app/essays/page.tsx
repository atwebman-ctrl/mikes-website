import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Essays",
  description: "Long-form essays on economics, philosophy, history, and the defense of Western civilization.",
};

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

const essays = [
  {
    slug: "the-case-for-free-markets",
    category: "Economics",
    title: "The Case for Free Markets in an Age of Uncertainty",
    excerpt:
      "Every generation must re-learn what the last forgot: that the spontaneous order of voluntary exchange produces outcomes no central authority could design, plan, or improve upon. When politicians demand intervention, they are not offering solutions — they are offering the illusion of control.",
    author: "James Whitfield",
    date: "March 2024",
    readTime: "12 min",
  },
  {
    slug: "decline-of-the-west-myth",
    category: "Civilization",
    title: "The 'Decline of the West' Is a Choice, Not a Fate",
    excerpt:
      "Spengler was wrong, and his descendants are wrong to follow him. Civilisations do not have biological life-cycles. The West's inheritance — reason, liberty, constitutional order — is a tradition, and traditions die when they stop being transmitted.",
    author: "Catherine Holt",
    date: "February 2024",
    readTime: "15 min",
  },
  {
    slug: "marxism-persistent-appeal",
    category: "Philosophy",
    title: "Why Marxism Persists Despite Its Record",
    excerpt:
      "One hundred million dead. Economies destroyed. Dissidents in gulags and mass graves. And yet the ideology responsible retains a grip on the academy. The explanation is not ignorance — it is that Marxism satisfies a hunger for moral certainty that empirical refutation alone cannot address.",
    author: "Robert Ashby",
    date: "January 2024",
    readTime: "18 min",
  },
  {
    slug: "property-rights-foundation",
    category: "Law & Liberty",
    title: "Property Rights as the Foundation of All Other Rights",
    excerpt:
      "Without the right to hold and exchange property, every other right becomes conditional on the tolerance of whoever controls the resources you need to exercise it. Locke understood this. We have largely forgotten it.",
    author: "Margaret Ellis",
    date: "December 2023",
    readTime: "14 min",
  },
  {
    slug: "smiths-invisible-hand-revisited",
    category: "Economics",
    title: "Adam Smith's Invisible Hand, Reconsidered",
    excerpt:
      "Smith's insight was never that greed is good or that markets are infallible. It was that the pursuit of self-interest, channelled through voluntary exchange and constrained by law, reliably produces social outcomes that no central authority could replicate.",
    author: "James Whitfield",
    date: "November 2023",
    readTime: "13 min",
  },
  {
    slug: "magna-carta-living-document",
    category: "History",
    title: "Magna Carta and the Long Birth of Constitutional Government",
    excerpt:
      "Magna Carta was not a democratic document. It was a feudal bargain between a king and his barons. And yet from that narrow, self-interested agreement grew the principle that no one — not even a sovereign — stands above the law.",
    author: "Catherine Holt",
    date: "October 2023",
    readTime: "17 min",
  },
  {
    slug: "hayek-knowledge-problem",
    category: "Economics",
    title: "Hayek's Knowledge Problem Has Never Been More Relevant",
    excerpt:
      "Hayek's argument against central planning was not primarily about incentives — it was about epistemology. The knowledge required to coordinate a modern economy does not exist in any single mind or database. It is dispersed, encoded in prices, and constantly changing.",
    author: "Robert Ashby",
    date: "September 2023",
    readTime: "11 min",
  },
  {
    slug: "capitalism-lifted-billions",
    category: "Economics",
    title: "Capitalism Lifted a Billion People Out of Poverty. Why Don't We Celebrate It?",
    excerpt:
      "Between 1990 and 2015, extreme poverty fell from 36% to under 10% of the world's population — the fastest reduction in human deprivation in history. It was not achieved by aid or agreements. It was achieved by the expansion of market economies into regions that had been closed to them.",
    author: "Margaret Ellis",
    date: "August 2023",
    readTime: "10 min",
  },
];

const categories = ["All", "Economics", "Philosophy", "Civilization", "History", "Law & Liberty"];

export default function Essays() {
  return (
    <div style={{ background: S.bg }}>

      {/* Page header */}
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
            Essays
          </h1>
          <p style={{ color: S.fgMuted, maxWidth: "480px", lineHeight: 1.7 }} className="sans text-sm md:text-base">
            Long-form writing on economics, political philosophy, history, and the
            institutions that sustain or undermine free societies.
          </p>
        </div>
      </div>

      {/* Category filter */}
      <div style={{ borderBottom: `1px solid ${S.border}`, background: S.bg }} className="sticky top-[66px] z-40">
        <div className="max-w-6xl mx-auto px-6 py-3 flex gap-6 overflow-x-auto">
          {categories.map((cat, i) => (
            <button
              key={cat}
              style={{
                fontFamily: "var(--font-geist-sans), system-ui, sans-serif",
                fontSize: "0.6875rem",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: i === 0 ? S.accent : S.fgDim,
                background: "none",
                border: "none",
                borderBottom: i === 0 ? `1px solid ${S.accent}` : "1px solid transparent",
                cursor: "pointer",
                padding: "4px 0",
                whiteSpace: "nowrap",
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Essay grid */}
      <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
        <div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-px"
          style={{ background: S.border }}
        >
          {essays.map((essay) => (
            <article
              key={essay.slug}
              className="group flex flex-col p-7 md:p-8"
              style={{ background: S.bg }}
            >
              {/* Category + date */}
              <div className="flex items-center justify-between mb-4">
                <p
                  style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontSize: "0.6rem", letterSpacing: "0.18em", textTransform: "uppercase", color: S.accent }}
                >
                  {essay.category}
                </p>
                <p style={{ color: S.fgDim, fontSize: "0.6875rem" }} className="sans">
                  {essay.date}
                </p>
              </div>

              {/* Title */}
              <h2
                style={{ color: S.fg, fontFamily: "Georgia, serif", lineHeight: 1.3, letterSpacing: "-0.018em", fontSize: "1.0625rem" }}
                className="font-bold mb-3 group-hover:opacity-80 transition-opacity flex-shrink-0"
              >
                <Link href={`/essays/${essay.slug}`}>{essay.title}</Link>
              </h2>

              {/* Excerpt */}
              <p
                style={{ color: S.fgMuted, lineHeight: 1.7, fontSize: "0.875rem" }}
                className="sans flex-1 mb-6"
              >
                {essay.excerpt}
              </p>

              {/* Footer */}
              <div
                className="flex items-center justify-between pt-4"
                style={{ borderTop: `1px solid ${S.border}` }}
              >
                <div>
                  <p style={{ color: S.fgBody, fontSize: "0.8125rem", fontWeight: 500 }} className="sans">
                    {essay.author}
                  </p>
                  <p style={{ color: S.fgDim, fontSize: "0.6875rem" }} className="sans">
                    {essay.readTime} read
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
  );
}
