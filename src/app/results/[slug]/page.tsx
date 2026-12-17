import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Backdrop } from "@/components/Backdrop";
import { Breadcrumbs } from "@/components/PageHero";
import { Reveal, Eyebrow } from "@/components/Reveal";
import { CaseStudyCard } from "@/components/CaseStudyCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import {
  IconCalendar,
  IconCheck,
  IconExternal,
  IconEye,
  IconLayers,
  IconPin,
  IconSparkles,
} from "@/components/Icons";
import { CASE_STUDIES, getCaseStudy, nextCaseStudy, type ProofShot } from "@/lib/case-studies";
import { PILLARS } from "@/lib/services";
import { breadcrumbSchema } from "@/lib/schema";
import { site } from "@/lib/site";

type Params = { slug: string };

/** Pre-renders every case study to static HTML at build time. */
export function generateStaticParams(): Params[] {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) return {};

  const title = `${c.client} Case Study — ${c.headline.value} ${c.headline.label}`;
  const description = `${c.summary} ${c.platforms.join(" & ")} results for a ${c.industry.toLowerCase()} in ${c.area}, with the dashboard screenshots.`;

  return {
    title,
    description,
    keywords: [
      `${c.client} case study`,
      `${c.industry} marketing case study`,
      ...c.platforms.map((p) => `${p} case study`),
      "digital marketing agency Bengaluru results",
    ],
    alternates: { canonical: `/results/${c.slug}/` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${site.url}/results/${c.slug}/`,
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function CaseStudyPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();

  const next = nextCaseStudy(c.slug);
  const services = PILLARS.filter((p) => c.services.includes(p.slug));
  // Desktop dashboards read best full-width; phone screenshots (any crop of
  // a ~720px-wide screen) sit side by side so they aren't blown up.
  const wide = c.proof.filter((p) => p.width >= 1000);
  const tall = c.proof.filter((p) => p.width < 1000);
  const url = `${site.url}/results/${c.slug}/`;

  return (
    <>
      <article>
        {/* ---------- header ---------- */}
        <header className="relative isolate overflow-hidden pb-14 pt-[calc(var(--nav-h)+3.5rem)] sm:pb-16 sm:pt-[calc(var(--nav-h)+4.5rem)]">
          <Backdrop />

          <div
            className={`mx-auto max-w-7xl px-5 sm:px-8 ${
              c.cover ? "grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-14" : ""
            }`}
          >
            <Reveal>
              {c.badge && (
                <span
                  className={`mb-6 block h-16 w-16 overflow-hidden border border-edge bg-white shadow-sm ${
                    c.badge.round ? "rounded-full" : "rounded-2xl p-1"
                  }`}
                >
                  <Image
                    src={c.badge.src}
                    alt={c.badge.alt}
                    width={150}
                    height={150}
                    className={`h-full w-full ${c.badge.round ? "object-cover" : "object-contain"}`}
                  />
                </span>
              )}
              <Breadcrumbs
                crumbs={[{ label: "Results", href: "/results/#case-studies" }, { label: c.client }]}
              />

              <Eyebrow>Case study · {c.industry}</Eyebrow>
              <h1 className="text-balance-tight max-w-4xl font-display text-[clamp(2.2rem,5.6vw,3.8rem)] font-semibold leading-[1.05] tracking-[-0.037em]">
                {c.client}:{" "}
                <span className="text-gradient">
                  {c.headline.value} {c.headline.label}
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-[1.05rem] leading-relaxed text-muted">
                {c.summary}
              </p>

              <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-edge pt-6 text-[0.84rem] text-muted">
                <li className="inline-flex items-center gap-2">
                  <IconPin className="h-4 w-4 text-brand" />
                  {c.area}
                </li>
                <li className="inline-flex items-center gap-2">
                  <IconCalendar className="h-4 w-4 text-brand" />
                  {c.period}
                </li>
                <li className="inline-flex items-center gap-2">
                  <IconLayers className="h-4 w-4 text-brand" />
                  {c.platforms.join(" · ")}
                </li>
                {c.website && (
                  <li>
                    <a
                      href={c.website.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 font-medium text-ink transition-colors hover:text-brand"
                    >
                      <IconExternal className="h-4 w-4 text-brand" />
                      {c.website.label}
                    </a>
                  </li>
                )}
              </ul>
            </Reveal>

            {c.cover && (
              <Reveal delay={120}>
                <figure>
                  <div className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-paper-3 shadow-[0_30px_60px_-30px_rgba(20,20,28,0.45)] lg:aspect-[4/5]">
                    <Image
                      src={c.cover.src}
                      alt={c.cover.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover"
                      style={{ objectPosition: c.cover.position ?? "50% 50%" }}
                    />
                  </div>
                  <figcaption className="mt-2.5 text-right text-[0.72rem] text-faint">
                    Image: {c.cover.credit}
                  </figcaption>
                </figure>
              </Reveal>
            )}
          </div>
        </header>

        {/* ---------- headline metrics ---------- */}
        <section className="border-y border-edge bg-paper-2 py-12 sm:py-14">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {c.metrics.map((m, i) => (
                <Reveal key={m.label} delay={i * 70}>
                  <div className="panel h-full rounded-2xl p-5 sm:p-6">
                    <dt className="sr-only">{m.label}</dt>
                    <dd>
                      <span className="block font-display text-[clamp(1.5rem,3.6vw,2.2rem)] font-semibold leading-none tracking-tight text-brand">
                        {m.value}
                      </span>
                      <span className="mt-2.5 block text-[0.88rem] font-medium leading-snug text-ink">
                        {m.label}
                      </span>
                      {m.note && (
                        <span className="mt-1 block text-[0.76rem] leading-snug text-faint">
                          {m.note}
                        </span>
                      )}
                    </dd>
                  </div>
                </Reveal>
              ))}
            </dl>
          </div>
        </section>

        {/* ---------- story ---------- */}
        <section className="py-20 sm:py-24">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
            <Reveal>
              <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-faint">
                The client
              </h2>
              <p className="mt-3 text-[1rem] leading-relaxed text-muted">{c.about}</p>

              <h2 className="mt-10 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-faint">
                The challenge
              </h2>
              <p className="mt-3 text-[1rem] leading-relaxed text-ink">{c.challenge}</p>
            </Reveal>

            <Reveal delay={100}>
              <div className="panel-tint rounded-3xl p-7 sm:p-8">
                <h2 className="font-display text-[1.3rem] font-semibold tracking-tight">
                  What we did
                </h2>
                <ul className="mt-5 space-y-3.5">
                  {c.approach.map((a) => (
                    <li key={a} className="flex items-start gap-3 text-[0.93rem] leading-relaxed text-muted">
                      <IconCheck className="mt-1 h-4 w-4 shrink-0 text-brand" />
                      {a}
                    </li>
                  ))}
                </ul>

                {services.length > 0 && (
                  <div className="mt-7 border-t border-edge pt-5">
                    <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-faint">
                      Services used
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {services.map((s) => (
                        <Link
                          key={s.slug}
                          href={`/services/#${s.slug}`}
                          className="rounded-full border border-edge bg-paper px-3.5 py-1.5 text-[0.78rem] font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand"
                        >
                          {s.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------- insights ---------- */}
        {c.insights.length > 0 && (
          <section className="border-t border-edge py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
              <Reveal>
                <Eyebrow>What the numbers say</Eyebrow>
              </Reveal>
              <div className="mt-2 grid gap-5 md:grid-cols-2">
                {c.insights.map((ins, i) => (
                  <Reveal key={ins.title} delay={i * 80}>
                    <div className="panel card-hover spotlight flex h-full gap-5 rounded-3xl p-7">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-brand-tint text-brand">
                        <IconSparkles className="h-5 w-5" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-[1.08rem] font-semibold tracking-tight">
                          {ins.title}
                        </h3>
                        <p className="mt-2 text-[0.91rem] leading-relaxed text-muted">{ins.body}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ---------- proof ---------- */}
        <section className="border-t border-edge bg-paper-2 py-20 sm:py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <Reveal className="max-w-2xl">
              <Eyebrow>The proof</Eyebrow>
              <h2 className="text-balance-tight font-display text-[clamp(1.7rem,3.8vw,2.4rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
                Straight from the dashboard
              </h2>
              <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">
                Cropped to this client&apos;s own campaigns, otherwise untouched. Totals on this page
                are sums of the rows shown. Tap a screenshot to open it full size.
              </p>
            </Reveal>

            <div className="mt-10 space-y-6">
              {wide.map((p, i) => (
                <Reveal key={p.src} delay={i * 60}>
                  <Shot shot={p} sizes="(max-width: 1280px) 100vw, 1216px" />
                </Reveal>
              ))}
            </div>

            {tall.length > 0 && (
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {tall.map((p, i) => (
                  <Reveal key={p.src} delay={i * 60}>
                    <Shot shot={p} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ---------- quote (only once a client has given one) ---------- */}
        {c.quote && (
          <section className="py-20">
            <figure className="mx-auto max-w-3xl px-5 text-center sm:px-8">
              <blockquote className="font-display text-[1.4rem] leading-relaxed text-ink">
                &ldquo;{c.quote.text}&rdquo;
              </blockquote>
              <figcaption className="mt-4 text-[0.86rem] text-faint">{c.quote.by}</figcaption>
            </figure>
          </section>
        )}
      </article>

      {/* ---------- next ---------- */}
      {next && next.slug !== c.slug && (
        <section className="border-t border-edge py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.2fr_1fr]">
            <Reveal>
              <Eyebrow>Next case study</Eyebrow>
              <h2 className="font-display text-[clamp(1.6rem,3.6vw,2.3rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
                Different industry, same way of working.
              </h2>
              <p className="mt-4 max-w-md text-[0.98rem] leading-relaxed text-muted">
                Or see every engagement side by side on the{" "}
                <Link href="/results/#case-studies" className="link-underline font-medium text-ink">
                  results page
                </Link>
                .
              </p>
            </Reveal>
            <Reveal delay={100}>
              <CaseStudyCard study={next} />
            </Reveal>
          </div>
        </section>
      )}

      <CtaBand
        title={`Want numbers like ${c.client}'s on your own dashboard?`}
        body="Tell us what you sell and who buys it. We'll send a written plan — channels, budget and the cost per lead to aim for — within 48 hours, free."
        message={`Hi ${site.name}! I read the ${c.client} case study and I'd like a free growth audit.`}
        secondary={{ href: "/results/#case-studies", label: "More case studies" }}
      />

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "Article",
            "@id": `${url}#article`,
            headline: `${c.client} case study: ${c.headline.value} ${c.headline.label}`,
            description: c.summary,
            url,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            about: { "@type": "Organization", name: c.client, ...(c.website ? { url: c.website.href } : {}) },
            author: { "@type": "Organization", name: site.name, url: site.url },
            publisher: { "@type": "Organization", name: site.name, url: site.url },
            image: [...(c.cover ? [c.cover.src] : []), ...c.proof.map((p) => p.src)].map((src) => `${site.url}${src}`),
            inLanguage: "en-IN",
          },
          breadcrumbSchema([
            { name: "Home", url: `${site.url}/` },
            { name: "Results", url: `${site.url}/results/` },
            { name: c.client, url },
          ]),
        ]}
      />
    </>
  );
}

function Shot({ shot, sizes }: { shot: ProofShot; sizes: string }) {
  return (
    <figure className="panel overflow-hidden rounded-2xl">
      <a
        href={shot.src}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block overflow-x-auto bg-paper"
        data-lenis-prevent=""
        aria-label={`Open full size: ${shot.caption}`}
      >
        <Image
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          sizes={sizes}
          // Very wide tables keep a readable minimum width and scroll
          // sideways on phones instead of shrinking to illegible text.
          className={`h-auto w-full ${shot.width / shot.height > 2.4 ? "min-w-[760px]" : ""}`}
        />
        <span className="pointer-events-none absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-ink/75 px-2.5 py-1 text-[0.7rem] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <IconEye className="h-3 w-3" />
          Full size
        </span>
      </a>
      <figcaption className="border-t border-edge px-5 py-3 text-[0.8rem] text-faint">
        {shot.caption}
      </figcaption>
    </figure>
  );
}
