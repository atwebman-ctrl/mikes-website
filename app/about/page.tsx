import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description: "The mission and principles of The Western Standard.",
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

const principles = [
  {
    title: "Free Markets",
    body: "We hold that voluntary exchange, private property, and the price mechanism are not merely efficient — they are morally just. No bureaucrat, committee, or algorithm can replicate what billions of individuals communicating through prices accomplish every day. The market is the only economic system compatible with human freedom, and we will say so without apology.",
  },
  {
    title: "Individual Liberty",
    body: "The individual — not the class, the collective, or the state — is the basic unit of moral concern. Rights belong to persons, not groups. Every ideology that subordinates the individual to the collective, whether under the banner of socialism, identity politics, or nationalist solidarity, is an ideology we oppose.",
  },
  {
    title: "The Western Tradition",
    body: "The philosophical heritage running from Athens and Jerusalem through the Reformation, the Enlightenment, and the English constitutional tradition produced something historically extraordinary: societies built on reason, rights, and the rule of law. We do not take this for granted, and we refuse to be ashamed of it.",
  },
  {
    title: "Anti-Marxism",
    body: "Marxism — in all its variants, classical and neo — is not merely a failed economic theory. It is a totalizing ideology that, wherever it has held power, has produced poverty, repression, and mass death. We engage it seriously because serious engagement is the only effective refutation. But we do not pretend the verdict of history is ambiguous.",
  },
  {
    title: "Limited Government",
    body: "The purpose of the state is to protect individual rights, enforce contracts, and maintain order — not to engineer social outcomes, redistribute virtue, or manage the economy. Every expansion of state power beyond these functions is a deduction from the sum of human freedom.",
  },
  {
    title: "Honest Inquiry",
    body: "We are advocates, but we are not propagandists. We follow arguments where they lead, acknowledge difficulty within our own tradition, and engage opposing ideas on their strongest terms. The case for liberty is strong enough that it does not require us to cheat.",
  },
];

export default function About() {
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
            className="text-3xl md:text-5xl font-bold"
          >
            Our Mission
          </h1>
        </div>
      </div>

      {/* Body */}
      <div className="max-w-3xl mx-auto px-6 py-14 md:py-20">

        {/* Opening */}
        <div className="mb-12">
          <p style={{ color: S.fg, fontFamily: "Georgia, serif", lineHeight: 1.75, letterSpacing: "-0.01em" }} className="text-lg md:text-xl mb-6">
            The Western Standard exists because the ideas that built free
            societies — free markets, individual rights, constitutional
            government, and the moral inheritance of Western civilization — are
            under more serious intellectual assault than at any point in living
            memory. We were founded to respond to that assault with rigour,
            clarity, and without apology.
          </p>

          <p style={{ color: S.fgMuted, lineHeight: 1.8 }} className="sans text-base mb-5">
            Marxism did not die with the Soviet Union. It mutated. Today it
            operates through the language of equity, decolonisation, and
            systemic critique — different vocabulary, same underlying logic:
            that society is a structure of oppression to be dismantled, that
            individual achievement is a myth, and that the state is the proper
            vehicle for remaking human relations from the ground up. We reject
            that logic entirely, and we explain why in every issue.
          </p>

          <p style={{ color: S.fgMuted, lineHeight: 1.8 }} className="sans text-base mb-5">
            Our intellectual tradition runs from Locke, Smith, and Burke through
            Tocqueville, Acton, and Hayek. These are not names on a syllabus —
            they are the architects of the most successful experiment in human
            self-government ever conducted. Their insights about the limits of
            state power, the knowledge embedded in prices, and the danger of
            utopian ideology are not dated. They are urgently relevant.
          </p>

          <p style={{ color: S.fgMuted, lineHeight: 1.8 }} className="sans text-base">
            We are advocates for a position, and we are honest about that. But
            we are not a propaganda sheet. We engage the strongest versions of
            opposing arguments. We acknowledge genuine complexity. We hold
            ourselves to the same standard of evidence we demand from others.
            The case for freedom is strong. It does not need to be made
            dishonestly.
          </p>
        </div>

        {/* Divider */}
        <div style={{ borderTop: `1px solid ${S.borderMid}` }} className="mb-12" />

        {/* Principles */}
        <div className="mb-12">
          <p
            style={{ fontFamily: "var(--font-geist-sans), system-ui, sans-serif", fontSize: "0.6875rem", letterSpacing: "0.18em", textTransform: "uppercase", color: S.fgDim }}
            className="mb-10"
          >
            What We Believe
          </p>

          <div className="flex flex-col">
            {principles.map((p, i) => (
              <div
                key={p.title}
                className="flex gap-8 py-8"
                style={{ borderTop: i === 0 ? `1px solid ${S.border}` : `1px solid ${S.border}` }}
              >
                <div className="flex-shrink-0 w-px self-stretch" style={{ background: S.accent, opacity: 0.45 }} />
                <div>
                  <h3
                    style={{ color: S.fg, fontFamily: "Georgia, serif", letterSpacing: "-0.015em" }}
                    className="text-lg font-bold mb-2"
                  >
                    {p.title}
                  </h3>
                  <p style={{ color: S.fgMuted, lineHeight: 1.75 }} className="sans text-sm">
                    {p.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div style={{ borderTop: `1px solid ${S.borderMid}` }} className="mb-12" />

        {/* Closing */}
        <div>
          <p style={{ color: S.fgMuted, lineHeight: 1.8 }} className="sans text-base mb-4">
            We write for people who take ideas seriously — who understand that
            the policy disasters of the twentieth century were not accidents, but
            the predictable consequence of bad philosophy given political power.
            If you believe that the defense of Western civilization and free
            markets is an intellectual project as much as a political one, this
            publication is for you.
          </p>
          <p style={{ color: S.fgMuted, lineHeight: 1.8 }} className="sans text-sm mb-4">
            We welcome contributors who share our commitment to rigorous,
            honest argument. Essay proposals and letters to the editor can be
            submitted through our{" "}
            <Link href="/contact" style={{ color: S.accent }} className="hover:opacity-70 transition-opacity">
              contact page
            </Link>.
          </p>
          <p style={{ color: S.fgDim, lineHeight: 1.8 }} className="sans text-sm">
            The Western Standard is an independent publication. We accept no
            government funding and carry no advertising that would compromise
            editorial independence.
          </p>
        </div>
      </div>
    </div>
  );
}
