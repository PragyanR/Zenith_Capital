import type { Metadata } from "next";
import { AllocationBar, PageBanner, PodAccordion } from "@/components/Blocks";
import { pods } from "@/content/fund";
import bay from "@/public/art/bay-overlook.webp";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Zenith Capital's target allocation across four strategy pods: long/short equity, sector ETFs, fixed income, and derivatives.",
};

export default function PortfolioPage() {
  return (
    <>
      <PageBanner
        eyebrow="Portfolio"
        title="Target Allocation by Pod"
        image={bay}
        position="50% 55%"
        lede={
          <p>
            Each pod has a target share of the portfolio. A pod&rsquo;s share can move up to 10 points from its target,
            depending on how it performs.
          </p>
        }
      />

      <section className="section">
        <div className="wrap">
          <div data-reveal>
            <AllocationBar height={26} />
            <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-2 text-[14.5px] text-muted">
              {pods.map((p) => (
                <li key={p.id} className="inline-flex items-center gap-2.5">
                  <span aria-hidden className="h-3 w-3 rounded-[3px]" style={{ background: p.color }} />
                  {p.name} <span className="font-medium text-blue">{p.target}%</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-14" data-reveal>
            <PodAccordion />
          </div>
          <p className="mt-6 max-w-2xl text-[14px] leading-relaxed text-muted">
            Targets, not actual holdings. Each row expands to show horizon, instruments and research method.
          </p>
        </div>
      </section>
    </>
  );
}
