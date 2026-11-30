import Image from "next/image";
import Link from "next/link";
import { Wordmark } from "./Brand";
import { disclosure, nav, site } from "@/content/site";
import panorama from "@/public/art/footer-panorama.webp";

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;
const linkCls = "text-white/80 no-underline transition-colors duration-[180ms] hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      {/* Decorative panorama that fades up into the cream page. */}
      <div className="relative -mb-px">
        <Image
          src={panorama}
          alt=""
          sizes="100vw"
          placeholder="blur"
          className="block h-[180px] w-full object-cover object-bottom sm:h-[240px] lg:h-auto lg:max-h-[360px]"
          style={{
            maskImage: "linear-gradient(to bottom, transparent, black 38%)",
            WebkitMaskImage: "linear-gradient(to bottom, transparent, black 38%)",
          }}
        />
      </div>

      <div className="bg-blue-dark text-white/75">
        <div className="wrap pb-10 pt-14 md:pt-16">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <Wordmark inverted height={44} />
              <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/70">{site.tagline}</p>
            </div>

            <div className="md:col-span-2">
              <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-sand">The Fund</h2>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                {nav.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className={linkCls}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-2">
              <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-sand">AEZ Family</h2>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                <li><a href={site.parent.url} {...ext} className={linkCls}>Alpha Epsilon Zeta</a></li>
                <li><a href={site.links.paradigm} {...ext} className={linkCls}>Paradigm Consulting</a></li>
                <li><a href={site.links.innovate} {...ext} className={linkCls}>Berkeley Innovate</a></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-sand">Contact</h2>
              <ul className="mt-4 space-y-2.5 text-[15px]">
                <li>
                  <a href={`mailto:${site.email}`} className={`${linkCls} break-all`}>
                    {site.email}
                  </a>
                </li>
                <li className="text-white/60">{site.location}</li>
                <li><a href={site.links.linkedin} {...ext} className={linkCls}>LinkedIn <span aria-hidden>↗</span></a></li>
                <li><a href={site.links.instagram} {...ext} className={linkCls}>Instagram <span aria-hidden>↗</span></a></li>
              </ul>
            </div>
          </div>

          <div className="mt-14 border-t border-white/15 pt-8">
            <h2 className="font-sans text-[13px] font-semibold uppercase tracking-[0.14em] text-sand">Disclosure</h2>
            <p className="mt-3 max-w-4xl text-[13px] leading-relaxed text-white/65">{disclosure}</p>
            <p className="mt-6 text-[13px] text-white/55">
              © {year} Zenith Capital · {site.parent.name}, UC Berkeley
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
