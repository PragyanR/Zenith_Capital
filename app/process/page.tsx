import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner, ProcessTimeline } from "@/components/Blocks";
import terrace from "@/public/art/campanile-terrace-overlook.webp";

export const metadata: Metadata = {
  title: "Process",
  description: "The five steps every Zenith Capital position goes through, from pod training to the semester investor letter.",
};

export default function ProcessPage() {
  return (
    <>
      <PageBanner
        eyebrow="Process"
        title="From Research to Committee Vote"
        image={terrace}
        aspect="2 / 1"
        position="50% 45%"
        lede={<p>Every position goes through the same 5 steps.</p>}
      />

      <section className="section">
        <div className="wrap">
          <ProcessTimeline />
          <div className="mt-16 flex flex-wrap gap-3">
            <Link href="/structure/" className="btn btn-primary">Who Votes on Pitches</Link>
            <Link href="/approach/#risk" className="btn btn-secondary">See the Risk Limits</Link>
          </div>
        </div>
      </section>
    </>
  );
}
