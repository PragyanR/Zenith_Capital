import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner, RiskFigures, SectionHead } from "@/components/Blocks";
import { principles } from "@/content/fund";
import library from "@/public/art/campus-library-exterior.webp";

export const metadata: Metadata = {
  title: "Approach",
  description: "How Zenith Capital invests: fundamental research, defined risk limits, and written pitches.",
};

export default function ApproachPage() {
  return (
    <>
      <PageBanner
        eyebrow="Approach"
        title="How the Fund Invests"
        image={library}
        position="30% 55%"
        lede={
          <p>
            Zenith invests part of AEZ&rsquo;s own funds. Members split into four pods, each running one strategy, and every
            position starts with research that the rest of the fund can read.
          </p>
        }
      />

      <section className="section">
        <div className="wrap">
          <p className="font-serif text-[26px] leading-snug text-blue md:text-[32px]" data-reveal>
            {principles.map((p) => p.title).join(" / ")}
          </p>
          <div className="mt-10 grid gap-[var(--gap)] md:grid-cols-3" data-reveal="inner">
            {principles.map((p, i) => (
              <div key={p.title} className="border-t border-rule pt-7" style={{ ["--d" as string]: `${i * 80}ms` }}>
                <p className="figure text-[32px] leading-none">{String(i + 1).padStart(2, "0")}</p>
                <h2 className="mt-4 text-[30px] leading-tight">{p.title}</h2>
                <p className="mt-3 text-[16px] leading-relaxed text-muted">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="risk" className="section border-t border-rule">
        <div className="wrap">
          <SectionHead eyebrow="Risk" title="Risk Limits">
            <p>
              These limits apply to every pod. The VP of Investments monitors them and is responsible for keeping the fund
              inside them.
            </p>
          </SectionHead>
          <div className="mt-12 md:mt-14" data-reveal>
            <RiskFigures />
          </div>
          <p className="mt-6 text-[14px] text-muted">Five controls are mandatory; expand each for its precise definition.</p>
          <div className="mt-12 flex flex-wrap gap-3">
            <Link href="/portfolio/" className="btn btn-primary">See the Portfolio</Link>
            <Link href="/process/" className="btn btn-secondary">See the Process</Link>
          </div>
        </div>
      </section>
    </>
  );
}
