import type { Metadata } from "next";
import Image from "next/image";
import { ContactRoutes, PageBanner, SectionHead } from "@/components/Blocks";
import { site } from "@/content/site";
import hero from "@/public/art/campanile-hero-v2.webp";
import group from "@/public/photos/aez-group.webp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Zenith Capital: alumni, recruiters, and AEZ brothers.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        eyebrow="Contact"
        title="Get in Touch"
        image={hero}
        position="78% 40%"
        lede={
          <p>
            Email{" "}
            <a href={`mailto:${site.email}`} className="text-blue underline decoration-blue/40 underline-offset-4 hover:decoration-blue">
              {site.email}
            </a>
            . The VP of Investments or a Pod Leader will reply.
          </p>
        }
      />

      <section className="section">
        <div className="wrap">
          <ContactRoutes />
        </div>
      </section>

      <section className="section border-t border-rule">
        <div className="wrap">
          <SectionHead eyebrow="Community" title="Meet the Community" />
          <figure className="mx-auto mt-12 max-w-[1280px] md:mt-14" data-reveal>
            <Image
              src={group}
              alt="Brothers of Alpha Epsilon Zeta, UC Berkeley"
              placeholder="blur"
              sizes="(min-width: 1408px) 1280px, 100vw"
              className="h-auto w-full rounded-[var(--radius)] object-contain"
            />
          </figure>
        </div>
      </section>
    </>
  );
}
