"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wordmark } from "./Brand";
import { nav, site } from "@/content/site";

const sections = nav.filter((n) => n.label !== "Contact");
const contact = nav.find((n) => n.label === "Contact")!;

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isActive = (href: string) => pathname?.replace(/\/$/, "").endsWith(href.replace(/\/$/, ""));

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b bg-cream/95 backdrop-blur-sm transition-colors ${
          scrolled ? "border-rule" : "border-transparent"
        }`}
      >
        <div className="wrap flex h-[var(--header-h)] items-center justify-between gap-6">
          <Wordmark height={38} />

          <nav aria-label="Primary" className="hidden items-center gap-8 lg:flex">
            {sections.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[15px] font-medium no-underline transition-colors duration-[180ms] after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:bg-blue after:transition-transform after:duration-[180ms] hover:text-blue hover:after:scale-x-100 ${
                    active ? "text-blue after:scale-x-100" : "text-text after:scale-x-0"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <a
              href={site.parent.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-medium text-muted no-underline transition-colors duration-[180ms] hover:text-blue"
            >
              AEZ <span aria-hidden>↗</span>
            </a>
            <Link href={contact.href} aria-current={isActive(contact.href) ? "page" : undefined} className="btn btn-primary !min-h-[44px] !px-6">
              {contact.label}
            </Link>
          </nav>

          <button
            type="button"
            className="-mr-2 inline-flex h-11 w-11 items-center justify-center text-blue lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
              {open ? (
                <path d="M4 4l14 14M18 4L4 18" stroke="currentColor" strokeWidth="1.6" />
              ) : (
                <path d="M2 6h18M2 11h18M2 16h18" stroke="currentColor" strokeWidth="1.6" />
              )}
            </svg>
          </button>
        </div>
      </header>

      {open && (
        <div id="mobile-nav" className="fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto overscroll-contain bg-cream lg:hidden">
          <nav aria-label="Mobile" className="wrap flex flex-col pt-4">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                onClick={() => setOpen(false)}
                className="border-b border-rule py-5 font-serif text-[36px] leading-none text-blue no-underline"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={site.parent.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-5 text-[15px] font-medium text-muted no-underline"
            >
              Alpha Epsilon Zeta <span aria-hidden>↗</span>
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
