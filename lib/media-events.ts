// Content for the Media & Events page. Reuses the real Plant Scholar
// coverage from lib/plant-scholar.ts and adds coverage not tied to a
// specific flagship programme page.
import { MEDIA_COVERAGE, type MediaCoverage } from "@/lib/plant-scholar";

const NEW_COVERAGE: readonly MediaCoverage[] = [
  {
    rank: MEDIA_COVERAGE.length + 1,
    outlet: "Edutimes",
    title: "টেকসই উন্নয়ন ভাবনায় তরুণদের উদ্ভাবন, অনুষ্ঠিত হলো ওয়াইএসসি ২০২৫-এর গ্র্যান্ড ফিনালে",
    url: "https://edutimes.net/news-articles/7174",
    type: "online",
  },
];

export const ALL_MEDIA_COVERAGE: readonly MediaCoverage[] = [...MEDIA_COVERAGE, ...NEW_COVERAGE];
