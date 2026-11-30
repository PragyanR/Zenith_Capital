import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { alumniFirms, mandate, pods, process, roles } from "@/content/fund";
import { site } from "@/content/site";

/* ---------- Page header with landscape banner ---------- */

export function PageBanner({
  eyebrow,
  title,
  lede,
  image,
  aspect = "3 / 1",
  position = "50% 50%",
}: {
  eyebrow: string;
  title: string;
  lede?: React.ReactNode;
  image: StaticImageData;
  aspect?: string;
  position?: string;
}) {
  return (
    <section className="wrap pt-10 md:pt-14">
      <div className="art rise relative w-full" style={{ aspectRatio: aspect, minHeight: 200 }}>
        <Image
          src={image}
          alt=""
          fill
          priority
          placeholder="blur"
          sizes="(min-width: 1440px) 1312px, 100vw"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
      <div className="grid gap-6 pt-10 md:grid-cols-12 md:gap-8 md:pt-14">
        <div className="md:col-span-7">
          <p className="eyebrow rise" style={{ ["--d" as string]: "60ms" }}>{eyebrow}</p>
          <h1 className="page-title rise mt-4" style={{ ["--d" as string]: "100ms" }}>{title}</h1>
        </div>
        {lede && (
          <div className="lede rise md:col-span-5 md:self-end" style={{ ["--d" as string]: "160ms" }}>
            {lede}
          </div>
        )}
      </div>
    </section>
  );
}

export function SectionHead({ eyebrow, title, children }: { eyebrow: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="grid gap-5 md:grid-cols-12 md:gap-8" data-reveal>
      <div className="md:col-span-7">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2 mt-4">{title}</h2>
      </div>
      {children && <div className="text-[17px] leading-relaxed text-muted md:col-span-5 md:self-end">{children}</div>}
    </div>
  );
}

/* ---------- Accordion row (native details/summary: keyboard and screen reader accessible) ---------- */

export function Accordion({
  summary,
  children,
  id,
  open = false,
}: {
  summary: React.ReactNode;
  children: React.ReactNode;
  id?: string;
  open?: boolean;
}) {
  return (
    <details id={id} open={open} className="group border-b border-rule">
      <summary className="flex items-center gap-6 py-6 md:py-7">
        <div className="min-w-0 flex-1">{summary}</div>
        <span aria-hidden className="toggle" />
      </summary>
      <div className="pb-8">{children}</div>
    </details>
  );
}

/* ---------- Allocation ---------- */

export function AllocationBar({ height = 18 }: { height?: number }) {
  return (
    <div
      className="flex w-full gap-[4px] overflow-hidden rounded-[6px]"
      role="img"
      aria-label={`Target allocation: ${pods.map((p) => `${p.name} ${p.target}%`).join(", ")}`}
    >
      {pods.map((p, i) => (
        <div
          key={p.id}
          className="bar-grow"
          style={{ width: `${p.target}%`, height, background: p.color, ["--d" as string]: `${200 + i * 120}ms` }}
        />
      ))}
    </div>
  );
}

function Swatch({ color }: { color: string }) {
  return <span aria-hidden className="inline-block h-3 w-3 shrink-0 rounded-[3px]" style={{ background: color }} />;
}

/** Compact list of pods with target weights, used as the homepage preview. */
export function AllocationSummary() {
  return (
    <ul className="border-t border-rule">
      {pods.map((p) => (
        <li key={p.id} className="flex items-baseline justify-between gap-6 border-b border-rule py-4">
          <span className="inline-flex items-center gap-3 font-serif text-[26px] text-blue md:text-[30px]">
            <Swatch color={p.color} />
            {p.name}
          </span>
          <span className="figure text-[26px] md:text-[30px]">{p.target}%</span>
        </li>
      ))}
    </ul>
  );
}

/** Each strategy pod as an expandable row: horizon, instruments and research method. */
export function PodAccordion() {
  return (
    <div className="border-t border-rule">
      {pods.map((p) => (
        <Accordion
          key={p.id}
          id={p.id}
          summary={
            <div className="flex items-baseline justify-between gap-6">
              <span className="inline-flex items-center gap-3">
                <Swatch color={p.color} />
                <span className="font-serif text-[28px] leading-tight text-blue md:text-[36px]">{p.name}</span>
              </span>
              <span className="figure text-[28px] md:text-[36px]">{p.target}%</span>
            </div>
          }
        >
          <div className="grid gap-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-[17px] leading-relaxed text-text">{p.summary}</p>
              <p className="mt-4 text-[16px] leading-relaxed text-muted">{p.detail}</p>
            </div>
            <dl className="grid gap-5 text-[15px] md:col-span-5">
              <div>
                <dt className="eyebrow !text-[12px]">Horizon</dt>
                <dd className="mt-1 text-text">{p.horizon}</dd>
              </div>
              <div>
                <dt className="eyebrow !text-[12px]">Instruments and Method</dt>
                <dd className="mt-1">
                  <ul className="space-y-1.5 text-text">
                    {p.instruments.map((x) => (
                      <li key={x} className="flex gap-3">
                        <span aria-hidden className="mt-[12px] h-px w-3 shrink-0 bg-blue" />
                        {x}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
              <div>
                <dt className="eyebrow !text-[12px]">Target Weight</dt>
                <dd className="mt-1 text-text">{p.target}% of the portfolio, ±10 points with performance</dd>
              </div>
            </dl>
          </div>
        </Accordion>
      ))}
    </div>
  );
}

/* ---------- Risk controls ---------- */

/** The five mandatory controls as large figures; each expands to its precise definition. */
export function RiskFigures() {
  return (
    <div className="grid gap-x-[var(--gap)] sm:grid-cols-2 lg:grid-cols-3">
      {mandate.map((m) => (
        <details key={m.title} className="group border-t border-rule">
          <summary className="flex items-start justify-between gap-4 pb-6 pt-7">
            <span>
              <span className="figure block text-[48px] leading-none md:text-[60px]">{m.figure}</span>
              <span className="mt-3 block text-[15px] font-medium text-text">
                {m.title}
              </span>
            </span>
            <span aria-hidden className="toggle mt-2" />
          </summary>
          <p className="-mt-2 pb-7 text-[15.5px] leading-relaxed text-muted">{m.body}</p>
        </details>
      ))}
    </div>
  );
}

/* ---------- Process timeline ---------- */

export function ProcessTimeline() {
  return (
    <ol className="grid md:grid-cols-5 md:gap-[var(--gap)]">
      {process.map((s, i) => (
        <li
          key={s.step}
          data-reveal
          style={{ ["--d" as string]: `${i * 80}ms` }}
          className="relative border-l border-blue/30 pb-10 pl-8 md:border-l-0 md:border-t md:pb-0 md:pl-0 md:pt-10"
        >
          <span
            aria-hidden
            className="absolute -left-[7px] top-1 h-[13px] w-[13px] rounded-full border-2 border-blue bg-cream md:-top-[7px] md:left-0"
          />
          <p className="figure text-[40px] leading-none md:text-[48px]">{s.step}</p>
          <h3 className="mt-4 text-[26px] leading-tight">{s.title}</h3>
          <p className="mt-3 text-[15.5px] leading-relaxed text-muted">{s.body}</p>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Roles ---------- */

export function RoleAccordion() {
  return (
    <div className="border-t border-rule">
      {roles.map((r) => (
        <Accordion
          key={r.title}
          summary={
            <div className="flex flex-col gap-1 md:flex-row md:items-baseline md:justify-between md:gap-8">
              <span className="font-serif text-[28px] leading-tight text-blue md:text-[34px]">{r.title}</span>
              <span className="text-[14px] text-muted md:text-right">{r.term}</span>
            </div>
          }
        >
          <div className="grid gap-8 md:grid-cols-12">
            <p className="text-[17px] leading-relaxed text-text md:col-span-7">{r.body}</p>
            <div className="md:col-span-5">
              <p className="eyebrow !text-[12px]">{r.title === "Investment Committee" ? "Members and Authority" : "Duties"}</p>
              <ul className="mt-3 space-y-2 text-[15.5px] text-text">
                {r.duties.map((d) => (
                  <li key={d} className="flex gap-3">
                    <span aria-hidden className="mt-[12px] h-px w-3 shrink-0 bg-blue" />
                    {d}
                  </li>
                ))}
              </ul>
              <p className="eyebrow mt-6 !text-[12px]">Eligibility and Term</p>
              <p className="mt-2 text-[15.5px] text-text">{r.term}</p>
            </div>
          </div>
        </Accordion>
      ))}
    </div>
  );
}

/* ---------- Alumni ---------- */

/**
 * Employer grid: six columns on desktop, two on mobile, marks no larger than 144 x 40.
 * Official original-color logo files have not been supplied yet, so each cell shows the firm name.
 * To add a logo, place the official file in public/logos/ and render it inside the cell at max-h-10 max-w-36.
 */
export function AlumniWall() {
  return (
    <div>
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-[var(--radius)] border border-rule bg-rule sm:grid-cols-3 lg:grid-cols-6">
        {alumniFirms.map((f) => (
          <li key={f} className="flex min-h-[88px] items-center justify-center bg-cream px-4 text-center md:min-h-[104px]">
            <span className="max-w-36 font-serif text-[20px] leading-tight text-blue md:text-[22px]">{f}</span>
          </li>
        ))}
        {/* Fill the last row so the grid reads as complete at three and six columns. */}
        {Array.from({ length: (6 - (alumniFirms.length % 6)) % 6 }, (_, i) => (
          <li key={`fill-${i}`} aria-hidden className="hidden bg-cream sm:block" />
        ))}
      </ul>
      <p className="mt-5 max-w-3xl text-[13.5px] leading-relaxed text-muted">
        Firms are listed to show where {site.parent.name} alumni work. Their names and marks belong to their owners, and
        listing them does not imply that any firm endorses or is affiliated with Zenith Capital.
      </p>
    </div>
  );
}

/* ---------- Contact ---------- */

export const contacts = [
  {
    title: "Alumni",
    body: "If you work in investing and want to review pitches or join the Alumni Advisory Council, email us.",
    subject: "Alumni Advisory Council",
    cta: "Email About the Council",
  },
  {
    title: "Recruiters",
    body: "We can confirm a member’s role on the fund and explain what pod members work on.",
    subject: "Recruiting inquiry",
    cta: "Email the Fund",
  },
  {
    title: "AEZ Brothers",
    body: "To join a pod next semester, ask about training and the endorsement process.",
    subject: "Joining a pod",
    cta: "Email About Joining",
  },
];

export const mail = (subject: string) =>
  `mailto:${site.email}?subject=${encodeURIComponent(`Zenith Capital: ${subject}`)}`;

export function ContactRoutes() {
  return (
    <div className="grid gap-[var(--gap)] md:grid-cols-3">
      {contacts.map((c, i) => (
        <div
          key={c.title}
          data-reveal
          style={{ ["--d" as string]: `${i * 80}ms` }}
          className="flex flex-col rounded-[var(--radius)] border border-rule bg-white/60 p-7 md:p-8"
        >
          <h3 className="text-[32px] leading-tight">{c.title}</h3>
          <p className="mt-3 flex-1 text-[16px] leading-relaxed text-muted">{c.body}</p>
          <a href={mail(c.subject)} className="btn btn-primary mt-8 self-start">
            {c.cta}
          </a>
        </div>
      ))}
    </div>
  );
}

/* ---------- Preview card linking to a detail page ---------- */

export function PreviewCard({
  href,
  eyebrow,
  title,
  body,
  image,
  position = "50% 50%",
  delay = 0,
}: {
  href: string;
  eyebrow: string;
  title: string;
  body: string;
  image: StaticImageData;
  position?: string;
  delay?: number;
}) {
  return (
    <Link
      href={href}
      data-reveal
      style={{ ["--d" as string]: `${delay}ms` }}
      className="group flex flex-col no-underline"
    >
      <div className="art relative aspect-[16/9]">
        <Image
          src={image}
          alt=""
          fill
          placeholder="blur"
          sizes="(min-width: 768px) 33vw, 100vw"
          className="object-cover transition-transform duration-[180ms] group-hover:scale-[1.02]"
          style={{ objectPosition: position }}
        />
      </div>
      <p className="eyebrow mt-6">{eyebrow}</p>
      <h3 className="mt-3 text-[32px] leading-tight">{title}</h3>
      <p className="mt-3 flex-1 text-[16px] leading-relaxed text-muted">{body}</p>
      <span className="link-arrow mt-5 self-start">
        Read More <span aria-hidden>→</span>
      </span>
    </Link>
  );
}
