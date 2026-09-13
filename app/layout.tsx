import type { Metadata } from "next";
import { Montserrat, Noto_Sans_Bengali } from "next/font/google";
import { SmoothScroll } from "@/components/providers/SmoothScroll";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const notoSansBengali = Noto_Sans_Bengali({
  variable: "--font-noto-sans-bengali",
  subsets: ["bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://srclgroup.com"),
  title: {
    default: "SRCL — Sustainable Research and Consultancy Ltd.",
    template: "%s · SRCL",
  },
  description:
    "Science-led environmental research, geoinformatics, feasibility study, and infrastructure for government and development clients across Bangladesh. Sustainability for future.",
  keywords: [
    "SRCL",
    "Environmental Impact Assessment",
    "EIA Bangladesh",
    "Geoinformatics",
    "GIS",
    "River management",
    "Climate resilience",
    "Sustainable consultancy Dhaka",
  ],
  openGraph: {
    title: "SRCL — Sustainable Research and Consultancy Ltd.",
    description: "Science-led solutions for a sustainable future. Dhaka, Bangladesh.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${notoSansBengali.variable} h-full`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-surface text-on-surface font-body-md selection:bg-primary-fixed-dim"
      >
        <SmoothScroll />
        {/* Leaf to forest gradient for icon strokes (referenced via [stroke:url(#canopy-icon)]).
            userSpaceOnUse over the 24x24 lucide viewBox so straight (horizontal/vertical)
            strokes don't collapse, which objectBoundingBox gradients do. */}
        <svg width="0" height="0" className="absolute" aria-hidden focusable="false">
          <defs>
            <linearGradient
              id="canopy-icon"
              gradientUnits="userSpaceOnUse"
              x1="0"
              y1="0"
              x2="24"
              y2="24"
            >
              <stop offset="0%" stopColor="var(--color-primary-container)" />
              <stop offset="100%" stopColor="var(--color-primary)" />
            </linearGradient>
          </defs>
        </svg>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary focus:font-label-caps"
        >
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
