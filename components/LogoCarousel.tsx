"use client";

import Image, { type StaticImageData } from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { alumniFirms } from "@/content/fund";
import tpg from "@/public/logos/tpg.png";
import point72 from "@/public/logos/point72.png";
import moelis from "@/public/logos/moelis.png";
import jefferies from "@/public/logos/jefferies.svg";
import houlihan from "@/public/logos/houlihan-lokey.svg";
import guggenheim from "@/public/logos/guggenheim.svg";
import squarepoint from "@/public/logos/squarepoint.svg";
import needham from "@/public/logos/needham.svg";
import wellsFargo from "@/public/logos/wells-fargo.svg";
import google from "@/public/logos/google.png";
import apple from "@/public/logos/apple.png";
import stripe from "@/public/logos/stripe.png";
import coinbase from "@/public/logos/coinbase.png";
import meta from "@/public/logos/meta.png";
import xai from "@/public/logos/xai.svg";

// Official marks. Firms without a published logo file fall back to their name.
const logos: Partial<Record<(typeof alumniFirms)[number], StaticImageData>> = {
  TPG: tpg,
  Point72: point72,
  "Moelis & Company": moelis,
  Jefferies: jefferies,
  "Houlihan Lokey": houlihan,
  "Guggenheim Securities": guggenheim,
  Squarepoint: squarepoint,
  "Needham & Company": needham,
  "Wells Fargo": wellsFargo,
  Google: google,
  Apple: apple,
  Stripe: stripe,
  Coinbase: coinbase,
  Meta: meta,
  xAI: xai,
};

const SPEED = 40; // px per second while auto-sliding
const RESUME_AFTER = 2500; // ms of inactivity before auto-sliding resumes

function Tile({ firm, hidden }: { firm: string; hidden?: boolean }) {
  const logo = logos[firm as keyof typeof logos];
  return (
    <li
      aria-hidden={hidden || undefined}
      className="flex h-[104px] w-[180px] shrink-0 items-center justify-center rounded-[var(--radius)] border border-rule bg-white/70 px-5 transition-[scale,border-color,background-color] duration-[180ms] ease-out hover:scale-[1.07] hover:border-blue/40 hover:bg-white md:h-[120px] md:w-[210px]"
    >
      <span className="flex items-center justify-center">
        {logo ? (
          <Image
            src={logo}
            alt={hidden ? "" : firm}
            loading="eager" // tiles slide into view faster than lazy loading reacts
            draggable={false}
            className="h-auto max-h-10 w-auto max-w-36 select-none object-contain"
          />
        ) : (
          <span className="select-none text-center font-serif text-[22px] leading-tight text-blue">{firm}</span>
        )}
      </span>
    </li>
  );
}

/**
 * Endless logo strip. It slides on its own, pauses while someone hovers or interacts,
 * and can be swiped (touch), dragged (mouse), scrolled (trackpad), or stepped with the arrow buttons,
 * in either direction. Three copies of the list keep it seamless; the view is kept in the middle copy.
 */
export default function LogoCarousel() {
  const track = useRef<HTMLDivElement>(null);
  const setWidth = useRef(0);
  const pausedUntil = useRef(0);
  const hovering = useRef(false);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const list = el.firstElementChild as HTMLElement;
    setWidth.current = list.scrollWidth / 3;
  }, []);

  // Jump by one whole copy when the view nears either end, so it never runs out in either direction.
  // The jump lands on identical content, so it is invisible. `lo`/`hi` are fractions of one copy's width.
  const recenter = useCallback((lo = 0.1, hi = 1.9) => {
    const el = track.current;
    const w = setWidth.current;
    if (!el || !w) return;
    if (el.scrollLeft < w * lo) el.scrollLeft += w;
    else if (el.scrollLeft > w * hi) el.scrollLeft -= w;
  }, []);

  const pause = useCallback(() => {
    pausedUntil.current = performance.now() + RESUME_AFTER;
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.scrollLeft = setWidth.current;
    const onResize = () => {
      const ratio = el.scrollLeft / (setWidth.current || 1);
      measure();
      el.scrollLeft = ratio * setWidth.current;
    };
    window.addEventListener("resize", onResize);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    let last = performance.now();
    let carry = 0;
    const tick = (now: number) => {
      const dt = Math.min(now - last, 64);
      last = now;
      if (!reduce.matches && !hovering.current && !drag.current && now > pausedUntil.current) {
        carry += (SPEED * dt) / 1000;
        const step = Math.floor(carry);
        if (step) {
          el.scrollLeft += step;
          carry -= step;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [measure]);

  const step = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    pause();
    recenter(0.5, 1.5); // start mid-strip so a smooth step never needs a jump part-way
    el.scrollBy({ left: dir * Math.min(el.clientWidth * 0.8, 660), behavior: "smooth" });
  };

  // Mouse drag. Touch and trackpads use native scrolling, which already works both ways.
  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    drag.current = { x: e.clientX, left: track.current!.scrollLeft, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 3) d.moved = true;
    track.current!.scrollLeft = d.left - dx;
    recenter();
    if (track.current!.scrollLeft !== d.left - dx) {
      // Recentering jumped a whole copy; rebase the drag so it stays continuous.
      d.left = track.current!.scrollLeft + dx;
    }
  };
  const endDrag = () => {
    if (drag.current) pause();
    drag.current = null;
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Firms where AEZ alumni work"
      className="relative"
      onMouseEnter={() => (hovering.current = true)}
      onMouseLeave={() => (hovering.current = false)}
      onFocus={pause}
    >
      <div
        ref={track}
        tabIndex={0}
        aria-label="Alumni employers, scrollable"
        className="-mx-[var(--gutter)] cursor-grab overflow-x-auto overscroll-x-contain px-[var(--gutter)] py-4 [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black var(--gutter), black calc(100% - var(--gutter)), transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black var(--gutter), black calc(100% - var(--gutter)), transparent)",
        }}
        onScroll={() => recenter()}
        onWheel={pause}
        onTouchStart={pause}
        onTouchEnd={pause}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") { e.preventDefault(); step(1); }
          if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); }
        }}
      >
        <ul className="flex w-max gap-4 md:gap-5">
          {[0, 1, 2].map((copy) =>
            alumniFirms.map((f) => <Tile key={`${copy}-${f}`} firm={f} hidden={copy !== 1} />)
          )}
        </ul>
      </div>

      <div className="mt-4 flex justify-end gap-3">
        {([-1, 1] as const).map((dir) => (
          <button
            key={dir}
            type="button"
            onClick={() => step(dir)}
            aria-label={dir < 0 ? "Previous logos" : "Next logos"}
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-blue/40 text-blue transition-colors duration-[180ms] hover:bg-blue hover:text-white"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d={dir < 0 ? "M11 3 5 9l6 6" : "M7 3l6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}
