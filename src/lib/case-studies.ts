/**
 * Client case studies — the /results/ grid and every /results/<slug>/ page.
 *
 * ────────────────────────────────────────────────────────────────────────
 *  SOURCE OF TRUTH FOR EVERY NUMBER
 *
 *  Each figure below was read off a dashboard screenshot (Meta Ads Manager,
 *  Google Ads, Instagram Professional Dashboard or our lead dashboard) and
 *  the cropped screenshot ships in `proof` beside it. If you change a number,
 *  change the screenshot too — the page shows both, so they must agree.
 *
 *  Derived figures (sums across ad sets, blended cost per lead, month-on-
 *  month change) are plain arithmetic on the screenshot's own columns; the
 *  working is in the comment next to each one.
 *
 *  Leave `quote` out until the client has given you words in writing.
 * ────────────────────────────────────────────────────────────────────────
 */

export type Platform = "Meta Ads" | "Google Ads" | "Instagram";

export type Metric = {
  value: string;
  label: string;
  /** Small print under the label — period, or how it was worked out. */
  note?: string;
};

export type ProofShot = {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
};

export type CaseStudy = {
  slug: string;
  client: string;
  industry: string;
  area: string;
  website?: { label: string; href: string };
  platforms: Platform[];
  /** Slugs of PILLARS in services.ts, so the page can link to them. */
  services: string[];
  /** Human period the figures cover. */
  period: string;
  /** One sentence for the card. */
  summary: string;
  /** The figure the card leads with. */
  headline: Metric;
  /** Card / hero gradient, same idea as blog post accents. */
  accent: [string, string];
  /** A real photo from the client's own website — card band and page banner. */
  cover?: { src: string; alt: string; width: number; height: number; position?: string; credit: string };
  /** The client's logo (or profile picture) — shown like a profile avatar. */
  badge?: { src: string; alt: string; round?: boolean };
  about: string;
  challenge: string;
  approach: string[];
  metrics: Metric[];
  /** What the numbers taught us — observations, not claims. */
  insights: { title: string; body: string }[];
  proof: ProofShot[];
  quote?: { text: string; by: string };
};

const IMG = "/images/case-studies";

export const CASE_STUDIES: CaseStudy[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "star-managed-farmlands",
    client: "Star Managed Farmlands",
    industry: "Managed farmland",
    area: "Coorg, Karnataka",
    website: { label: "starmanagedfarmlands.com", href: "https://www.starmanagedfarmlands.com/" },
    platforms: ["Meta Ads"],
    services: ["social", "lead-generation"],
    period: "16 Oct – Dec 2026",
    summary:
      "Coffee-estate plots in Coorg sold to city buyers — cost per lead cut by almost two-thirds in a month.",
    headline: { value: "−65%", label: "cost per lead, October to November" },
    accent: ["#1f5135", "#5d9d63"],
    cover: { src: `${IMG}/star-managed-farmlands/cover.webp`, alt: "Mist over the coffee-covered hills of Coorg", width: 1600, height: 900, position: "50% 60%", credit: "starmanagedfarmlands.com" },
    badge: { src: `${IMG}/star-managed-farmlands/badge.webp`, alt: "Star Managed Farmlands logo" },
    about:
      "Star Managed Farmlands sells managed plots inside working coffee estates near Madikeri, Coorg — land a city buyer can own while the estate team farms it.",
    challenge:
      "Farmland is a considered, high-ticket purchase sold to people who live hours away. Two very different buyers respond to it — investors looking at land as an asset, and families who want an income-earning country home — and one generic ad speaks to neither.",
    approach: [
      "Split the account into separate investor and passive-income ad sets, each with its own angle and creative.",
      "Ran Meta instant lead forms so an interested buyer could enquire without leaving Instagram or Facebook.",
      "Tested a video-led ad set against static creative in the November round.",
      "Ran Advantage+ audience ad sets alongside the manual ones as a control.",
      "Launched fresh rounds on 16 Oct, 27 Oct and 12 Nov rather than letting one set of ads run stale.",
    ],
    metrics: [
      // 30 + 45 + 42 + 2 + 35 + 8 + 7 (ASC Oct 27 and Nov 12 had none)
      { value: "169", label: "buyer leads", note: "Meta lead forms, 9 ad sets" },
      // Oct: ₹28,181.04 / 94 leads = ₹299.80. Nov: ₹7,942.21 / 75 leads = ₹105.90.
      { value: "₹300 → ₹106", label: "cost per lead, Oct → Nov", note: "blended across ad sets" },
      { value: "₹104", label: "best cost per lead", note: "video ad set, 45 leads" },
      // 6,736 + 5,792 + 14,201 + 1,211 + 16,439 + 7,117 + 77 + 7,232
      { value: "58,805", label: "impressions", note: "all ad sets" },
    ],
    insights: [
      {
        title: "Video earned its place",
        body: "The video ad set produced 45 leads at ₹104.40 each — the most leads and the lowest cost of any ad set in the account.",
      },
      {
        title: "The angle matters more than the audience size",
        body: "October's investor ad sets ran at ₹371–₹604 per lead. Re-cut for November, the investor set came in at ₹108 — same product, sharper message.",
      },
    ],
    proof: [
      {
        src: `${IMG}/star-managed-farmlands/01-meta-ad-sets.webp`,
        alt: "Meta Ads Manager ad-set table for Star Managed Farmlands showing leads and cost per lead for nine ad sets",
        caption: "Meta Ads Manager — every ad set, October to November 2026.",
        width: 1550,
        height: 370,
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "pearl-aesthetic",
    client: "Pearl Aesthetic & Wellness",
    industry: "Cosmetic surgery clinic",
    area: "Koramangala, Bengaluru",
    website: { label: "pearlaesthetic.in", href: "https://www.pearlaesthetic.in/" },
    platforms: ["Meta Ads"],
    services: ["social", "lead-generation"],
    period: "1–16 Dec 2026",
    summary:
      "Procedure-by-procedure lead campaigns for a plastic surgery clinic — 89 patient enquiries in sixteen days.",
    headline: { value: "89", label: "patient enquiries in 16 days" },
    accent: ["#7a2f4d", "#d98aa6"],
    cover: { src: `${IMG}/pearl-aesthetic/cover.webp`, alt: "Dr. Praveen Chandra K, plastic and cosmetic surgeon at Pearl Aesthetic & Wellness", width: 788, height: 1400, position: "50% 18%", credit: "pearlaesthetic.in" },
    badge: { src: `${IMG}/pearl-aesthetic/badge.webp`, alt: "Pearl Aesthetic & Wellness logo", round: true },
    about:
      "Pearl Aesthetic & Wellness is a plastic and cosmetic surgery clinic on 80 Feet Road, Koramangala, led by Dr. Praveen Chandra K, offering surgical, laser and non-surgical aesthetic treatments.",
    challenge:
      "Cosmetic procedures are personal, expensive and researched for months. A patient searching for a hair transplant is not the same person considering rhinoplasty, so one clinic-wide ad wastes budget on the wrong people.",
    approach: [
      "Built one campaign per procedure — rhinoplasty, hair transplant, tummy tuck, liposuction, breast fat transfer and more — each with its own creative and lead form.",
      "Set every campaign to the Meta lead objective so enquiries land with a name and phone number.",
      "Piped Meta leads into a live dashboard showing spend, leads and cost per lead per procedure, side by side.",
      "Compared cost per lead across procedures to decide where the next rupee goes.",
    ],
    metrics: [
      { value: "89", label: "patient enquiries", note: "Meta lead forms" },
      { value: "₹199.58", label: "average cost per enquiry", note: "across 7 campaigns" },
      { value: "₹90.87", label: "best cost per enquiry", note: "breast fat transfer, 24 leads" },
      { value: "56,034", label: "people reached", note: "72,477 impressions" },
    ],
    insights: [
      {
        title: "Three procedures carried the month",
        body: "Breast fat transfer (24 leads, ₹90.87), hair transplant (23, ₹139.80) and tummy tuck (21, ₹149.13) delivered 68 of the 89 enquiries.",
      },
      {
        title: "Per-procedure tracking shows where to cut",
        body: "Running procedures separately made the weak spot obvious — one campaign spent ₹3,083 for a single lead, which would have been invisible inside a blended clinic-wide number.",
      },
    ],
    proof: [
      {
        src: `${IMG}/pearl-aesthetic/01-campaign-leads.webp`,
        alt: "Lead dashboard table listing Pearl Aesthetic's procedure campaigns with spend, Meta leads and cost per lead",
        caption: "Lead dashboard — spend, leads and cost per lead by procedure, 1–16 Dec 2026.",
        width: 1000,
        height: 610,
      },
      {
        src: `${IMG}/pearl-aesthetic/02-spend-per-day.webp`,
        alt: "Bar chart of Pearl Aesthetic's daily ad spend from 1 to 16 December 2026",
        caption: "Daily spend over the same period.",
        width: 880,
        height: 350,
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "khanabanao",
    client: "Khanabanao",
    industry: "Home-chef & catering platform",
    area: "15+ cities, India",
    website: { label: "khanabanao.com", href: "https://khanabanao.com/" },
    platforms: ["Meta Ads"],
    services: ["social", "lead-generation"],
    period: "17 Nov – 16 Dec 2026",
    summary:
      "Both sides of a chef marketplace — customer bookings at ₹33 a lead and chef sign-ups at ₹4.43 a conversation.",
    headline: { value: "677", label: "booking enquiries in 30 days" },
    accent: ["#8a3b12", "#e8a04b"],
    cover: { src: `${IMG}/khanabanao/cover.webp`, alt: "A Khanabanao chef in a home kitchen", width: 1080, height: 1080, position: "50% 22%", credit: "khanabanao.com" },
    badge: { src: `${IMG}/khanabanao/badge.webp`, alt: "Khanabanao logo" },
    about:
      "Khanabanao is a home-chef booking platform with verified chefs in 15+ cities — for house parties, weddings, one-time cooking and corporate events.",
    challenge:
      "A marketplace has to grow two audiences at once. Without customers, chefs leave; without chefs, bookings can't be fulfilled. Each side needs its own message, its own funnel and its own cost target.",
    approach: [
      "Ran customer-side lead campaigns split by occasion: party chef, small catering and grand catering.",
      "Ran a separate WhatsApp-conversation campaign to recruit chefs onto the platform.",
      "Kept small and grand catering apart so a ₹600-a-day budget wasn't competing with a ₹800-a-day one for the same people.",
      "Launched new campaigns in August, October, November and December instead of running one ad set into the ground.",
    ],
    metrics: [
      // 184 + 92 + 352 + 49
      { value: "677", label: "customer booking leads", note: "4 booking campaigns" },
      // ₹22,590.80 / 677
      { value: "₹33", label: "average cost per booking lead", note: "blended" },
      { value: "1,049", label: "chef conversations on WhatsApp", note: "at ₹4.43 each" },
      // 82,627 + 17,285 + 18,908 + 93,567 + 4,747
      { value: "2.17 lakh", label: "impressions", note: "5 campaigns shown" },
    ],
    insights: [
      {
        title: "Party chefs are the volume engine",
        body: "The party-chef campaign alone produced 352 leads at ₹30.22 and reached 70,100 people — over half the month's bookings.",
      },
      {
        title: "Supply is cheap when you ask on WhatsApp",
        body: "Chef recruitment ran as a messaging campaign rather than a form: 1,049 conversations at ₹4.43, with no form to abandon.",
      },
    ],
    proof: [
      {
        src: `${IMG}/khanabanao/01-meta-campaigns.webp`,
        alt: "Meta Ads Manager campaign table for Khanabanao showing chef-hiring conversations and catering booking leads",
        caption: "Meta Ads Manager — last 30 days, 17 Nov to 16 Dec 2026.",
        width: 1500,
        height: 225,
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "early-schoolhouse",
    client: "Early Schoolhouse",
    industry: "Preschool & daycare",
    area: "Ulsoor, Bengaluru",
    website: { label: "@earlyschoolhouse", href: "https://www.instagram.com/earlyschoolhouse/" },
    platforms: ["Instagram"],
    services: ["social"],
    period: "17 Nov – 16 Dec 2026",
    summary:
      "Reels-led Instagram for a neighbourhood preschool — 832 new followers and 2.5 lakh views in a single month.",
    headline: { value: "+832", label: "new Instagram followers in 30 days" },
    accent: ["#4a2a7a", "#f0a63c"],
    badge: { src: `${IMG}/early-schoolhouse/badge.webp`, alt: "Early Schoolhouse logo" },
    about:
      "Early Schoolhouse is a preschool, daycare and activity centre in Cambridge Layout, Ulsoor — \"a place to learn, play and grow.\"",
    challenge:
      "Parents choose a preschool on trust, and they look for it on Instagram long before they visit. A neighbourhood centre has to show everyday life in its classrooms to parents who have never heard of it — without an advertising budget doing the work.",
    approach: [
      "Made reels the core format, built to be shown to parents who don't follow the account yet.",
      "Posted regularly through November and December so the profile always had something new.",
      "Watched which reels travelled beyond followers and made more in the same style.",
    ],
    metrics: [
      { value: "4,090", label: "followers", note: "+26.3% in 30 days" },
      { value: "2.53 lakh", label: "views", note: "252,683 from 163,100 accounts" },
      // 237,189 / 252,683 = 93.9%
      { value: "94%", label: "of views from non-followers", note: "237,189 views" },
      { value: "183K", label: "reel views", note: "vs 4K from posts" },
    ],
    insights: [
      {
        title: "Reels do the discovering",
        body: "183K of the month's views came from reels, against 4K from posts and 563 from stories. Almost every view (94%) came from people who didn't follow the account yet.",
      },
      {
        title: "Reaching the people who decide",
        body: "Two-thirds of followers are women (67.5%) and nearly half (48.2%) are 25–34 — the parents of preschool-age children.",
      },
    ],
    proof: [
      {
        src: `${IMG}/early-schoolhouse/01-instagram-followers.webp`,
        alt: "Instagram dashboard showing Early Schoolhouse at 4,090 followers, up 26.3%, with 832 net new followers",
        caption: "Instagram — followers, 17 Nov to 16 Dec 2026.",
        width: 722,
        height: 620,
      },
      {
        src: `${IMG}/early-schoolhouse/02-instagram-views.webp`,
        alt: "Instagram performance chart for Early Schoolhouse showing 252,683 views and views by content type",
        caption: "Instagram — views per day and by content type.",
        width: 722,
        height: 1180,
      },
      {
        src: `${IMG}/early-schoolhouse/03-non-follower-views.webp`,
        alt: "Instagram dashboard showing 7,712 follower views and 237,189 non-follower views for Early Schoolhouse",
        caption: "Instagram — follower vs non-follower views.",
        width: 722,
        height: 240,
      },
      {
        src: `${IMG}/early-schoolhouse/04-instagram-audience.webp`,
        alt: "Instagram audience breakdown for Early Schoolhouse by gender and age",
        caption: "Instagram — audience by gender and age.",
        width: 722,
        height: 660,
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "aura",
    client: "Aura",
    industry: "Skin & hair analysis app",
    area: "India",
    website: { label: "feelaura.ai", href: "https://feelaura.ai/" },
    platforms: ["Meta Ads"],
    services: ["social", "lead-generation"],
    period: "29 Oct – 17 Dec 2026",
    summary:
      "Launch-phase lead generation for an at-home skin-scan app — 204 leads at under ₹33 each.",
    headline: { value: "₹32.91", label: "cost per lead" },
    accent: ["#3b2b6b", "#9a7fe0"],
    cover: { src: `${IMG}/aura/cover.webp`, alt: "Close-up portrait from the Aura skin-analysis app", width: 1280, height: 1600, position: "50% 30%", credit: "feelaura.ai" },
    badge: { src: `${IMG}/aura/badge.webp`, alt: "Aura app icon" },
    about:
      "Aura is a skin and hair analysis app built for India: a twenty-second scan at home returns seventeen markers, with a routine and product suggestions from Indian retailers.",
    challenge:
      "A new consumer app has no brand recognition and no reviews yet. It needs a steady stream of interested people at a cost that makes sense for a ₹2,499-a-year subscription.",
    approach: [
      "Targeted adults aged 20+ in Bengaluru for the launch phase.",
      "Ran an Advantage+ ad set against a broad-audience ad set to see whether Meta's automation or open targeting found cheaper leads.",
      "Used Meta instant lead forms to keep the sign-up to a couple of taps.",
    ],
    metrics: [
      { value: "204", label: "leads", note: "Meta lead forms" },
      { value: "₹32.91", label: "average cost per lead", note: "both ad sets" },
      { value: "14,754", label: "accounts reached", note: "38,302 impressions" },
      { value: "₹32.03", label: "best cost per lead", note: "broad audience, 135 leads" },
    ],
    insights: [
      {
        title: "Broad beat automated",
        body: "The broad-audience ad set brought in 135 leads at ₹32.03, against 69 at ₹34.63 from Advantage+ — twice the volume for less per lead.",
      },
    ],
    proof: [
      {
        src: `${IMG}/aura/01-meta-ad-sets.webp`,
        alt: "Meta Ads Manager ad-set table for Aura showing 204 leads at ₹32.91 per lead",
        caption: "Meta Ads Manager — both ad sets since launch on 29 Oct 2026.",
        width: 1550,
        height: 155,
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "star-gardens",
    client: "Star Gardens",
    industry: "Landscape design & plant AMC",
    area: "Bengaluru",
    website: { label: "stargardens.in", href: "https://www.stargardens.in/" },
    platforms: ["Meta Ads", "Instagram"],
    services: ["social", "lead-generation"],
    period: "Jul – Dec 2026",
    summary:
      "B2B landscaping leads from real-estate and hospital audiences, plus a steadily growing Instagram.",
    headline: { value: "103", label: "B2B form leads" },
    accent: ["#245a2b", "#7cc26b"],
    cover: { src: `${IMG}/star-gardens/cover.webp`, alt: "Dense tropical foliage from a Star Gardens landscape", width: 1000, height: 562, credit: "stargardens.in" },
    badge: { src: `${IMG}/star-gardens/badge.webp`, alt: "Star Gardens logo", round: true },
    about:
      "Star Gardens is a Bengaluru landscape architecture studio, in business since 2009, that designs and maintains green spaces for corporate campuses, villas and hospitality projects, backed by its own nurseries.",
    challenge:
      "Landscaping contracts are decided by facilities managers, developers and administrators — not consumers scrolling for plants. The ads had to find those decision-makers on a social platform built for everyone else.",
    approach: [
      "Built separate lead campaigns for real-estate and hospital audiences, the two sectors most likely to commission landscaping at scale.",
      "Added WhatsApp-conversation ad sets for people who would rather message than fill in a form.",
      "Ran organic Instagram alongside the ads, so a prospect who checks the profile finds recent work.",
    ],
    metrics: [
      // 38 + 20 + 22 + 23 form leads; ₹11,140.95 / 103
      { value: "103", label: "form leads", note: "₹108 average cost per lead" },
      { value: "35", label: "WhatsApp conversations", note: "at about ₹25 each" },
      { value: "₹69", label: "best cost per lead", note: "October ad set, 20 leads" },
      { value: "+7.8%", label: "Instagram followers in 30 days", note: "+26 net, to 389" },
    ],
    insights: [
      {
        title: "Costs fell as the targeting matured",
        body: "July's real-estate and hospital ad sets ran at ₹126–₹166 per lead. The October ad sets came in at ₹69–₹84.",
      },
      {
        title: "An audience of decision-makers",
        body: "Instagram followers skew 25–44 (71.6%) and 96.1% are in India — working-age professionals in the market the studio serves.",
      },
    ],
    proof: [
      {
        src: `${IMG}/star-gardens/01-meta-ad-sets.webp`,
        alt: "Meta Ads Manager ad-set table for Star Gardens showing form leads and messaging conversations",
        caption: "Meta Ads Manager — lead and messaging ad sets, July to December 2026.",
        width: 1550,
        height: 258,
      },
      {
        src: `${IMG}/star-gardens/02-instagram-followers.webp`,
        alt: "Instagram dashboard showing Star Gardens at 389 followers, up 7.8% in 30 days",
        caption: "Instagram — followers, 17 Nov to 16 Dec 2026.",
        width: 739,
        height: 920,
      },
      {
        src: `${IMG}/star-gardens/03-instagram-audience.webp`,
        alt: "Instagram audience breakdown for Star Gardens by age range and country",
        caption: "Instagram — audience by age and country.",
        width: 739,
        height: 1300,
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "jayan-homes",
    client: "Jayan Homes",
    industry: "Premium residential real estate",
    area: "Sadahalli Gate, North Bengaluru",
    website: { label: "jayanhomes.in", href: "https://www.jayanhomes.in/" },
    platforms: ["Meta Ads"],
    services: ["social", "lead-generation"],
    period: "21 Aug – 17 Dec 2026",
    summary:
      "Buyer leads for Jayan One, a 70-home boutique project — at a fraction of a percent of the ticket size.",
    headline: { value: "83", label: "home-buyer leads" },
    accent: ["#2d2a26", "#b08d57"],
    cover: { src: `${IMG}/jayan-homes/cover.webp`, alt: "Architectural render of Jayan One, Jayan Homes' boutique residential project", width: 1600, height: 947, position: "50% 45%", credit: "jayanhomes.in" },
    badge: { src: `${IMG}/jayan-homes/badge.webp`, alt: "Jayan Homes logo" },
    about:
      "Jayan Homes is a North Bengaluru developer. Its flagship, Jayan One, is a boutique community of just 70 premium homes near Devanahalli, priced from ₹1.9 crore.",
    challenge:
      "Premium homes sell to a narrow, affluent audience, and most real-estate leads on Meta are tyre-kickers. The job was to reach serious buyers in North Bengaluru without paying portal prices.",
    approach: [
      "Ran Jayan One-specific lead campaigns built around the project's 70-home exclusivity and North Bengaluru location.",
      "Used Meta lead forms so buyers could request details and pricing directly from the ad.",
      "Ran two ad sets a week apart to compare creative and audience.",
    ],
    metrics: [
      { value: "83", label: "home-buyer leads", note: "Meta lead forms" },
      { value: "₹324", label: "average cost per lead", note: "both ad sets" },
      { value: "₹274", label: "best cost per lead", note: "72 leads from one ad set" },
      { value: "29,046", label: "accounts reached", note: "57,685 impressions" },
    ],
    insights: [
      {
        title: "Cheap, relative to the ticket",
        body: "At ₹324 per lead, a single sale of a ₹1.9 crore home would cover the cost of every lead in this campaign many hundreds of times over.",
      },
      {
        title: "One ad set did the heavy lifting",
        body: "The 21 August ad set produced 72 of the 83 leads at ₹274 each; the 27 August variant has delivered 11 at ₹646.",
      },
    ],
    proof: [
      {
        src: `${IMG}/jayan-homes/01-meta-ad-sets.webp`,
        alt: "Meta Ads Manager ad-set table for Jayan One showing 83 leads at ₹323.65 per lead",
        caption: "Meta Ads Manager — Jayan One ad sets since 21 Aug 2026.",
        width: 1515,
        height: 152,
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "desire-7",
    client: "Desire 7",
    industry: "Women's ethnic wear boutique",
    area: "South Bengaluru",
    website: { label: "desire7clothing.com", href: "https://desire7clothing.com/" },
    platforms: ["Google Ads"],
    services: ["google-ads"],
    period: "5–10 Nov 2026",
    summary:
      "Google Ads for a women-led kurti and ethnic-wear boutique — 14 conversions in the first six days.",
    headline: { value: "13%", label: "of ad clicks converted" },
    accent: ["#7a1f3d", "#e0708f"],
    cover: { src: `${IMG}/desire-7/cover.webp`, alt: "A model in a festive lehenga from the Desire 7 collection", width: 1600, height: 667, position: "68% 30%", credit: "desire7clothing.com" },
    badge: { src: `${IMG}/desire-7/badge.webp`, alt: "Desire 7 logo" },
    about:
      "Desire 7 is a women-led boutique with stores in South Bengaluru, including Devarachikkanahalli, selling kurtis, kurta sets, Anarkalis, festive wear, plus-size and kids' wear.",
    challenge:
      "A neighbourhood boutique competes with marketplaces that outspend it on every search. Its edge is local: people nearby who want to see the fit in person. The ads had to find them, cheaply, during festive season.",
    approach: [
      "Launched two Google Ads campaigns aimed at local shoppers searching for kurtis and ethnic wear.",
      "Tracked conversions inside Google Ads, so every result is counted in the client's own account.",
      "Focused spend on the boutique's own neighbourhood rather than all of Bengaluru.",
    ],
    metrics: [
      { value: "14", label: "conversions", note: "tracked in Google Ads" },
      // 14 / 108 = 12.96%
      { value: "13%", label: "conversion rate", note: "14 of 108 interactions" },
      { value: "₹15.66", label: "average cost per click" },
      { value: "4,910", label: "impressions", note: "2.2% interaction rate" },
    ],
    insights: [
      {
        title: "A strong start in under a week",
        body: "In its first six days the account turned 108 interactions into 14 conversions — roughly one in eight clicks.",
      },
    ],
    proof: [
      {
        src: `${IMG}/desire-7/01-google-ads-overview.webp`,
        alt: "Google Ads overview for Desire 7 showing 4.91k impressions, 14 conversions, ₹15.66 average CPC and 108 interactions",
        caption: "Google Ads overview — 5 to 10 Nov 2026.",
        width: 1045,
        height: 372,
      },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tim-taneja",
    client: "Tim Taneja",
    industry: "Realtor, smartPRO Realty",
    area: "Edmonton, Canada",
    website: { label: "@timtaneja", href: "https://www.instagram.com/timtaneja/" },
    platforms: ["Instagram"],
    services: ["social"],
    period: "16 Nov – 16 Dec 2026",
    summary:
      "Organic Instagram for an Edmonton realtor — views up 75% in a month, managed entirely from Bengaluru.",
    headline: { value: "+75.3%", label: "Instagram views in 30 days" },
    accent: ["#1d3557", "#5fa8d3"],
    badge: { src: `${IMG}/tim-taneja/badge.webp`, alt: "Tim Taneja", round: true },
    about:
      "Tim Taneja is a commercial and residential realtor with smartPRO Realty in Edmonton, Canada.",
    challenge:
      "A realtor's Instagram is their shop window, but listings content alone tends to plateau. The aim was to grow reach beyond existing followers without paid promotion.",
    approach: [
      "Ran a regular mix of feed posts, reels and stories.",
      "Used reels to reach people who don't follow the account yet.",
      "Reviewed the Professional Dashboard monthly to see which formats pulled views.",
    ],
    metrics: [
      { value: "54,152", label: "views in 30 days", note: "+75.3% on the previous 30" },
      { value: "15,979", label: "views from followers", note: "+53.0%" },
      { value: "18.6K", label: "reel views", note: "31.9K from posts" },
      { value: "1,311", label: "followers", note: "+8 net in the period" },
    ],
    insights: [
      {
        title: "Posts and reels split the load",
        body: "Posts drew 31.9K views and reels 18.6K, so neither format was carrying the account on its own.",
      },
      {
        title: "Distance is no barrier",
        body: "The account is run from our Bengaluru office for a client in Canada — the work is all in the dashboard.",
      },
    ],
    proof: [
      {
        src: `${IMG}/tim-taneja/01-instagram-summary.webp`,
        alt: "Instagram dashboard summary for Tim Taneja showing 54,152 views, up 75.3%, and 1,311 followers",
        caption: "Instagram — 30-day summary, 16 Nov to 16 Dec 2026.",
        width: 722,
        height: 440,
      },
      {
        src: `${IMG}/tim-taneja/02-instagram-performance.webp`,
        alt: "Instagram performance chart for Tim Taneja with views by content type",
        caption: "Instagram — daily views and views by content type.",
        width: 722,
        height: 1150,
      },
    ],
  },
];

export const getCaseStudy = (slug: string) => CASE_STUDIES.find((c) => c.slug === slug);

/** The next study in the list, wrapping round — for the "next case study" link. */
export function nextCaseStudy(slug: string) {
  const i = CASE_STUDIES.findIndex((c) => c.slug === slug);
  return CASE_STUDIES[(i + 1) % CASE_STUDIES.length];
}
