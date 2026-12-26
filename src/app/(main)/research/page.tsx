import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CetaCitation } from "@/components/ceta-citation";
import { Em, PageHeader, Section } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { ceta, mriStudy, researchAreas, researchInterests } from "@/data/research";
import { links } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: "Ayan Ospan | Publications, MRI Hardware and Autonomous Systems" },
  description:
    "Read Ayan Ospan’s first-author ITEA Journal article on cyber test coverage and explore his Penn State research on MRI coils and robot control.",
};

function JournalPublication() {
  return (
    <section className="grid gap-8 border-t border-line pt-12 lg:grid-cols-[280px_1fr] lg:gap-16">
      <div>
        <span className="microlabel">01</span>
        <h2 className="mt-3 text-xl font-semibold md:text-2xl">Journal publication</h2>
      </div>
      <div className="min-w-0 max-w-2xl">
        <h3 className="mb-4 text-xl leading-snug font-semibold text-balance md:text-2xl">
          <a href={ceta.url} className="transition-colors hover:text-accent">
            {ceta.title}
          </a>
        </h3>
        <CetaCitation />
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
          <a href={ceta.url} className="link-underline inline-flex items-center gap-1">
            Read on ITEA <ArrowUpRight size={14} aria-hidden />
          </a>
          <a href={ceta.pdf} className="link-underline inline-flex items-center gap-1">
            Publisher PDF <ArrowUpRight size={14} aria-hidden />
          </a>
        </div>
        <div className="mt-7 space-y-4 leading-relaxed text-muted">
          {ceta.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <h3 className="mt-8 border-t border-line pt-6 font-semibold">
          Earlier workshop presentation
        </h3>
        <p className="mt-3 leading-relaxed text-muted">
          I presented the original, solo-authored version of CETA live at the
          ITEA Cybersecurity T&amp;E Workshop in Keyport, Washington, on September
          16, 2026. I received ITEA’s{" "}
          <strong className="font-medium text-fg">$2,500 Min Kim Scholarship</strong>{" "}
          that year.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
          <a className="link-underline" href={ceta.workshop.slides}>Slides (PDF)</a>
          <a className="link-underline" href={ceta.workshop.paper}>Workshop paper</a>
        </div>
      </div>
    </section>
  );
}

function CoilMeasurements() {
  return (
    <table className="mt-8 w-full table-fixed text-right text-sm tabular-nums">
      <caption className="pb-4 text-left font-medium">
        Superficial E99 per unit deep excitation (V/m per µT)
      </caption>
      <thead className="border-y border-line text-xs text-muted">
        <tr>
          <th scope="col" className="w-2/5 py-3 text-left font-medium">Disk movement toward coil</th>
          <th scope="col" className="pl-2 font-medium">Single loop</th>
          <th scope="col" className="pl-2 font-medium">Two-turn spiral</th>
        </tr>
      </thead>
      <tbody>
        {mriStudy.measurements.map(({ movement, loop, spiral }) => (
          <tr key={movement} className="border-b border-line">
            <th scope="row" className="py-3 text-left font-medium">{movement} mm</th>
            <td>{loop.toFixed(2)}</td>
            <td>{spiral.toFixed(2)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function ResearchPage() {
  return (
    <>
      <PageHeader
        kicker="Research"
        title={
          <>
            Systems you can <Em>trust</Em>, not just demo.
          </>
        }
        lede="How much can a test result really tell us? In cybersecurity, I study which critical scenarios a test suite leaves uncovered. In MRI hardware, I use simulations to separate real design effects from changes caused by the way we measure them."
      />

      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="space-y-20 pb-8">
          <JournalPublication />
          {researchAreas.map((area, i) => (
            <Reveal key={area.title}>
              <section id={area.id} className="grid scroll-mt-16 gap-8 border-t border-line pt-12 lg:grid-cols-[280px_1fr] lg:gap-16">
                <div>
                  <span className="microlabel">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <h2 className="mt-3 text-xl font-semibold tracking-tight md:text-2xl">
                    {area.title}
                  </h2>
                  {area.organization && (
                    <p className="mt-3 text-sm text-muted">{area.organization}</p>
                  )}
                  {area.role && (
                    <p className="mt-1 text-sm text-muted">{area.role}</p>
                  )}
                  {area.advisor && (
                    <p className="mt-1 text-sm text-muted">{area.advisor}</p>
                  )}
                  {area.period && (
                    <p className="mt-1 font-mono text-[12px] text-faint">
                      {area.period}
                    </p>
                  )}
                </div>
                <div className="min-w-0 max-w-2xl">
                  <div className="space-y-4">
                    {area.body.map((p) => (
                      <p key={p.slice(0, 32)} className="leading-relaxed text-muted">
                        {p}
                      </p>
                    ))}
                  </div>
                  {area.id === mriStudy.id && <CoilMeasurements />}
                  {area.bullets && (
                    <ul className="mt-6 space-y-2.5">
                      {area.bullets.map((b) => (
                        <li
                          key={b.slice(0, 32)}
                          className="flex gap-3 text-sm leading-relaxed text-muted"
                        >
                          <span className="mt-[9px] h-px w-4 shrink-0 bg-accent" aria-hidden />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {area.tech && (
                    <div className="mt-6 flex flex-wrap gap-1.5">
                      {area.tech.map((t) => (
                        <span
                          key={t}
                          className="rounded-md border border-line px-2 py-0.5 font-mono text-[10.5px] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </section>
            </Reveal>
          ))}
        </div>
      </div>

      <Section
        index={String(researchAreas.length + 2).padStart(2, "0")}
        title="Interests & directions"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_280px]">
          <ul className="max-w-2xl space-y-4">
            {researchInterests.map((interest) => (
              <Reveal key={interest.slice(0, 24)}>
                <li className="flex gap-4 border-b border-line pb-4 leading-relaxed text-muted">
                  <span className="mt-[11px] h-px w-5 shrink-0 bg-accent" aria-hidden />
                  {interest}
                </li>
              </Reveal>
            ))}
          </ul>
          <Reveal>
            <div className="h-fit rounded-lg border border-line p-6">
              <p className="microlabel">Scholarly identity</p>
              <a
                href={links.orcid}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-3 inline-block font-mono text-[13px] text-fg"
              >
                ORCID 0009-0005-2036-9088
              </a>
              <p className="mt-6 text-sm leading-relaxed text-muted">
                Related engineering work:
              </p>
              <Link
                href="/projects/dkvs"
                className="group mt-2 flex items-center gap-1.5 text-sm font-medium text-fg"
              >
                DKVS — distributed consensus in practice
                <ArrowRight
                  size={13}
                  aria-hidden
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </Section>
    </>
  );
}
