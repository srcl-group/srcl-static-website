"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { MegaPanel } from "./MegaPanel";
import type { NavItem } from "./nav-types";

interface SiteHeaderProps {
  navTree: readonly NavItem[];
  contactHref: string;
  contactLabel: string;
  lang: string;
}

const CLOSE_DELAY = 140;

function LanguageSwitcher({ lang }: { lang: string }) {
  const pathname = usePathname();
  const enPath = pathname.replace(/^\/(en|bn)/, "/en");
  const bnPath = pathname.replace(/^\/(en|bn)/, "/bn");

  const cls = (active: boolean) =>
    `px-2.5 py-1 font-label-caps text-[11px] leading-none transition-colors ${
      active
        ? "bg-canopy-gradient text-on-primary"
        : "text-on-surface-variant hover:text-primary"
    }`;

  return (
    <div className="hidden items-center border border-outline-variant/60 p-0.5 lg:flex">
      <Link href={enPath} aria-label="Switch to English" className={cls(lang === "en")}>
        EN
      </Link>
      <Link href={bnPath} aria-label="Switch to Bangla" className={cls(lang === "bn")}>
        বাংলা
      </Link>
    </div>
  );
}

export function SiteHeader({ navTree, contactHref, contactLabel, lang }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 8));
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const isActive = (href: string) =>
    href === `/${lang}` ? pathname === `/${lang}` : pathname.startsWith(href);

  const activeItem = navTree.find((i) => i.href === activeMenu && i.children);

  // ── Desktop mega-menu open/close intent ──
  const clearCloseTimer = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };
  const openMenu = (href: string) => {
    clearCloseTimer();
    setActiveMenu(href);
  };
  const scheduleClose = () => {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setActiveMenu(null), CLOSE_DELAY);
  };
  useEffect(() => clearCloseTimer, []);

  // Close the mega menu on route change and on Escape.
  useEffect(() => setActiveMenu(null), [pathname]);
  useEffect(() => {
    if (!activeMenu) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveMenu(null);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeMenu]);

  // Lock body scroll only for the mobile drawer.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const closeMobile = () => {
    setOpen(false);
    setExpanded(null);
  };

  const otherLang = lang === "en" ? "bn" : "en";
  const altPath = pathname.replace(`/${lang}`, `/${otherLang}`);

  return (
    <header
      ref={headerRef}
      onMouseLeave={scheduleClose}
      onBlur={(e) => {
        if (!headerRef.current?.contains(e.relatedTarget as Node)) setActiveMenu(null);
      }}
      className={`fixed inset-x-0 top-0 z-50 border-b bg-surface transition-[box-shadow,border-color] duration-300 ${
        scrolled || activeMenu
          ? "border-outline-variant/60 shadow-[0_10px_40px_-24px_rgba(12,31,23,0.55)]"
          : "border-outline-variant/40 shadow-none"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className={`container-canopy flex items-center justify-between transition-[height] duration-300 ${
          scrolled ? "h-24" : "h-28"
        }`}
      >
        <Link href={`/${lang}`} className="flex shrink-0 items-center" aria-label="SRCL home">
          <Image
            src="/assets/brand/srcl-main-logo.webp"
            alt="SRCL"
            width={1220}
            height={394}
            sizes="180px"
            className="h-14 w-auto shrink-0"
            priority
          />
        </Link>

        <ul className="hidden items-center gap-5 xl:gap-7 lg:flex">
          {navTree.map((item) => {
            const itemActive = isActive(item.href);
            const isOpen = activeMenu === item.href;
            if (!item.children) {
              return (
                <li key={item.href} onMouseEnter={() => setActiveMenu(null)}>
                  <Link
                    href={item.href}
                    aria-current={itemActive ? "page" : undefined}
                    className={`group relative inline-flex items-center font-nav-link transition-colors hover:text-primary ${
                      itemActive ? "text-primary" : "text-on-surface-variant"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute -bottom-1.5 left-0 h-0.5 w-full origin-left bg-canopy-gradient transition-transform duration-300 ease-out ${
                        itemActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </li>
              );
            }
            return (
              <li key={item.href} onMouseEnter={() => openMenu(item.href)}>
                <span className="flex items-center gap-1">
                  <Link
                    href={item.href}
                    aria-current={itemActive ? "page" : undefined}
                    className={`group relative inline-flex items-center font-nav-link transition-colors hover:text-primary ${
                      itemActive || isOpen ? "text-primary" : "text-on-surface-variant"
                    }`}
                  >
                    {item.label}
                    <span
                      aria-hidden
                      className={`pointer-events-none absolute -bottom-1.5 left-0 h-0.5 w-full origin-left bg-canopy-gradient transition-transform duration-300 ease-out ${
                        itemActive || isOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                  <button
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={isOpen}
                    aria-label={`${item.label} menu`}
                    onClick={() => setActiveMenu(isOpen ? null : item.href)}
                    onFocus={() => openMenu(item.href)}
                    className={`grid size-5 place-items-center transition-colors hover:text-primary ${
                      itemActive || isOpen ? "text-primary" : "text-on-surface-variant"
                    }`}
                  >
                    <ChevronDown
                      className={`size-3.5 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                      aria-hidden
                    />
                  </button>
                </span>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <LanguageSwitcher lang={lang} />
          <Link
            href={contactHref}
            className="hidden items-center gap-2 whitespace-nowrap bg-canopy-gradient px-4 py-2.5 font-label-caps text-on-primary transition-transform duration-300 hover:-translate-y-0.5 sm:inline-flex"
          >
            {contactLabel}
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="inline-flex size-11 items-center justify-center text-on-surface lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </nav>

      {/* Desktop mega-menu panel (full width, docked under the bar) */}
      <AnimatePresence>
        {activeItem && (
          <motion.div
            key={activeItem.href}
            role="region"
            aria-label={activeItem.label}
            onMouseEnter={clearCloseTimer}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="hidden border-t border-outline-variant/50 bg-surface-bright/98 backdrop-blur-md lg:block"
          >
            <MegaPanel item={activeItem} onNavigate={() => setActiveMenu(null)} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="container-canopy max-h-[calc(100dvh-7rem)] overflow-y-auto lg:hidden"
          >
            <ul className="flex flex-col gap-1 pb-6 pt-2">
              {navTree.map((item) =>
                item.children ? (
                  <li key={item.href}>
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        onClick={closeMobile}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className={`block grow px-2 py-3 font-title-lg font-bold transition-colors hover:text-primary ${
                          isActive(item.href) ? "text-primary" : "text-on-surface"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setExpanded((e) => (e === item.href ? null : item.href))
                        }
                        aria-label={`${item.label} submenu`}
                        aria-expanded={expanded === item.href}
                        className="grid size-11 shrink-0 place-items-center text-on-surface-variant"
                      >
                        <ChevronDown
                          className={`size-5 transition-transform duration-200 ${
                            expanded === item.href ? "rotate-180" : ""
                          }`}
                          aria-hidden
                        />
                      </button>
                    </div>
                    <AnimatePresence initial={false}>
                      {expanded === item.href && (
                        <motion.ul
                          initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          animate={
                            reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }
                          }
                          exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden border-l border-outline-variant/40 pl-3 ml-3"
                        >
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link
                                href={child.href}
                                onClick={closeMobile}
                                className="block px-2 py-2.5 font-body-md text-on-surface-variant transition-colors hover:text-primary"
                              >
                                {child.label}
                              </Link>
                            </li>
                          ))}
                          {item.viewAll && (
                            <li>
                              <Link
                                href={item.viewAll.href}
                                onClick={closeMobile}
                                className="block px-2 py-2.5 font-label-caps text-primary"
                              >
                                {item.viewAll.label}
                              </Link>
                            </li>
                          )}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={closeMobile}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={`block px-2 py-3 font-title-lg font-bold transition-colors hover:text-primary ${
                        isActive(item.href) ? "text-primary" : "text-on-surface"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
              <li>
                <Link
                  href={altPath}
                  onClick={closeMobile}
                  className="block px-2 py-3 font-title-lg text-on-surface-variant transition-colors hover:text-primary"
                >
                  {lang === "en" ? "বাংলায় দেখুন" : "View in English"}
                </Link>
              </li>
              <li className="mt-3">
                <Link
                  href={contactHref}
                  onClick={closeMobile}
                  className="inline-flex items-center gap-2 bg-canopy-gradient px-5 py-3 font-label-caps text-on-primary"
                >
                  {contactLabel}
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
