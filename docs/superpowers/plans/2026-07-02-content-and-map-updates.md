# Content and Map Updates Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Ship nine independent content/UX changes to the SRCL marketing site: project count update, district map interactivity polish, contact email swap, About page content refresh, leadership photo layout, SEO keyword pills with hover color, a new Carbon Credit flagship expertise division, a Bangla suffix on Plant Scholar, and a new Research Publication resources page.

**Architecture:** No new infrastructure — this is pure content-data and component edits within the existing Next.js 16 App Router + bilingual dictionary pattern (`lib/i18n/en.ts` / `bn.ts`), the `lib/content.ts` / `content-bn.ts` structured-data pattern, and the `lib/divisions.ts` flagship-division pattern that already auto-generates mega-menu entries and detail pages.

**Tech Stack:** Next.js 16 (App Router, RSC), React 19, Tailwind v4 (CSS-first `@theme`), TypeScript, lucide-react icons. No test runner — verification is `npm run build` (type-checks + prerenders every route) plus manual Playwright-driven visual checks against `npm run dev` at 1440/768/375 for both `/en` and `/bn`.

## Global Constraints

- No em-dashes in visible copy (use periods, commas, or middots `·`).
- Every route under `[lang]` must keep working `generateStaticParams`/`generateMetadata` with `await params` and `isValidLocale` + `notFound()` guards, matching every existing page.
- Any new/changed dict key must be added to **both** `lib/i18n/en.ts` and `lib/i18n/bn.ts`, or the build breaks (the `Dict` interface in `lib/i18n/index.ts` enforces this at compile time).
- Division data (`lib/divisions.ts`) has no separate Bangla fields — `name`/`blurb`/`intro`/`capabilities` are the same string for both locales, matching all 14 existing divisions. Do not introduce a bn variant for divisions; that would break the existing pattern.
- Filenames for any new component files must be lowercase (Windows/Linux case-sensitivity mismatch risk).
- Reuse existing photo assets under `public/assets/`; do not add new binary assets in this plan.
- WCAG 2.1 AA: preserve existing focus-visible styles, semantic landmarks, and alt text conventions on every touched element.

---

## Task 1: Project count 199 → 256 (all locales)

**Files:**
- Modify: `lib/content.ts:37`
- Modify: `lib/content-bn.ts:110`
- Modify: `lib/i18n/en.ts:37,50,117,155,240`
- Modify: `lib/i18n/bn.ts:37,50,116,154,239`
- Modify: `lib/faq.ts:47`
- Modify: `lib/faq-bn.ts:37`

**Interfaces:** None — pure string/number literal edits, no signature changes.

- [ ] **Step 1: Update the English STATS array**

In `lib/content.ts:37`, change:
```ts
  { value: 199, label: "Completed projects" },
```
to:
```ts
  { value: 256, label: "Completed projects" },
```

- [ ] **Step 2: Update the Bangla STATS_BN array**

In `lib/content-bn.ts:110`, change:
```ts
  { value: 199, label: "সম্পন্ন প্রকল্প" },
```
to:
```ts
  { value: 256, label: "সম্পন্ন প্রকল্প" },
```

- [ ] **Step 3: Update English prose occurrences**

In `lib/i18n/en.ts`, apply these five exact replacements:

Line 37:
```ts
    proof: ["10+ years", "199 projects delivered", "Government & international clients"],
```
→
```ts
    proof: ["10+ years", "256 projects delivered", "Government & international clients"],
```

Line 50:
```ts
          "199 completed and 7 ongoing assignments for government ministries and international funders.",
```
→
```ts
          "256 completed and 7 ongoing assignments for government ministries and international funders.",
```

Line 117:
```ts
      "199 projects delivered for government agencies and global development partners since 2015, from first study to final delivery.",
```
→
```ts
      "256 projects delivered for government agencies and global development partners since 2015, from first study to final delivery.",
```

Line 155:
```ts
    lead: "199 completed projects for the Roads and Highways Department, LGED, the World Bank, and UNDP. A selection across infrastructure, geoinformatics, water, and natural resources.",
```
→
```ts
    lead: "256 completed projects for the Roads and Highways Department, LGED, the World Bank, and UNDP. A selection across infrastructure, geoinformatics, water, and natural resources.",
```

Line 240:
```ts
      lead: "SRCL has delivered 199+ completed studies and is running 7 more, for clients including UNDP, the World Bank, LGED, DPHE, IFAD, and the Public Works Department.",
```
→
```ts
      lead: "SRCL has delivered 256+ completed studies and is running 7 more, for clients including UNDP, the World Bank, LGED, DPHE, IFAD, and the Public Works Department.",
```

- [ ] **Step 4: Update Bangla prose occurrences**

In `lib/i18n/bn.ts`, replace the Bangla numeral ১৯৯ with ২৫৬ at these five lines:

Line 37:
```ts
    proof: ["১০+ বছর", "১৯৯টি প্রকল্প সম্পন্ন", "সরকারি ও আন্তর্জাতিক ক্লায়েন্ট"],
```
→
```ts
    proof: ["১০+ বছর", "২৫৬টি প্রকল্প সম্পন্ন", "সরকারি ও আন্তর্জাতিক ক্লায়েন্ট"],
```

Line 50:
```ts
          "সরকারি মন্ত্রণালয় ও আন্তর্জাতিক দাতাদের জন্য ১৯৯টি সম্পন্ন ও ৭টি চলমান কাজ।",
```
→
```ts
          "সরকারি মন্ত্রণালয় ও আন্তর্জাতিক দাতাদের জন্য ২৫৬টি সম্পন্ন ও ৭টি চলমান কাজ।",
```

Line 116:
```ts
      "২০১৫ সাল থেকে সরকারি সংস্থা ও আন্তর্জাতিক উন্নয়ন অংশীদারদের জন্য ১৯৯টি প্রকল্প সম্পন্ন, প্রথম সমীক্ষা থেকে চূড়ান্ত বাস্তবায়ন পর্যন্ত।",
```
→
```ts
      "২০১৫ সাল থেকে সরকারি সংস্থা ও আন্তর্জাতিক উন্নয়ন অংশীদারদের জন্য ২৫৬টি প্রকল্প সম্পন্ন, প্রথম সমীক্ষা থেকে চূড়ান্ত বাস্তবায়ন পর্যন্ত।",
```

Line 154:
```ts
    lead: "সড়ক ও জনপথ বিভাগ, এলজিইডি, বিশ্বব্যাংক ও ইউএনডিপির জন্য ১৯৯টি সম্পন্ন প্রকল্প। অবকাঠামো, জিওইনফরম্যাটিক্স, পানি ও প্রাকৃতিক সম্পদ থেকে একটি নির্বাচিত সংকলন।",
```
→
```ts
    lead: "সড়ক ও জনপথ বিভাগ, এলজিইডি, বিশ্বব্যাংক ও ইউএনডিপির জন্য ২৫৬টি সম্পন্ন প্রকল্প। অবকাঠামো, জিওইনফরম্যাটিক্স, পানি ও প্রাকৃতিক সম্পদ থেকে একটি নির্বাচিত সংকলন।",
```

Line 239:
```ts
      lead: "SRCL ইউএনডিপি, বিশ্বব্যাংক, এলজিইডি, ডিপিএইচই, ইফাদ ও গণপূর্ত বিভাগসহ বিভিন্ন ক্লায়েন্টের জন্য ১৯৯টিরও বেশি সম্পন্ন সমীক্ষা প্রদান করেছে এবং আরও ৭টি চলমান রয়েছে।",
```
→
```ts
      lead: "SRCL ইউএনডিপি, বিশ্বব্যাংক, এলজিইডি, ডিপিএইচই, ইফাদ ও গণপূর্ত বিভাগসহ বিভিন্ন ক্লায়েন্টের জন্য ২৫৬টিরও বেশি সম্পন্ন সমীক্ষা প্রদান করেছে এবং আরও ৭টি চলমান রয়েছে।",
```

- [ ] **Step 5: Update FAQ prose**

In `lib/faq.ts:47`, change:
```ts
      "SRCL has completed 199 projects over more than ten years, with several more ongoing, spanning environmental assessment, geoinformatics, water and sanitation, natural resources, and national infrastructure.",
```
to:
```ts
      "SRCL has completed 256 projects over more than ten years, with several more ongoing, spanning environmental assessment, geoinformatics, water and sanitation, natural resources, and national infrastructure.",
```

In `lib/faq-bn.ts:37`, change:
```ts
      "SRCL দশ বছরেরও বেশি সময় ধরে ১৯৯টি প্রকল্প সম্পন্ন করেছে এবং আরও কয়েকটি চলমান রয়েছে, যা পরিবেশ মূল্যায়ন, জিওইনফরম্যাটিক্স, পানি ও স্যানিটেশন, প্রাকৃতিক সম্পদ এবং জাতীয় অবকাঠামো জুড়ে বিস্তৃত।",
```
to:
```ts
      "SRCL দশ বছরেরও বেশি সময় ধরে ২৫৬টি প্রকল্প সম্পন্ন করেছে এবং আরও কয়েকটি চলমান রয়েছে, যা পরিবেশ মূল্যায়ন, জিওইনফরম্যাটিক্স, পানি ও স্যানিটেশন, প্রাকৃতিক সম্পদ এবং জাতীয় অবকাঠামো জুড়ে বিস্তৃত।",
```

- [ ] **Step 6: Verify no more "199" occurrences remain in live source**

Run: `cd srcl-web && grep -rn "199" lib/content.ts lib/content-bn.ts lib/i18n/en.ts lib/i18n/bn.ts lib/faq.ts lib/faq-bn.ts`
Expected: no output (empty).

- [ ] **Step 7: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds with no TypeScript errors.

- [ ] **Step 8: Commit**

```bash
cd srcl-web
git add lib/content.ts lib/content-bn.ts lib/i18n/en.ts lib/i18n/bn.ts lib/faq.ts lib/faq-bn.ts
git commit -m "content: update project count from 199 to 256 across all locales"
```

---

## Task 2: Contact email replacement

**Files:**
- Modify: `lib/content.ts:283`
- Modify: `lib/faq.ts:52`
- Modify: `lib/faq-bn.ts:42`
- Modify: `lib/i18n/en.ts:500,556`
- Modify: `lib/i18n/bn.ts:499,555`
- Modify: `app/[lang]/contact/page.tsx:24`

**Interfaces:** None.

- [ ] **Step 1: Update the canonical CONTACT.email**

In `lib/content.ts:283`, change:
```ts
  email: "info@srclgroup.com",
```
to:
```ts
  email: "srcl.group.bd@gmail.com",
```

This single change propagates to every component that imports `CONTACT.email` at runtime (contact page mailto link, JSON-LD, footer, etc.) — no further code changes needed for those.

- [ ] **Step 2: Update hardcoded prose in lib/faq.ts and lib/faq-bn.ts**

In `lib/faq.ts:52`, change:
```ts
      "You can contact SRCL by email at info@srclgroup.com or by phone at +880 1896399898. The office is located at Al-Amin Millennium Tower, Suite A11, 75-76 Kakrail, Dhaka-1217, Bangladesh.",
```
to:
```ts
      "You can contact SRCL by email at srcl.group.bd@gmail.com or by phone at +880 1896399898. The office is located at Al-Amin Millennium Tower, Suite A11, 75-76 Kakrail, Dhaka-1217, Bangladesh.",
```

In `lib/faq-bn.ts:42`, change:
```ts
      "info@srclgroup.com ইমেইলে বা +880 1896399898 ফোনে SRCL-এর সাথে যোগাযোগ করতে পারেন। অফিস: আল-আমিন মিলেনিয়াম টাওয়ার, স্যুট এ১১, ৭৫-৭৬ কাকরাইল, ঢাকা-১২১৭, বাংলাদেশ।",
```
to:
```ts
      "srcl.group.bd@gmail.com ইমেইলে বা +880 1896399898 ফোনে SRCL-এর সাথে যোগাযোগ করতে পারেন। অফিস: আল-আমিন মিলেনিয়াম টাওয়ার, স্যুট এ১১, ৭৫-৭৬ কাকরাইল, ঢাকা-১২১৭, বাংলাদেশ।",
```

- [ ] **Step 3: Update lib/i18n/en.ts**

Line 500:
```ts
      applicationBody: "Registration for the current edition is announced through SRCL's channels and partner universities. Email info@srclgroup.com to be notified when applications open.",
```
→
```ts
      applicationBody: "Registration for the current edition is announced through SRCL's channels and partner universities. Email srcl.group.bd@gmail.com to be notified when applications open.",
```

Line 556:
```ts
      lead: "Contact SRCL by email at info@srclgroup.com or phone +880 1896399898. The office is at Al-Amin Millennium Tower, Suite A11, 75-76 Kakrail, Dhaka-1217.",
```
→
```ts
      lead: "Contact SRCL by email at srcl.group.bd@gmail.com or phone +880 1896399898. The office is at Al-Amin Millennium Tower, Suite A11, 75-76 Kakrail, Dhaka-1217.",
```

- [ ] **Step 4: Update lib/i18n/bn.ts**

Line 499:
```ts
      applicationBody: "বর্তমান সংস্করণের নিবন্ধন SRCL-এর চ্যানেল ও অংশীদার বিশ্ববিদ্যালয়ের মাধ্যমে ঘোষণা করা হয়। আবেদন খোলার সময় জানতে info@srclgroup.com-এ ইমেইল করুন।",
```
→
```ts
      applicationBody: "বর্তমান সংস্করণের নিবন্ধন SRCL-এর চ্যানেল ও অংশীদার বিশ্ববিদ্যালয়ের মাধ্যমে ঘোষণা করা হয়। আবেদন খোলার সময় জানতে srcl.group.bd@gmail.com-এ ইমেইল করুন।",
```

Line 555:
```ts
      lead: "ইমেইল করুন info@srclgroup.com অথবা ফোন করুন +880 1896399898। অফিস: আল-আমিন মিলেনিয়াম টাওয়ার, স্যুট এ১১, ৭৫-৭৬ কাকরাইল, ঢাকা-১২১৭।",
```
→
```ts
      lead: "ইমেইল করুন srcl.group.bd@gmail.com অথবা ফোন করুন +880 1896399898। অফিস: আল-আমিন মিলেনিয়াম টাওয়ার, স্যুট এ১১, ৭৫-৭৬ কাকরাইল, ঢাকা-১২১৭।",
```

- [ ] **Step 5: Update contact page metadata**

In `app/[lang]/contact/page.tsx:24`, change:
```ts
      "Contact SRCL (Sustainable Research and Consultancy Ltd.) in Kakrail, Dhaka. Email info@srclgroup.com or call +880 1896399898.",
```
to:
```ts
      "Contact SRCL (Sustainable Research and Consultancy Ltd.) in Kakrail, Dhaka. Email srcl.group.bd@gmail.com or call +880 1896399898.",
```

- [ ] **Step 6: Verify no more old-email occurrences remain in live source**

Run: `cd srcl-web && grep -rn "info@srclgroup.com" lib/ app/`
Expected: no output (empty).

- [ ] **Step 7: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds.

- [ ] **Step 8: Commit**

```bash
cd srcl-web
git add lib/content.ts lib/faq.ts lib/faq-bn.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/contact/page.tsx"
git commit -m "content: update contact email to srcl.group.bd@gmail.com"
```

---

## Task 3: About Us content update (intro, mission, vision)

**Files:**
- Modify: `app/[lang]/about/page.tsx:39`
- Modify: `lib/content-bn.ts:116-122` (`ABOUT_BN`)
- Modify: `lib/i18n/en.ts` (`pages.about.orgTitle`/`orgLead1`/`orgLead2` — exact line numbers found in Step 1)
- Modify: `lib/i18n/bn.ts` (same keys, Bangla)

**Interfaces:** `about.mission` / `about.vision` / `about.values` stay the same shape (`{ mission: string; vision: string; values: readonly string[] }`) — only string content changes, consumed by `app/[lang]/about/page.tsx:103,108,115` unchanged.

- [ ] **Step 1: Locate the org-intro dict keys**

Run: `cd srcl-web && grep -n "orgTitle\|orgLead1\|orgLead2" lib/i18n/en.ts lib/i18n/bn.ts`

Expected: two matching lines per file (inside the `pages.about` block). Note the exact line numbers for the next two steps — they sit near the `about:` block inside `pages` (search context: `missionTitle`, `visionTitle`, `valuesTitle`, `leadershipTitle` are nearby keys in the same object).

- [ ] **Step 2: Update English org intro copy**

In `lib/i18n/en.ts`, inside the `pages.about` block, replace the `orgTitle`/`orgLead1`/`orgLead2` values. Keep `orgTitle` short (it's a heading), and split the doc's "About Us" paragraph across `orgLead1`/`orgLead2` at a natural sentence break:

```ts
      orgTitle: "Who we are.",
      orgLead1:
        "SRCL is a government-approved consultancy firm in Bangladesh, dedicated to providing sustainable and efficient business solutions for various industries and corporate sectors. Licensed by the Register of Joint Stock (RJSC), Dhaka North City Corporation (DNCC), and the National Board of Revenue (NBR), SRCL specializes in professional consultancy services in engineering, environment, research, and project management and other business sectors.",
      orgLead2:
        "With a commitment to integrity, quality, and sustainability, SRCL helps businesses navigate regulatory processes, secure authorizations, and expand their reach in national and international markets. Through a participatory approach, SRCL ensures development efforts are inclusive, environmentally responsible, and impactful for all stakeholders.",
```

(Keep whatever the existing `orgTitle` value already is if it reads naturally; only replace it if the current heading is now inaccurate given the new intro. Preserve the surrounding object's other keys untouched.)

- [ ] **Step 3: Update Bangla org intro copy**

In `lib/i18n/bn.ts`, inside the equivalent `pages.about` block, replace with a Bangla translation:

```ts
      orgTitle: "আমরা কারা।",
      orgLead1:
        "SRCL বাংলাদেশের একটি সরকার-অনুমোদিত পরামর্শক প্রতিষ্ঠান, যা বিভিন্ন শিল্প ও কর্পোরেট খাতের জন্য টেকসই ও কার্যকর ব্যবসায়িক সমাধান প্রদানে নিবেদিত। যৌথমূলধনী কোম্পানি ও ফার্মসমূহের নিবন্ধক (RJSC), ঢাকা উত্তর সিটি কর্পোরেশন (DNCC) এবং জাতীয় রাজস্ব বোর্ড (NBR) কর্তৃক লাইসেন্সপ্রাপ্ত SRCL প্রকৌশল, পরিবেশ, গবেষণা, প্রকল্প ব্যবস্থাপনা ও অন্যান্য ব্যবসায়িক খাতে পেশাদার পরামর্শ সেবায় বিশেষজ্ঞ।",
      orgLead2:
        "সততা, গুণমান ও টেকসইতার প্রতি অঙ্গীকারবদ্ধ থেকে SRCL ব্যবসাগুলোকে নিয়ন্ত্রক প্রক্রিয়া অতিক্রম করতে, অনুমোদন সুরক্ষিত করতে এবং জাতীয় ও আন্তর্জাতিক বাজারে তাদের পরিধি সম্প্রসারণ করতে সহায়তা করে। একটি অংশগ্রহণমূলক পদ্ধতির মাধ্যমে SRCL নিশ্চিত করে যে উন্নয়ন কার্যক্রম অন্তর্ভুক্তিমূলক, পরিবেশগতভাবে দায়িত্বশীল এবং সকল অংশীজনের জন্য প্রভাবশালী।",
```

- [ ] **Step 4: Update English mission/vision (inline literal in about/page.tsx)**

In `app/[lang]/about/page.tsx:39`, change:
```tsx
  const about = isBn ? ABOUT_BN : { mission: "To lead in sustainable research and consultancy by pairing scientific rigour with on-the-ground delivery, helping clients move public works forward responsibly and manage natural resources for the long term.", vision: "To be Bangladesh's most trusted environmental and engineering consultancy, setting the benchmark for quality, integrity, and sustainable practice on national and international projects.", values: ["Integrity", "Diversity", "Quality", "Commitment", "Sustainability", "Safety"] as const };
```
to:
```tsx
  const about = isBn
    ? ABOUT_BN
    : {
        mission:
          "Our mission is to lead the consultancy sector by delivering innovative, sustainable, and client-focused solutions across diverse industries. We are committed to helping businesses achieve operational excellence, compliance, and long-term growth through integrity, quality, and sustainability.",
        vision:
          "Our vision is to become the most trusted consultancy firm in Bangladesh, recognized for exceeding client expectations with high-quality and efficient services. By fostering innovation and sustainability, we aim to empower businesses to thrive in both national and international markets.",
        values: [
          "Integrity",
          "Diversity",
          "Quality",
          "Commitment",
          "Sustainability",
          "Safety",
        ] as const,
      };
```

(This also reformats the single-line literal into multi-line for readability — justified because the line was already flagged as overly long before this edit, and the new mission/vision text makes it worse if left as one line.)

- [ ] **Step 5: Update lib/content-bn.ts ABOUT_BN mission/vision**

In `lib/content-bn.ts:116-122`, change:
```ts
export const ABOUT_BN = {
  mission:
    "বৈজ্ঞানিক দক্ষতার সাথে মাঠ পর্যায়ের বাস্তব কার্যক্রমকে একত্রিত করে টেকসই গবেষণা ও পরামর্শদান কার্যক্রমে নেতৃত্ব দেওয়া, যাতে ক্লায়েন্টরা দায়িত্বশীলভাবে সরকারি কাজ এগিয়ে নিতে এবং দীর্ঘমেয়াদে প্রাকৃতিক সম্পদ ব্যবস্থাপনা করতে পারে।",
  vision:
    "বাংলাদেশের সবচেয়ে বিশ্বস্ত পরিবেশ ও প্রকৌশল পরামর্শক প্রতিষ্ঠান হওয়া, জাতীয় ও আন্তর্জাতিক প্রকল্পে গুণমান, সততা ও টেকসই অনুশীলনের মানদণ্ড স্থাপন করা।",
  values: ["সততা", "বৈচিত্র্য", "গুণমান", "প্রতিশ্রুতি", "টেকসইতা", "নিরাপত্তা"] as const,
} as const;
```
to:
```ts
export const ABOUT_BN = {
  mission:
    "আমাদের লক্ষ্য বিভিন্ন শিল্পখাত জুড়ে উদ্ভাবনী, টেকসই ও ক্লায়েন্ট-কেন্দ্রিক সমাধান প্রদানের মাধ্যমে পরামর্শ খাতে নেতৃত্ব দেওয়া। আমরা সততা, গুণমান ও টেকসইতার মাধ্যমে ব্যবসাগুলোকে কার্যক্রমগত উৎকর্ষতা, সম্মতি ও দীর্ঘমেয়াদি প্রবৃদ্ধি অর্জনে সহায়তা করতে প্রতিশ্রুতিবদ্ধ।",
  vision:
    "আমাদের দৃষ্টিভঙ্গি বাংলাদেশের সবচেয়ে বিশ্বস্ত পরামর্শক প্রতিষ্ঠান হয়ে ওঠা, উচ্চমানের ও কার্যকর সেবার মাধ্যমে ক্লায়েন্টদের প্রত্যাশা ছাড়িয়ে যাওয়ার জন্য স্বীকৃত হওয়া। উদ্ভাবন ও টেকসইতাকে উৎসাহিত করে আমরা ব্যবসাগুলোকে জাতীয় ও আন্তর্জাতিক বাজারে সমৃদ্ধ হতে সক্ষম করতে চাই।",
  values: ["সততা", "বৈচিত্র্য", "গুণমান", "প্রতিশ্রুতি", "টেকসইতা", "নিরাপত্তা"] as const,
} as const;
```

(`values` array is untouched here — the SEO keyword additions happen in Task 5, kept as a separate task so this task stays focused on the About Us doc content only.)

- [ ] **Step 6: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds.

- [ ] **Step 7: Visual check**

Run: `cd srcl-web && npm run dev`, then navigate to `http://localhost:3000/en/about` and `http://localhost:3000/bn/about`. Confirm the org intro paragraph and mission/vision cards render the new copy without overflow or broken layout at 1440px and 375px widths.

- [ ] **Step 8: Commit**

```bash
cd srcl-web
git add "app/[lang]/about/page.tsx" lib/content-bn.ts lib/i18n/en.ts lib/i18n/bn.ts
git commit -m "content: update About Us intro, mission, and vision copy from source doc"
```

---

## Task 4: Leadership section — large rectangular photos, full-width 2-column grid

**Files:**
- Modify: `app/[lang]/about/page.tsx:131-152`

**Interfaces:** None — pure JSX/className restructuring, `LEADERSHIP` data shape (`{ name, role, image }`) is unchanged.

- [ ] **Step 1: Replace the leadership grid markup**

In `app/[lang]/about/page.tsx:131-152`, change:
```tsx
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:max-w-2xl">
            {LEADERSHIP.map((leader) => (
              <li
                key={leader.name}
                className="flex items-center gap-5 rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-5"
              >
                <div className="relative size-20 shrink-0 overflow-hidden rounded-full border border-outline-variant/50">
                  <Image
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role} of SRCL.`}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-title-lg text-on-surface">{leader.name}</h3>
                  <p className="font-data-label text-on-surface-variant mt-1">{leader.role}</p>
                </div>
              </li>
            ))}
          </ul>
```
to:
```tsx
          <ul className="mt-10 grid gap-8 sm:grid-cols-2">
            {LEADERSHIP.map((leader) => (
              <li
                key={leader.name}
                className="overflow-hidden rounded-lg border border-outline-variant/60 bg-surface-container-lowest"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={leader.image}
                    alt={`${leader.name}, ${leader.role} of SRCL.`}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-title-lg text-on-surface">{leader.name}</h3>
                  <p className="font-data-label text-on-surface-variant mt-1">{leader.role}</p>
                </div>
              </li>
            ))}
          </ul>
```

Removed `lg:max-w-2xl` so the grid uses the full container width; removed `flex items-center gap-5` (horizontal layout) in favor of a vertical card (photo on top, text below); photo goes from `size-20 rounded-full` (80px circle) to `aspect-[4/5] w-full` rectangular, filling the card width.

- [ ] **Step 2: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds.

- [ ] **Step 3: Visual check**

Run: `cd srcl-web && npm run dev`, navigate to `/en/about` and `/bn/about`, scroll to the Leadership section. Confirm 2 cards render side-by-side at 1440px and 768px, and stack to 1 column at 375px (default Tailwind `sm:` breakpoint behavior, unchanged). Confirm both leader photos (`/assets/leadership/chairman.png`, `/assets/leadership/managing-director-v2.png`) crop sensibly in the taller `aspect-[4/5]` frame — check `object-top` still frames faces correctly; if a portrait crops awkwardly, that's a data/asset issue to flag, not a plan defect.

- [ ] **Step 4: Commit**

```bash
cd srcl-web
git add "app/[lang]/about/page.tsx"
git commit -m "style: enlarge leadership photos to rectangular cards, use full-width 2-column grid"
```

---

## Task 5: "What We Value" — SEO keyword pills + green hover interaction

**Files:**
- Modify: `app/[lang]/about/page.tsx:39,112-124` (values array + pill markup)
- Modify: `lib/content-bn.ts:121` (`ABOUT_BN.values`)

**Interfaces:** `about.values` stays `readonly string[]` — only array length and pill styling change.

- [ ] **Step 1: Extend the English values array**

In `app/[lang]/about/page.tsx`, inside the `about` literal from Task 3 Step 4, change the `values` array from:
```tsx
        values: [
          "Integrity",
          "Diversity",
          "Quality",
          "Commitment",
          "Sustainability",
          "Safety",
        ] as const,
```
to:
```tsx
        values: [
          "Integrity",
          "Diversity",
          "Quality",
          "Commitment",
          "Sustainability",
          "Safety",
          "Environmental Consultancy",
          "Sustainable Development",
          "Engineering Solutions",
          "Research & Development",
          "Climate Resilience",
          "GIS & Remote Sensing",
        ] as const,
```

- [ ] **Step 2: Extend the Bangla values array**

In `lib/content-bn.ts:121`, change:
```ts
  values: ["সততা", "বৈচিত্র্য", "গুণমান", "প্রতিশ্রুতি", "টেকসইতা", "নিরাপত্তা"] as const,
```
to:
```ts
  values: [
    "সততা",
    "বৈচিত্র্য",
    "গুণমান",
    "প্রতিশ্রুতি",
    "টেকসইতা",
    "নিরাপত্তা",
    "পরিবেশগত পরামর্শ",
    "টেকসই উন্নয়ন",
    "প্রকৌশল সমাধান",
    "গবেষণা ও উন্নয়ন",
    "জলবায়ু সহনশীলতা",
    "জিআইএস ও রিমোট সেন্সিং",
  ] as const,
```

- [ ] **Step 3: Add green hover interaction to the pill markup**

In `app/[lang]/about/page.tsx:114-122`, change:
```tsx
              {about.values.map((v) => (
                <li
                  key={v}
                  className="border border-outline-variant/60 bg-surface-container-lowest px-5 py-2 font-title-lg text-on-surface"
                >
                  {v}
                </li>
              ))}
```
to:
```tsx
              {about.values.map((v) => (
                <li
                  key={v}
                  className="border border-outline-variant/60 bg-surface-container-lowest px-5 py-2 font-title-lg text-on-surface transition-colors duration-200 hover:border-primary hover:text-primary"
                >
                  {v}
                </li>
              ))}
```

`hover:text-primary` and `hover:border-primary` use the existing `--color-primary` Canopy olive-green token, so the pill text and border shift to brand green on hover with a smooth 200ms transition. No JS state needed.

- [ ] **Step 4: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds.

- [ ] **Step 5: Visual check**

Run: `cd srcl-web && npm run dev`, navigate to `/en/about` and `/bn/about`, scroll to "What we value" / "আমাদের মূল্যবোধ". Confirm 12 pills render (6 original + 6 new) and wrap correctly with `flex flex-wrap`. Hover each pill and confirm the border/text color transitions to green smoothly.

- [ ] **Step 6: Commit**

```bash
cd srcl-web
git add "app/[lang]/about/page.tsx" lib/content-bn.ts
git commit -m "content: add SEO keyword pills to What We Value section with green hover state"
```

---

## Task 6: District map — bigger map, hover-only labels, red hover fill + glow

**Files:**
- Modify: `components/impact/DistrictMap.tsx`
- Modify: `components/impact/DistrictMapClient.tsx:66`

**Interfaces:**
- `DistrictMap` props stay the same shape (`activeIds`, `selectedId`, `nameById`, `onSelect`, `onHover`) — no signature changes, `DistrictMapClient` continues to consume it identically.
- New local state inside `DistrictMap`: `hoveredId: DistrictId | null`, not exposed to the parent (the parent's own `tooltip.id` state is unaffected and continues to drive `MapTooltip`).

- [ ] **Step 1: Add local hover state and red hover fill/glow to DistrictMap.tsx**

In `components/impact/DistrictMap.tsx`, change the full file to:
```tsx
"use client";

import { useState } from "react";
import { BD_VIEWBOX, BD_DISTRICT_GEO, type DistrictId } from "@/lib/bd-geo";

interface DistrictMapProps {
  activeIds: Set<DistrictId>;
  selectedId: DistrictId | null;
  nameById: Record<DistrictId, string>;
  onSelect: (id: DistrictId) => void;
  onHover: (id: DistrictId | null, x: number, y: number) => void;
}

const ALL_IDS = Object.keys(BD_DISTRICT_GEO) as DistrictId[];
const HOVER_FILL = "#dc2626";

export function DistrictMap({ activeIds, selectedId, nameById, onSelect, onHover }: DistrictMapProps) {
  const [hoveredId, setHoveredId] = useState<DistrictId | null>(null);

  return (
    <svg
      viewBox={BD_VIEWBOX}
      role="group"
      aria-label="Map of Bangladesh districts where SRCL has worked"
      className="h-auto w-full select-none"
    >
      {/* Pass 1: district polygons + interaction */}
      {ALL_IDS.map((id) => {
        const geo = BD_DISTRICT_GEO[id];
        const active = activeIds.has(id);
        const selected = selectedId === id;
        const hovered = active && hoveredId === id;
        const fill = hovered
          ? HOVER_FILL
          : selected
            ? "var(--color-primary-fixed-dim)"
            : active
              ? "var(--color-primary)"
              : "var(--color-on-secondary-fixed-variant)";
        return (
          <g
            key={id}
            data-region={id}
            className="transition-[fill] duration-200"
            style={{
              cursor: active ? "pointer" : "default",
              filter: hovered ? "drop-shadow(0 0 6px rgba(220, 38, 38, 0.55))" : undefined,
            }}
            tabIndex={active ? 0 : undefined}
            role={active ? "button" : undefined}
            aria-label={active ? nameById[id] : undefined}
            onClick={active ? () => onSelect(id) : undefined}
            onKeyDown={
              active
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(id);
                    }
                  }
                : undefined
            }
            onMouseMove={
              active
                ? (e) => {
                    setHoveredId(id);
                    onHover(id, e.clientX, e.clientY);
                  }
                : undefined
            }
            onMouseLeave={
              active
                ? () => {
                    setHoveredId(null);
                    onHover(null, 0, 0);
                  }
                : undefined
            }
          >
            {geo.paths.map((d, i) => (
              <path
                key={i}
                d={d}
                fill={fill}
                stroke={hovered ? HOVER_FILL : "var(--color-forest-deep)"}
                strokeWidth={hovered ? 1.5 : selected ? 2 : 0.6}
              />
            ))}
          </g>
        );
      })}
      {/* Pass 2: labels, hover-only, painted above every polygon so they are never covered */}
      {ALL_IDS.map((id) => {
        if (!activeIds.has(id)) return null;
        const geo = BD_DISTRICT_GEO[id];
        const hovered = hoveredId === id;
        return (
          <text
            key={`${id}-label`}
            x={geo.label.x}
            y={geo.label.y}
            textAnchor="middle"
            className="pointer-events-none font-data-label transition-opacity duration-200"
            fill="var(--color-on-surface)"
            style={{ fontSize: 18, fontWeight: 800, opacity: hovered ? 1 : 0 }}
          >
            {nameById[id]}
          </text>
        );
      })}
    </svg>
  );
}
```

Key changes from the original:
- Added `hoveredId` local state, set on `onMouseMove`/cleared on `onMouseLeave` alongside the existing `onHover` callback to the parent (parent behavior for the tooltip is unchanged).
- Hover fill (`HOVER_FILL = "#dc2626"`, Tailwind red-600) takes priority over `selected`/`active` fill when the district is both active and hovered.
- `filter: drop-shadow(...)` adds a soft red glow on hover for depth; stroke also switches to the hover color with a thinner, lighter stroke.
- Labels in Pass 2 now render for every active district (as before) but with `opacity: hovered ? 1 : 0` and a `transition-opacity` class, so they're invisible until that specific district is hovered. The `MapTooltip` component (in the parent) is untouched and continues to show on hover independently.

- [ ] **Step 2: Increase the map's base size by ~10%**

In `components/impact/DistrictMapClient.tsx:66`, change:
```tsx
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12">
```
to:
```tsx
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.65fr)] lg:gap-12">
```

This widens the map column's share of the grid from 1.5fr to 1.65fr (a 10% increase relative to the left panel), a permanent size increase independent of hover state. The map's own `w-full` SVG scales with its container, so no other change is needed.

- [ ] **Step 3: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds.

- [ ] **Step 4: Visual check**

Run: `cd srcl-web && npm run dev`, navigate to `/en` (or `/en/about`) and scroll to the impact map section. Confirm:
- The map renders visibly larger relative to the side panel than before.
- District labels are invisible by default.
- Hovering an active (colored) district turns it red with a soft glow, and that district's name label fades in; moving away fades it back out and returns the fill to green.
- Click/selection behavior (existing `selected` state, `DistrictPanel`) still works unchanged.
- Repeat at 768px and 375px — at narrow widths the grid stacks to 1 column (`grid-cols-1`), so the ratio change has no effect there; confirm nothing regresses.

- [ ] **Step 5: Commit**

```bash
cd srcl-web
git add components/impact/DistrictMap.tsx components/impact/DistrictMapClient.tsx
git commit -m "feat: add hover-only district labels, red hover glow, and larger map to impact map"
```

---

## Task 7: Carbon Credit — new flagship expertise division

**Files:**
- Modify: `lib/divisions.ts` (add new `DIVISIONS` entry)
- Modify: `components/expertise/divisionIcon.tsx` (register `Recycle` icon)
- Modify: `components/site/MegaPanel.tsx` (register `Recycle` icon)

**Interfaces:**
- New `Division` object conforms to the existing `Division` interface in `lib/divisions.ts:12-29` — no interface changes.
- `FLAGSHIP_DIVISIONS`, `getDivision()`, the mega-menu nav tree (`app/[lang]/layout.tsx:43-47`), and the dynamic detail page (`app/[lang]/expertise/[slug]/page.tsx`) all consume `DIVISIONS` generically and require no changes — adding a `flagship: true` entry is sufficient for it to appear everywhere flagship divisions already appear.

- [ ] **Step 1: Add the Recycle icon to divisionIcon.tsx**

In `components/expertise/divisionIcon.tsx`, change:
```tsx
import {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
};
```
to:
```tsx
import {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
  Recycle,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
  Recycle,
};
```

- [ ] **Step 2: Add the Recycle icon to MegaPanel.tsx**

In `components/site/MegaPanel.tsx`, change:
```tsx
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CloudSun,
  Database,
  Droplets,
  GraduationCap,
  Leaf,
  Map,
  Satellite,
  Sprout,
  Users,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { NavItem } from "./nav-types";

/** lucide icon keys referenced by division children. */
const ICONS: Record<string, LucideIcon> = {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
};
```
to:
```tsx
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building2,
  CloudSun,
  Database,
  Droplets,
  GraduationCap,
  Leaf,
  Map,
  Recycle,
  Satellite,
  Sprout,
  Users,
  Waves,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { NavItem } from "./nav-types";

/** lucide icon keys referenced by division children. */
const ICONS: Record<string, LucideIcon> = {
  Droplets,
  Waves,
  CloudSun,
  Leaf,
  Map,
  Satellite,
  Users,
  Sprout,
  Zap,
  Database,
  GraduationCap,
  BadgeCheck,
  Briefcase,
  Building2,
  Recycle,
};
```

- [ ] **Step 3: Add the Carbon Credit division entry**

In `lib/divisions.ts`, insert a new entry into the `DIVISIONS` array immediately after the `remote-sensing` entry (line 157, before the `// ── Non-flagship divisions ──` comment), so it's the 7th flagship division:

```ts
  {
    slug: "carbon-credit",
    name: "Carbon Credit",
    icon: "Recycle",
    blurb:
      "Carbon credit project development, certification support, and market access advisory.",
    flagship: true,
    image: "/assets/hero/redmin-environmental.jpg",
    imageAlt: "Environmental site assessment representative of SRCL's carbon credit advisory work.",
    theme: "climate",
    intro: [
      "The Carbon Credit Division advises clients on generating, verifying, and trading carbon credits from qualifying emission-reduction and offset projects. It supports project design, measurement, reporting, and verification (MRV) processes aligned with recognized carbon standards.",
      "This is a distinct service line from SRCL's climate-risk and disaster-management work: it focuses on carbon market access and offset project commercialization, helping clients turn emission reductions into a tradable, certified asset.",
    ],
    capabilities: [
      "Carbon credit project development and certification support",
      "MRV (Measurement, Reporting, Verification) advisory",
      "Carbon market access and trading consultancy",
      "Offset project design and feasibility",
    ],
  },
```

Note: `theme: "climate"` reuses the existing `Project["theme"]` union value (no new theme is added to `lib/projects.ts`), since Carbon Credit is a service line rather than a new project category — this means `projectsByTheme("climate", 3)` on the detail page will show the same related projects as the "Climate Change and Disaster Management" division. That's an acceptable overlap given no carbon-credit-specific projects exist in the register yet.

- [ ] **Step 4: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds and prerenders new routes `/en/expertise/carbon-credit` and `/bn/expertise/carbon-credit` (visible in the build output route list).

- [ ] **Step 5: Visual check**

Run: `cd srcl-web && npm run dev`. Confirm:
- The Expertise mega-menu (hover "Expertise" in the header) now lists 7 flagship divisions including "Carbon Credit" with a recycle icon.
- Navigating to `/en/expertise/carbon-credit` renders the hero image, intro paragraphs, and capabilities list correctly.
- The `/en/expertise` hub page also lists the new division as a card (it iterates all `DIVISIONS`, both flagship and non-flagship, per existing hub-page behavior).
- Repeat for `/bn/expertise/carbon-credit` (division name/copy is English-only by design, matching all other divisions — confirm this matches user expectations, since no bn translation was requested for division content).

- [ ] **Step 6: Commit**

```bash
cd srcl-web
git add lib/divisions.ts components/expertise/divisionIcon.tsx components/site/MegaPanel.tsx
git commit -m "feat: add Carbon Credit as a new flagship expertise division"
```

---

## Task 8: Plant Scholar → add "(বৃক্ষবৃত্তি)" suffix everywhere in Bangla

**Files:**
- Modify: `lib/i18n/bn.ts:19,162,430,468,543`

**Interfaces:** None — string literal edits only.

- [ ] **Step 1: Update nav label**

Line 19:
```ts
    plantScholar: "প্ল্যান্ট স্কলার",
```
→
```ts
    plantScholar: "প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি)",
```

- [ ] **Step 2: Update impact hub card title (first occurrence)**

Line 162:
```ts
    plantScholarCard: "প্ল্যান্ট স্কলার",
```
→
```ts
    plantScholarCard: "প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি)",
```

- [ ] **Step 3: Update sponsorship title**

Line 430:
```ts
      plantScholarSponsorshipTitle: "প্ল্যান্ট স্কলার স্পনসরশিপ",
```
→
```ts
      plantScholarSponsorshipTitle: "প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি) স্পনসরশিপ",
```

- [ ] **Step 4: Update the plant-scholar page's own h1 title**

Line 468:
```ts
      title: "প্ল্যান্ট স্কলার।",
```
→
```ts
      title: "প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি)।",
```

- [ ] **Step 5: Update impact hub card title (second occurrence)**

Line 543:
```ts
      plantScholarCard: "প্ল্যান্ট স্কলার",
```
→
```ts
      plantScholarCard: "প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি)",
```

- [ ] **Step 6: Verify all Bangla Plant Scholar labels are updated**

Run: `cd srcl-web && grep -n "প্ল্যান্ট স্কলার" lib/i18n/bn.ts`
Expected: every matching line includes `(বৃক্ষবৃত্তি)` except none — confirm all 5 lines now contain the suffix.

- [ ] **Step 7: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds.

- [ ] **Step 8: Visual check**

Run: `cd srcl-web && npm run dev`, navigate to `/bn/impact/plant-scholar` and `/bn/impact`, and hover the "ইমপ্যাক্ট" mega-menu. Confirm "প্ল্যান্ট স্কলার (বৃক্ষবৃত্তি)" appears in the nav, hub card, page title, and sponsorship heading without text overflow at 375px.

- [ ] **Step 9: Commit**

```bash
cd srcl-web
git add lib/i18n/bn.ts
git commit -m "content: add (বৃক্ষবৃত্তি) suffix to all Bangla Plant Scholar labels"
```

---

## Task 9: Research Publication resources page

**Files:**
- Create: `lib/research.ts`
- Create: `app/[lang]/resources/research-publication/page.tsx`
- Modify: `lib/i18n/index.ts` (add `nav.researchPublication` and `pages.researchPublication` to `Dict`)
- Modify: `lib/i18n/en.ts` (add the two new keys/blocks)
- Modify: `lib/i18n/bn.ts` (add the two new keys/blocks)
- Modify: `app/[lang]/layout.tsx:89-103` (add mega-menu child)

**Interfaces:**
- New `Publication` type exported from `lib/research.ts`: `{ title: string; authors: string; publishedIn: string; year: number; field: string; status: string; description: string; doi?: string }`.
- `PUBLICATIONS: readonly Publication[]` exported from `lib/research.ts`, consumed only by the new page component.

- [ ] **Step 1: Create lib/research.ts with the publication data**

Create `lib/research.ts`:
```ts
/**
 * SRCL researchers' published journal articles and conference papers.
 * Source: internal research output list.
 */

export interface Publication {
  title: string;
  authors: string;
  publishedIn: string;
  year: number;
  field: string;
  status: string;
  description: string;
  doi?: string;
}

export const PUBLICATIONS: readonly Publication[] = [
  {
    title:
      "Impact of cyclone Amphan on the water, sanitation, hygiene, and health (WASH) facilities of coastal Bangladesh",
    authors: "Rafa, N., Jubayer, A., & Uddin, S. M. N.",
    publishedIn: "Journal of Water, Sanitation and Hygiene for Development, 11(2), 304–313",
    year: 2021,
    field: "Water, Sanitation, Hygiene and Health (WASH)",
    status: "Published Research Article",
    description:
      "This study assesses the impact of Cyclone Amphan on water, sanitation, hygiene, and health facilities in coastal Bangladesh. It highlights how extreme climatic events damage WASH infrastructure, increase public health risks, and create additional vulnerabilities for coastal communities. The research provides useful evidence for disaster-resilient WASH planning, emergency response, and climate adaptation strategies in coastal areas.",
    doi: "https://doi.org/10.2166/washdev.2021.170",
  },
  {
    title:
      "A Multidimensional Baseline Framework for Climate-Resilient and Inclusive Rural Development in Northwestern Bangladesh",
    authors: "Jubayer, A., Kader, Z., & Suchi, J.",
    publishedIn:
      "International Conference on Soil, Water and Environmental Resilience in the Coastal Zone of Bangladesh Under a Changing Climate, Soil, Water and Environment Discipline, Khulna University, 17–18 April 2026",
    year: 2026,
    field: "Climate Change Adaptation, Rural Development, Sustainable Development",
    status: "Conference Paper (Presented at an International Conference)",
    description:
      "This conference paper proposes a multidimensional baseline framework for promoting climate-resilient and inclusive rural development in northwestern Bangladesh. The framework integrates environmental, socio-economic, infrastructure, governance, and climate vulnerability indicators to support evidence-based planning and policy formulation. It provides a practical foundation for identifying development priorities, strengthening community resilience, and advancing sustainable rural development under changing climate conditions.",
  },
];
```

- [ ] **Step 2: Add Dict keys for the new page**

In `lib/i18n/index.ts`, add `researchPublication: string;` to the `nav` interface (line 27, after `surveyEquipment`):
```ts
    surveyEquipment: string;
    researchPublication: string;
```

Then add a `researchPublication` block to `pages` (place it right after the `resources` block at line 204, before `carbon`):
```ts
    resources: {
      eyebrow: string;
      title: string;
      lead: string;
    };
    researchPublication: {
      eyebrow: string;
      title: string;
      lead: string;
      fieldLabel: string;
      statusLabel: string;
      viewPublication: string;
    };
    carbon: {
```

- [ ] **Step 3: Add the English dict values**

In `lib/i18n/en.ts`, add `researchPublication: "Research Publication",` to the `nav` block right after `surveyEquipment: "Survey Equipment",` (line 22):
```ts
    surveyEquipment: "Survey Equipment",
    researchPublication: "Research Publication",
```

Then add the `researchPublication` block to `pages` right after the `resources` block (after line 249's closing `},`, before `carbon: {`):
```ts
    researchPublication: {
      eyebrow: "Published work",
      title: "Research and publications.",
      lead: "Peer-reviewed research and conference papers authored by SRCL specialists, grounded in fieldwork across Bangladesh.",
      fieldLabel: "Field",
      statusLabel: "Status",
      viewPublication: "View publication",
    },
```

- [ ] **Step 4: Add the Bangla dict values**

In `lib/i18n/bn.ts`, add `researchPublication: "গবেষণা প্রকাশনা",` to the `nav` block right after `surveyEquipment: "জরিপ সরঞ্জাম",` (line 22):
```ts
    surveyEquipment: "জরিপ সরঞ্জাম",
    researchPublication: "গবেষণা প্রকাশনা",
```

Then add the `researchPublication` block to `pages` right after the `resources` block (after line 248's closing `},`, before `carbon: {`):
```ts
    researchPublication: {
      eyebrow: "প্রকাশিত কাজ",
      title: "গবেষণা ও প্রকাশনা।",
      lead: "SRCL বিশেষজ্ঞদের দ্বারা রচিত পিয়ার-রিভিউড গবেষণা ও সম্মেলন প্রবন্ধ, বাংলাদেশ জুড়ে মাঠকর্মের উপর ভিত্তি করে।",
      fieldLabel: "ক্ষেত্র",
      statusLabel: "অবস্থা",
      viewPublication: "প্রকাশনা দেখুন",
    },
```

- [ ] **Step 5: Create the research-publication page**

Create `app/[lang]/resources/research-publication/page.tsx`:
```tsx
import type { Metadata } from "next";
import { ExternalLink, FileText } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { pageMeta } from "@/lib/seo";
import { PUBLICATIONS } from "@/lib/research";
import { getDictionary, isValidLocale, LOCALES } from "@/lib/i18n";
import { notFound } from "next/navigation";

interface PageProps {
  params: Promise<{ lang: string }>;
}

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  return pageMeta({
    title: "Research Publication",
    description:
      "Peer-reviewed research and conference papers authored by SRCL specialists, covering WASH, climate adaptation, and rural development in Bangladesh.",
    path: `/${lang}/resources/research-publication`,
  });
}

export default async function ResearchPublicationPage({ params }: PageProps) {
  const { lang } = await params;
  if (!isValidLocale(lang)) notFound();

  const dict = await getDictionary(lang);
  const p = dict.pages.researchPublication;

  return (
    <main id="main" className="flex-1">
      <PageHero
        eyebrow={p.eyebrow}
        title={p.title}
        lead={p.lead}
        crumbs={[
          { label: lang === "bn" ? "সম্পদ" : "Resources", href: `/${lang}/resources` },
          { label: lang === "bn" ? "গবেষণা প্রকাশনা" : "Research Publication" },
        ]}
      />

      <section className="py-section">
        <Container>
          <ul className="grid gap-6 lg:grid-cols-2">
            {PUBLICATIONS.map((pub) => (
              <li
                key={pub.title}
                className="flex flex-col rounded-lg border border-outline-variant/60 bg-surface-container-lowest p-7"
              >
                <div className="flex items-center gap-2">
                  <span className="grid size-7 shrink-0 place-items-center rounded-md bg-canopy-gradient text-on-primary">
                    <FileText className="size-4" aria-hidden />
                  </span>
                  <p className="font-data-label text-primary">{pub.status}</p>
                </div>
                <h2 className="font-title-lg text-on-surface mt-4 text-balance">{pub.title}</h2>
                <p className="font-body-sm text-on-surface-variant mt-2">{pub.authors}</p>
                <p className="font-body-sm text-on-surface-variant/80 mt-1 italic">
                  {pub.publishedIn} · {pub.year}
                </p>
                <p className="font-body-md text-on-surface-variant mt-4 grow text-pretty">
                  {pub.description}
                </p>
                <p className="font-data-label text-on-surface-variant/70 mt-4">
                  {p.fieldLabel}: {pub.field}
                </p>
                {pub.doi && (
                  <a
                    href={pub.doi}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-1.5 font-label-caps text-secondary hover:text-primary transition-colors"
                  >
                    {p.viewPublication} <ExternalLink className="size-3.5" aria-hidden />
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Container>
      </section>
    </main>
  );
}
```

- [ ] **Step 6: Add the mega-menu entry**

In `app/[lang]/layout.tsx:89-103`, change:
```tsx
    {
      label: dict.nav.resources,
      href: `/${lang}/resources`,
      children: [
        { label: dict.nav.surveyEquipment, href: `/${lang}/resources` },
        { label: dict.nav.carbon, href: `/${lang}/carbon-calculation` },
        { label: dict.nav.gcard, href: `/${lang}/g-card` },
      ],
```
to:
```tsx
    {
      label: dict.nav.resources,
      href: `/${lang}/resources`,
      children: [
        { label: dict.nav.surveyEquipment, href: `/${lang}/resources` },
        { label: dict.nav.carbon, href: `/${lang}/carbon-calculation` },
        { label: dict.nav.gcard, href: `/${lang}/g-card` },
        { label: dict.nav.researchPublication, href: `/${lang}/resources/research-publication` },
      ],
```

- [ ] **Step 7: Type-check**

Run: `cd srcl-web && npm run build`
Expected: build succeeds and prerenders `/en/resources/research-publication` and `/bn/resources/research-publication`.

- [ ] **Step 8: Visual check**

Run: `cd srcl-web && npm run dev`. Confirm:
- The Resources mega-menu (hover "Resources" in the header) now lists 4 children including "Research Publication" / "গবেষণা প্রকাশনা".
- Navigating to `/en/resources/research-publication` renders 2 publication cards with title, authors, venue/year, description, field, and a working "View publication" external link (DOI) on the first card only (the conference paper has no `doi`, so its link is correctly omitted).
- Repeat for `/bn/resources/research-publication` — page chrome (hero, labels) is Bangla; publication data itself (title/authors/description) stays in its original English/academic form, matching how project register entries handle client names.

- [ ] **Step 9: Commit**

```bash
cd srcl-web
git add lib/research.ts "app/[lang]/resources/research-publication/page.tsx" lib/i18n/index.ts lib/i18n/en.ts lib/i18n/bn.ts "app/[lang]/layout.tsx"
git commit -m "feat: add Research Publication page to Resources mega menu"
```

---

## Task 10: Final full-site verification

**Files:** None (verification only).

- [ ] **Step 1: Full production build**

Run: `cd srcl-web && npm run build`
Expected: build succeeds, all routes (including the 2 new `carbon-credit` and `research-publication` routes × 2 locales) prerender without errors.

- [ ] **Step 2: Lint**

Run: `cd srcl-web && npm run lint`
Expected: no errors (warnings acceptable only if pre-existing and unrelated to touched files).

- [ ] **Step 3: Full manual pass**

Run: `cd srcl-web && npm run dev`. Using Playwright (per CLAUDE.md's verification approach) or manual browser check, walk both locales (`/en`, `/bn`) at 1440/768/375px:
- Home page: confirm stat counter shows 256, district map is bigger with hover-only labels and red hover state.
- About page: confirm new intro/mission/vision copy, larger leadership photos, 12 value pills with green hover.
- Contact page: confirm mailto link and displayed email read `srcl.group.bd@gmail.com`.
- Expertise mega-menu: confirm Carbon Credit appears and its detail page renders.
- Impact section: confirm Plant Scholar shows "(বৃক্ষবৃত্তি)" in Bangla only.
- Resources mega-menu: confirm Research Publication link and page render correctly.
- Check browser console for errors on every page visited.

- [ ] **Step 4: Final commit (if any stray fixes were needed)**

If Step 3 surfaced any small fixes, commit them individually with a descriptive message following the same `git commit -m "..."` pattern used throughout this plan. If no fixes were needed, skip this step.
