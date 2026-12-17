import Image from "next/image";
import Link from "next/link";

import { IconArrowRight, IconPin } from "./Icons";
import type { CaseStudy } from "@/lib/case-studies";

/**
 * Grid card for one case study. The whole card is the link (via the
 * stretched ::before on the title), so the tap target is the full panel.
 */
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="panel card-hover spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl">
      {/* Headline band: the client's own photo when we have one, their
          accent gradient otherwise. The number is the hook either way. */}
      <div
        className="relative flex h-44 flex-col justify-end overflow-hidden px-6 pb-5 text-white sm:px-7"
        style={{
          background: `linear-gradient(118deg, ${study.accent[0]} 0%, ${study.accent[0]} 30%, ${study.accent[1]} 100%)`,
        }}
      >
        {study.cover ? (
          <>
            <Image
              src={study.cover.src}
              alt=""
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              style={{ objectPosition: study.cover.position ?? "50% 50%" }}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{
                background: `linear-gradient(to top, ${study.accent[0]}f2 0%, ${study.accent[0]}99 38%, transparent 75%)`,
              }}
            />
          </>
        ) : (
          <>
            <div aria-hidden="true" className="bg-hatch absolute inset-0 opacity-60" />
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-14 h-36 w-36 rounded-full bg-white/20 blur-2xl transition-transform duration-700 group-hover:scale-125"
            />
            {study.badge && (
              <span
                className={`absolute right-5 top-5 h-16 w-16 overflow-hidden bg-white shadow-lg ring-2 ring-white/60 ${
                  study.badge.round ? "rounded-full" : "rounded-2xl p-1"
                }`}
              >
                <Image
                  src={study.badge.src}
                  alt=""
                  width={150}
                  height={150}
                  className={`h-full w-full ${study.badge.round ? "object-cover" : "object-contain"}`}
                />
              </span>
            )}
          </>
        )}
        <p className="relative font-display text-[2.4rem] font-semibold leading-none tracking-tight">
          {study.headline.value}
        </p>
        <p className="relative mt-2 text-[0.82rem] font-medium text-white/90">
          {study.headline.label}
        </p>
      </div>

      <div className="flex flex-1 flex-col px-6 pb-6 pt-5 sm:px-7 sm:pb-7">
        <div className="flex flex-wrap gap-1.5">
          {study.platforms.map((p) => (
            <span
              key={p}
              className="rounded-full bg-brand-tint px-2.5 py-0.5 text-[0.68rem] font-semibold text-brand"
            >
              {p}
            </span>
          ))}
        </div>

        <h3 className="mt-3.5 font-display text-[1.2rem] font-semibold leading-snug tracking-tight">
          <Link href={`/results/${study.slug}/`} className="before:absolute before:inset-0">
            {study.client}
          </Link>
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-[0.76rem] text-faint">
          <IconPin className="h-3 w-3 shrink-0" />
          {study.industry} · {study.area}
        </p>

        <p className="mt-3.5 flex-1 text-[0.88rem] leading-relaxed text-muted">{study.summary}</p>

        <span className="mt-5 inline-flex items-center gap-2 text-[0.84rem] font-semibold text-brand">
          Read the case study
          <IconArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </span>
      </div>
    </article>
  );
}
