import type { Metadata } from "next";
import { PageBanner, RoleAccordion, SectionHead } from "@/components/Blocks";
import StructureDiagram from "@/components/StructureDiagram";
import heroAlt from "@/public/art/campanile-hero-v1.webp";

export const metadata: Metadata = {
  title: "Structure",
  description: "Zenith Capital's governance: the VP of Investments, Pod Leaders, the Alumni Advisory Council, and the Investment Committee.",
};

export default function StructurePage() {
  return (
    <>
      <PageBanner
        eyebrow="Structure"
        title="Who Makes the Decisions"
        image={heroAlt}
        position="72% 42%"
        lede={
          <p>
            The VP of Investments is elected by AEZ each year and appoints the Pod Leaders. The VP and the Alumni Advisory
            Council form the Investment Committee, which votes on every pitch.
          </p>
        }
      />

      <section className="section">
        <div className="wrap">
          <div className="rounded-[var(--radius)] border border-rule bg-white/50 p-4 md:p-10" data-reveal>
            <StructureDiagram />
          </div>
        </div>
      </section>

      <section className="section border-t border-rule">
        <div className="wrap">
          <SectionHead eyebrow="Roles" title="Roles and Duties">
            <p>Expand each role for its duties, eligibility, and term.</p>
          </SectionHead>
          <div className="mt-12 md:mt-14" data-reveal>
            <RoleAccordion />
          </div>
        </div>
      </section>
    </>
  );
}
