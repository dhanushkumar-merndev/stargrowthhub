/**
 * Everything the /results page renders.
 *
 * ────────────────────────────────────────────────────────────────────────
 *  A NOTE ON HONESTY — please read before editing
 *
 *  Published performance figures are claims a visitor (and, in India, the
 *  ASCI code) will take at face value. So this file separates two things:
 *
 *    • REVIEWS   — real, quoted verbatim from the Google Business Profile.
 *    • OUTCOMES  — illustrative placeholders. Replace with figures you can
 *                  evidence from a client dashboard, or delete the array and
 *                  the section removes itself.
 *    • Case studies live in ./case-studies.ts — every figure there ships
 *                  with the dashboard screenshot it was read from.
 * ────────────────────────────────────────────────────────────────────────
 */

import {
  IconChart,
  IconCompass,
  IconMessage,
  IconOwnership,
  IconRocket,
  IconSpeed,
  type Icon,
} from "@/components/Icons";

/**
 * Verbatim excerpts from the Google Business Profile review summary.
 *
 * These are the only two review quotes currently public, so they are the only
 * two shown — deliberately un-attributed, because inventing reviewer names
 * would be fabricating testimonials.
 *
 * TODO: as more reviews come in, paste the full text and the reviewer's first
 * name here. Real names with real quotes convert far better.
 */
export const REVIEWS: { quote: string; source: string; name?: string }[] = [
  { quote: "Great service and professional team.", source: "Google review" },
  { quote: "Incredible experience working with them.", source: "Google review" },
];

/**
 * The one video testimonial, from the Star Growth Hub YouTube channel.
 * `by` stays empty until we confirm who is speaking — set it to the client's
 * name (and `caseStudy` to their slug) to attribute it and link the two.
 */
export const VIDEO_TESTIMONIAL: {
  youtubeId: string;
  title: string;
  poster: string;
  by?: string;
  caseStudy?: string;
} = {
  youtubeId: "Do-VQqHrL2w",
  title: "Every experience tells a story, and every story matters",
  poster: "/images/testimonials/client-video.webp",
};

/**
 * TODO — REPLACE WITH YOUR REAL NUMBERS, OR EMPTY THE ARRAY.
 *
 * These are illustrative figures written as placeholders, not measurements
 * from your accounts. Published as-is they are unverified performance claims
 * on a live business site.
 */
export const OUTCOMES: {
  value: number;
  decimals?: number;
  suffix?: string;
  label: string;
  note: string;
  icon: Icon;
}[] = [
  {
    value: 214,
    suffix: "%",
    label: "average lift in organic enquiries",
    note: "across local service clients in their first two quarters",
    icon: IconChart,
  },
  {
    value: 41,
    suffix: "%",
    label: "reduction in cost per lead",
    note: "after restructuring paid search and landing pages",
    icon: IconCompass,
  },
  {
    value: 2.1,
    decimals: 1,
    suffix: "s",
    label: "typical Largest Contentful Paint",
    note: "on the sites we build, measured on mobile field data",
    icon: IconSpeed,
  },
];

/** How we measure — this part is process, not a claim, so it is safe to state. */
export const MEASUREMENT: { title: string; body: string; icon: Icon }[] = [
  {
    title: "A lead is a conversation, not a click",
    body: "We count calls, form submissions and WhatsApp messages — deduplicated, so one person who does all three counts once.",
    icon: IconMessage,
  },
  {
    title: "Tracking goes in before spend does",
    body: "Conversion events are wired and tested before a campaign goes live. Retro-fitted tracking is how agencies end up guessing.",
    icon: IconOwnership,
  },
  {
    title: "Measured on your visitors, not a lab",
    body: "Site speed comes from Core Web Vitals field data — what your customers on mobile data actually experience.",
    icon: IconRocket,
  },
  {
    title: "The dashboard is always open",
    body: "You do not wait for report day. The numbers are live in an account you own and can check any evening.",
    icon: IconChart,
  },
];
