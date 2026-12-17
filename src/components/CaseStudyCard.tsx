import Image from "next/image";
import Link from "next/link";

import { IconArrowRight, IconPin } from "./Icons";
import type { CaseStudy } from "@/lib/case-studies";

/**
 * Grid card for one case study, laid out like a social profile: cover photo
 * (or accent gradient) on top, the client's logo as an avatar straddling its
 * edge, then name and the headline result.
 *
 * The whole card is the link (via the stretched ::before on the title), so
 * the tap target is the full panel.
 */
export function CaseStudyCard({ study }: { study: CaseStudy }) {
  return (
    <article className="panel card-hover spotlight group relative flex h-full flex-col overflow-hidden rounded-3xl">
      {/* ---------- cover ---------- */}
      <div
        className="relative h-36 overflow-hidden"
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
              className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent"
            />
          </>
        ) : (
          <>
            <div aria-hidden="true" className="bg-hatch absolute inset-0 opacity-60" />
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-14 h-36 w-36 rounded-full bg-white/20 blur-2xl transition-transform duration-700 group-hover:scale-125"
            />
          </>
        )}

        <div className="absolute right-4 top-4 flex flex-wrap justify-end gap-1.5">
          {study.platforms.map((p) => (
            <span
              key={p}
              className="rounded-full bg-black/45 px-2.5 py-0.5 text-[0.66rem] font-semibold text-white backdrop-blur-sm"
            >
              {p}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- profile ---------- */}
      <div className="relative flex flex-1 flex-col px-6 pb-6 sm:px-7 sm:pb-7">
        <div className="-mt-9">
          <Avatar study={study} />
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

        <p className="mt-3.5 flex items-baseline gap-2 rounded-xl bg-brand-tint px-3.5 py-2.5">
          <span className="font-display text-[1.35rem] font-semibold leading-none tracking-tight text-brand">
            {study.headline.value}
          </span>
          <span className="text-[0.78rem] font-medium leading-snug text-brand-deep">
            {study.headline.label}
          </span>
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

/** The client's logo in a white ring — falls back to their initials. */
export function Avatar({ study, size = "md" }: { study: CaseStudy; size?: "md" | "lg" }) {
  const box = size === "lg" ? "h-20 w-20" : "h-[4.5rem] w-[4.5rem]";
  // Wordmark logos need square corners; only round marks / photos get a circle.
  const round = study.badge ? Boolean(study.badge.round) : true;

  return (
    <span
      className={`relative z-10 block shrink-0 overflow-hidden border-4 border-paper bg-white shadow-md ${box} ${
        round ? "rounded-full" : "rounded-2xl"
      }`}
    >
      {study.badge ? (
        <Image
          src={study.badge.src}
          alt={study.badge.alt}
          width={256}
          height={256}
          className="h-full w-full object-cover"
        />
      ) : (
        <span
          className="flex h-full w-full items-center justify-center font-display text-lg font-semibold text-white"
          style={{ background: study.accent[0] }}
        >
          {study.client
            .split(/\s+/)
            .slice(0, 2)
            .map((w) => w[0])
            .join("")}
        </span>
      )}
    </span>
  );
}
