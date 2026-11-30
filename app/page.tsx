import Image from "next/image";
import Link from "next/link";
import { AllocationBar, AllocationSummary, AlumniWall, PreviewCard, SectionHead } from "@/components/Blocks";
import { site } from "@/content/site";
import hero from "@/public/photos/sather-gate.jpg";
import library from "@/public/photos/doe-library.jpg";
import panel from "@/public/photos/panel.jpg";
import group from "@/public/photos/group-event.jpg";

const facts: [string, string][] = [
  ["4", "Strategy pods, each with its own leader"],
  ["5", "Risk limits that apply to every position"],
  ["50%", "Target allocation to long/short equity"],
  [String(site.parent.founded), `Year ${site.parent.name} was founded at Berkeley`],
];

export default function Home() {
  return (
    <>
      {/* Hero: full-width photo, then the statement and one primary CTA on cream below it. */}
      <section>
        <div className="relative h-[min(68svh,720px)] min-h-[320px] w-full overflow-hidden bg-cream-2">
          <Image
            src={hero}
            alt="Brothers of Alpha Epsilon Zeta in graduation stoles at Sather Gate, UC Berkeley"
            fill
            priority
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[50%_45%]"
          />
        </div>
        <div className="wrap pb-6 pt-12 text-center md:pt-16">
          <h1 className="display mx-auto max-w-4xl">A higher perspective.</h1>
          <p className="mx-auto mt-5 max-w-xl text-[18px] leading-relaxed text-text md:text-[21px]">
            The student-led investment fund of {site.parent.name} at UC Berkeley.
          </p>
          <div className="mt-9">
            <Link href="/approach/" className="btn btn-primary min-w-[240px]">
              Explore Zenith
            </Link>
          </div>
        </div>
      </section>

      {/* Fund overview */}
      <section aria-labelledby="overview-title" className="wrap pt-6">
        <h2 id="overview-title" className="sr-only">Fund at a Glance</h2>
        <p className="mx-auto max-w-3xl text-center text-[18px] leading-relaxed text-muted">
          Brothers research and pitch investments across four strategy pods. An investment committee of officers and alumni
          votes on every position.
        </p>
        <dl className="mt-12 grid grid-cols-2 gap-[var(--gap)] border-y border-rule py-10 md:grid-cols-4">
          {facts.map(([v, l]) => (
            <div key={l} className="flex flex-col">
              <dt className="order-2 mt-3 max-w-[15rem] text-[14.5px] leading-snug text-muted">{l}</dt>
              <dd className="figure order-1 text-[52px] leading-none md:text-[64px]">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Portfolio preview */}
      <section className="section">
        <div className="wrap grid gap-12 md:grid-cols-12 md:gap-[var(--gap)]">
          <div className="md:col-span-5">
            <p className="eyebrow">Portfolio</p>
            <h2 className="h2 mt-4">Four Pods, One Mandate</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-muted">
              Each pod has a target share of the portfolio. A pod&rsquo;s share can move up to 10 points from its target,
              depending on how it performs.
            </p>
            <Link href="/portfolio/" className="link-arrow mt-8">
              See the Strategies <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="md:col-span-7 md:pt-2">
            <AllocationBar height={22} />
            <div className="mt-8">
              <AllocationSummary />
            </div>
            <p className="mt-4 text-[13.5px] text-muted">Targets, not actual holdings.</p>
          </div>
        </div>
      </section>

      {/* Alumni */}
      <section className="section border-t border-rule">
        <div className="wrap">
          <SectionHead eyebrow="Alumni" title="Where AEZ Alumni Work">
            <p>
              {site.parent.name} was founded at Berkeley in {site.parent.founded}. Alumni at these firms advise the fund and
              review pitches.
            </p>
          </SectionHead>
          <div className="mt-12 md:mt-14">
            <AlumniWall />
          </div>
        </div>
      </section>

      {/* Previews of the detail pages */}
      <section className="section border-t border-rule">
        <div className="wrap">
          <SectionHead eyebrow="Inside the Fund" title="How Zenith Works" />
          <div className="mt-12 grid gap-12 md:mt-14 md:grid-cols-3 md:gap-[var(--gap)]">
            <PreviewCard
              href="/approach/"
              eyebrow="Approach"
              title="Research and Risk Limits"
              body="Fundamental research, written pitches, and five hard limits on every position."
              image={library}
              position="50% 45%"
            />
            <PreviewCard
              href="/process/"
              eyebrow="Process"
              title="From Research to Committee Vote"
              body="Every position goes through the same five steps, from pod training to the semester investor letter."
              image={panel}
            />
            <PreviewCard
              href="/structure/"
              eyebrow="Structure"
              title="Who Makes the Decisions"
              body="An elected VP, appointed Pod Leaders, and an Investment Committee with alumni that votes on every pitch."
              image={group}
              position="50% 40%"
            />
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="wrap pb-[var(--section)]">
        <div className="flex flex-col items-start gap-8 rounded-[var(--radius)] bg-blue px-8 py-12 text-white md:flex-row md:items-end md:justify-between md:px-14 md:py-16">
          <div className="max-w-2xl">
            <h2 className="h2 !text-white">Get in Touch</h2>
            <p className="mt-4 text-[17px] leading-relaxed text-white/85">
              Alumni, recruiters, and AEZ brothers can reach the VP of Investments or a Pod Leader at{" "}
              <a href={`mailto:${site.email}`} className="text-white underline decoration-white/50 underline-offset-4 hover:decoration-white">
                {site.email}
              </a>
              .
            </p>
          </div>
          <Link href="/contact/" className="btn btn-light shrink-0">
            Contact Zenith
          </Link>
        </div>
      </section>
    </>
  );
}
