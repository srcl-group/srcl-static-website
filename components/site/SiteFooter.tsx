import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SISTERS, CONTACT } from "@/lib/content";
import { FLAGSHIP_DIVISIONS } from "@/lib/divisions";

interface SiteFooterProps {
  lang: string;
  navigateLabel: string;
  expertiseLabel: string;
  impactLabel: string;
  sistersLabel: string;
  copyright: string;
  navLinks: readonly { label: string; href: string }[];
  impactLinks: readonly { label: string; href: string }[];
  allDivisionsLabel: string;
}

export function SiteFooter({
  lang,
  navigateLabel,
  expertiseLabel,
  impactLabel,
  sistersLabel,
  copyright,
  navLinks,
  impactLinks,
  allDivisionsLabel,
}: SiteFooterProps) {
  const expertiseLinks = [
    {
      label:
        lang === "bn" ? "স্বাস্থ্য খাত প্রকৌশল" : "Health Sector Engineering",
      href: `/${lang}/expertise/health-sector-engineering`,
    },
    {
      label: lang === "bn" ? "রুফটপ সোলার" : "Rooftop Solar",
      href: `/${lang}/expertise/rooftop-solar`,
    },
    ...FLAGSHIP_DIVISIONS.map((d) => ({
      label: d.name,
      href: `/${lang}/expertise/${d.slug}`,
    })),
    { label: allDivisionsLabel, href: `/${lang}/expertise` },
  ];

  return (
    <footer className="bg-forest-deep text-inverse-on-surface border-t-2 border-primary-container">
      <Container>
        {/* Main grid: wide brand column + 4 link columns */}
        <div className="grid gap-x-10 gap-y-14 py-20 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          {/* Brand column */}
          <div className="flex flex-col gap-8">
            <Link
              href={`/${lang}`}
              aria-label="SRCL home"
              className="flex items-center gap-2.5 w-fit opacity-90 hover:opacity-100 transition-opacity"
            >
              <Image
                src="/assets/brand/srcl-reversed-logo.webp"
                alt="SRCL"
                width={1165}
                height={358}
                className="h-14 w-auto"
              />
            </Link>

            <div className="space-y-2">
              <p className="font-title-lg text-inverse-on-surface leading-snug max-w-[22ch]">
                Sustainable Research and Consultancy Ltd.
              </p>
              <p className="font-body-md text-inverse-on-surface/55">
                {CONTACT.tagline}
              </p>
            </div>

            <a
              href={`mailto:${CONTACT.email}`}
              className="group inline-flex items-center gap-1.5 font-body-sm text-primary-fixed-dim hover:text-primary-fixed transition-colors w-fit"
            >
              {CONTACT.email}
              <span className="opacity-50 group-hover:opacity-100 transition-opacity">
                ↗
              </span>
            </a>

            <p className="font-data-label text-inverse-on-surface/35 text-[11px]">
              {CONTACT.founded}
            </p>
          </div>

          <FooterCol title={navigateLabel} items={navLinks} />
          <FooterCol title={expertiseLabel} items={expertiseLinks} />
          <FooterCol title={impactLabel} items={impactLinks} />
          <FooterCol
            title={sistersLabel}
            items={SISTERS.map((s) => ({
              label: s.name,
              href: `/${lang}#sisters`,
            }))}
          />
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-inverse-on-surface/10 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-data-label text-inverse-on-surface/35">
            {copyright}
            <span className="text-inverse-on-surface/20" aria-hidden>
              {" "}
              ·{" "}
            </span>
            <a
              href="https://mollahsit.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-inverse-on-surface/25 hover:text-inverse-on-surface/60 transition-colors"
            >
              Developed by Mollahs IT
            </a>
            {" x "}
            <a
              href="https://www.tasksace.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-inverse-on-surface/25 hover:text-inverse-on-surface/60 transition-colors"
            >
              Tasksace
            </a>
          </p>
          <div className="flex flex-wrap items-center gap-4 font-data-label text-inverse-on-surface/45">
            <a
              href={`mailto:${CONTACT.email}`}
              className="hover:text-inverse-on-surface/80 transition-colors"
            >
              {CONTACT.email}
            </a>
            <span className="text-inverse-on-surface/20" aria-hidden>
              ·
            </span>
            <a
              href={`tel:${CONTACT.phone.replace(/\s/g, "")}`}
              className="hover:text-inverse-on-surface/80 transition-colors"
            >
              {CONTACT.phone}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

interface FooterColProps {
  title: string;
  items: readonly { label: string; href: string }[];
}

function FooterCol({ title, items }: FooterColProps) {
  return (
    <div>
      <h3 className="font-label-caps text-inverse-on-surface/55">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item) => (
          <li key={`${item.label}-${item.href}`}>
            <Link
              href={item.href}
              className="font-body-sm text-inverse-on-surface/70 transition-colors hover:text-inverse-on-surface"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
