"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig, telLink } from "@/lib/site-config";
import { trackEvent } from "@/lib/analytics";
import SocialLinks from "@/components/shared/SocialLinks";
import { PhoneIcon } from "@/components/shared/icons";
import type { SiteSettings } from "@/lib/types";

// All 16 public disease categories, direct from the header — previously
// "Treatments" only linked to the homepage's #conditions grid, so
// reaching any specific category from elsewhere on the site took 3+
// clicks (home → scroll/click category card → sub-page). One click now,
// from any page. Sexual Health is deliberately excluded here too (see
// app/[slug]/page.tsx's "quiet placement" comment) — same reasoning:
// no main-nav exposure, reachable only via its one required link from
// Men's Health.
const treatmentLinks = [
  { label: "Skin Diseases", href: "/skin-diseases" },
  { label: "Autoimmune Diseases", href: "/autoimmune-diseases" },
  { label: "Cancer Support", href: "/cancer" },
  { label: "Kidney Disease", href: "/renal-diseases" },
  { label: "Genetic Diseases", href: "/genetic-diseases" },
  { label: "Autism & Child Development", href: "/autism" },
  { label: "Nervous System Disorders", href: "/nervous-system-disease" },
  { label: "Children's Health", href: "/childrens-health" },
  { label: "Women's Health", href: "/womens-health" },
  { label: "Men's Health", href: "/mens-health" },
  { label: "Respiratory Diseases", href: "/respiratory-diseases" },
  { label: "Digestive Diseases", href: "/digestive-diseases" },
  { label: "Hormonal Disorders", href: "/hormonal-diseases" },
  { label: "Mental Health", href: "/mental-health" },
  { label: "Joint & Bone Diseases", href: "/joint-bone-diseases" },
  { label: "Cardiac Support", href: "/heart-cardiac-support" },
];

const homeLink = { label: "Home", href: "/" };

const primaryLinks = [
  { label: "About Us", href: "/about" },
  { label: "Our Doctors", href: "/our-doctors" },
];

const locationLinks = [
  { label: "Main Branch — Bajaj Nagar", href: "/homeopathy-doctor-jaipur" },
  { label: "Jagatpura Branch", href: "/homeopathy-clinic-jagatpura-jaipur" },
];

// The major cities from lib/data/cities.ts (isMajor: true), alphabetised
// for quick scanning — direct one-click header access instead of having
// to open /cities and scroll past the "also serving" lists. Kept in sync
// manually with lib/data/cities.ts's isMajor flags since that file has no
// "use client" boundary this component could import from directly.
const cityLinks = [
  { label: "Ahmedabad", href: "/cities/ahmedabad" },
  { label: "Amritsar", href: "/cities/amritsar" },
  { label: "Bangalore", href: "/cities/bangalore" },
  { label: "Chandigarh", href: "/cities/chandigarh" },
  { label: "Chennai", href: "/cities/chennai" },
  { label: "Dehradun", href: "/cities/dehradun" },
  { label: "Delhi", href: "/cities/delhi" },
  { label: "Gurugram", href: "/cities/gurugram" },
  { label: "Guwahati", href: "/cities/guwahati" },
  { label: "Hyderabad", href: "/cities/hyderabad" },
  { label: "Indore", href: "/cities/indore" },
  { label: "Jodhpur", href: "/cities/jodhpur" },
  { label: "Kochi", href: "/cities/kochi" },
  { label: "Kolkata", href: "/cities/kolkata" },
  { label: "Lucknow", href: "/cities/lucknow" },
  { label: "Mumbai", href: "/cities/mumbai" },
  { label: "Patna", href: "/cities/patna" },
  { label: "Pune", href: "/cities/pune" },
  { label: "Shimla", href: "/cities/shimla" },
  { label: "Surat", href: "/cities/surat" },
  { label: "Udaipur", href: "/cities/udaipur" },
  { label: "All Cities We Serve →", href: "/cities" },
];

const resourceLinks = [
  { label: "Root Cause Assessment", href: "/root-cause-assessment" },
  { label: "Diet & Lifestyle Guide", href: "/diet-lifestyle-guide" },
  { label: "Blog", href: "/blog" },
  { label: "Patient Stories", href: "/patient-stories" },
  { label: "FAQ", href: "/faq" },
  { label: "Homeopathy FAQ (50 Q&A)", href: "/homeopathy-faq" },
  { label: "Online Consultation", href: "/online-consultation" },
  { label: "International Patients", href: "/international-patients" },
  { label: "Medicine Shipping", href: "/medicine-shipping" },
  // Everything the footer's legalLinks has, minus Sexual Health — Dr
  // Anavil confirmed (chat, 2026-09-21) that one stays footer-only, per
  // the original "quiet placement" clinical-discretion decision. Folded
  // into Resources rather than its own top-level dropdown so the header
  // doesn't overflow at 1280px with two more triggers added.
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms of Use", href: "/terms-of-use" },
  { label: "Medical Disclaimer", href: "/medical-disclaimer" },
];

const trailingLinks = [
  { label: "Appointment", href: "/appointment" },
  { label: "Contact", href: "/contact" },
];

// Everything above, flattened, for the mobile panel — same destinations
// as the desktop bar, just grouped as a single scrollable list instead
// of hover dropdowns (which don't work well with touch).
const mobileGroups = [
  { heading: "Explore", links: [homeLink, ...primaryLinks, ...trailingLinks] },
  { heading: "Treatments", links: treatmentLinks },
  { heading: "Locations", links: locationLinks },
  { heading: "Cities", links: cityLinks },
  { heading: "Resources", links: resourceLinks },
];

function NavDropdown({ label, links }: { label: string; links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-1 whitespace-nowrap text-[15px] font-medium text-cream/70 transition-colors hover:text-amber-light"
      >
        {label}
        <span aria-hidden className={`text-[10px] transition-transform ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      {/* Always in the server HTML (SEO-001 / MI-022) so crawlers see every
          link; display:none until opened, so it stays out of the tab order
          and the accessibility tree exactly as before. */}
      <div
        className={`${open ? "" : "hidden "}absolute left-0 top-full mt-3 min-w-[220px] rounded-sm border border-amber/20 bg-navy py-2 shadow-lg`}
      >
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className="block px-4 py-2 text-sm text-cream/70 hover:bg-black/20 hover:text-amber-light"
          >
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

function NavMegaMenu({ label, links }: { label: string; links: { label: string; href: string }[] }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onEscape(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="flex items-center gap-1 whitespace-nowrap text-[15px] font-medium text-cream/70 transition-colors hover:text-amber-light"
      >
        {label}
        <span aria-hidden className={`text-[10px] transition-transform ${open ? "rotate-180" : ""}`}>
          ▾
        </span>
      </button>
      {/* Same as NavDropdown: rendered always, hidden until opened. */}
      <div
        className={`${open ? "" : "hidden "}absolute left-1/2 top-full mt-3 w-[560px] -translate-x-1/2 rounded-sm border border-amber/20 bg-navy p-4 shadow-lg`}
      >
        <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block rounded-sm px-3 py-2 text-sm text-cream/70 hover:bg-black/20 hover:text-amber-light"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Header({ settings }: { settings: SiteSettings }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const [lastPathname, setLastPathname] = useState(pathname);

  // Close the mobile menu on navigation. Adjusted during render (React's
  // recommended pattern for state derived from a changing prop) rather
  // than in an effect, so it can't cause an extra render-then-fix flash.
  if (pathname !== lastPathname) {
    setLastPathname(pathname);
    setMobileOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 bg-navy print:hidden">
      {/*
        Clinic hours + click-to-call phone visible on every page — GIOS_P4
        GEO Layer 2 EXP-11 (contact info must be visible site-wide) and the
        sitemap doc's recommended "Option A" static bar, judged the better
        fit for the classical/premium positioning over a scrolling ticker.
      */}
      <div className="hidden items-center justify-between gap-4 border-b border-amber/20 bg-navy px-5 py-1.5 text-[11px] text-cream/60 md:flex">
        <span>
          {siteConfig.hours.weekday} · {siteConfig.hours.sunday}
        </span>
        <div className="flex items-center gap-4">
          <a
            href={telLink()}
            onClick={() => trackEvent("phone_click", { click_source: "header" })}
            className="flex items-center gap-1.5 font-semibold text-amber-light hover:text-amber"
          >
            <PhoneIcon className="h-3.5 w-3.5" /> {siteConfig.phone.display}
          </a>
          <SocialLinks settings={settings} iconClassName="h-4 w-4" />
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">
        <Link href="/" className="flex shrink-0 flex-col items-center gap-1">
          {/*
            The logo's own wordmark is dark navy (near-identical to this
            header's background), so it needs a light backing to actually
            be visible — the logo artwork itself is untouched, just given a
            proper card to sit on instead of floating directly on navy.
          */}
          <span className="rounded-md bg-cream-bg px-2.5 py-1.5">
            <Image
              src="/logo-full.png"
              alt={siteConfig.name}
              width={109}
              height={96}
              priority
              sizes="109px"
              className="h-11 w-auto md:h-12"
            />
          </span>
          <span className="text-[10px] tracking-[0.2em] text-amber-light/80 uppercase">
            Jaipur · Since {siteConfig.foundingYear}
          </span>
        </Link>

        <nav className="hidden items-center gap-6 xl:flex">
          <Link
            href={homeLink.href}
            className="whitespace-nowrap text-[15px] font-medium text-cream/70 transition-colors hover:text-amber-light"
          >
            {homeLink.label}
          </Link>
          <NavMegaMenu label="Treatments" links={treatmentLinks} />
          {primaryLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[15px] font-medium text-cream/70 transition-colors hover:text-amber-light"
            >
              {link.label}
            </Link>
          ))}
          <NavDropdown label="Locations" links={locationLinks} />
          <NavMegaMenu label="Cities" links={cityLinks} />
          <NavDropdown label="Resources" links={resourceLinks} />
          {trailingLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[15px] font-medium text-cream/70 transition-colors hover:text-amber-light"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <Link
            href="/appointment"
            onClick={() => trackEvent("book_click", { entry_point: "header" })}
            className="hidden shrink-0 rounded-sm bg-amber px-4 py-2 text-xs font-bold uppercase tracking-wide text-navy transition-opacity hover:opacity-90 sm:block"
          >
            Book Consultation
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 shrink-0 flex-col items-center justify-center gap-1.5 rounded-sm border border-amber/30 xl:hidden"
          >
            <span
              aria-hidden
              className={`block h-0.5 w-5 bg-cream transition-transform ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              aria-hidden
              className={`block h-0.5 w-5 bg-cream transition-opacity ${mobileOpen ? "opacity-0" : ""}`}
            />
            <span
              aria-hidden
              className={`block h-0.5 w-5 bg-cream transition-transform ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {/*
        Mobile panel is always in the server HTML too (SEO-001), hidden with
        display:none until the menu button opens it. Group titles are <p>
        rather than <h3> so five hidden headings don't land in every page's
        heading outline ahead of its H1; each list is labelled by its title
        for screen readers instead.
      */}
      <div
        className={`${mobileOpen ? "" : "hidden "}max-h-[calc(100vh-64px)] overflow-y-auto border-t border-amber/20 bg-navy xl:hidden`}
      >
        <nav aria-label="Mobile menu" className="mx-auto max-w-6xl px-5 pb-24 pt-6">
          {mobileGroups.map((group) => (
            <div key={group.heading} className="mb-6">
              <p
                id={`mobile-nav-${group.heading.toLowerCase()}`}
                className="mb-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-light/80"
              >
                {group.heading}
              </p>
              <ul aria-labelledby={`mobile-nav-${group.heading.toLowerCase()}`} className="space-y-1">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="block rounded-sm px-2 py-2.5 text-[15px] text-cream/85 hover:bg-black/20 hover:text-amber-light"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="mt-2 flex flex-col gap-3 border-t border-amber/20 pt-5">
            <span className="text-xs text-cream/60">
              {siteConfig.hours.weekday}
              <br />
              {siteConfig.hours.sunday}
            </span>
            <a
              href={telLink()}
              onClick={() => trackEvent("phone_click", { click_source: "mobile_menu" })}
              className="flex min-h-11 items-center gap-1.5 font-semibold text-amber-light"
            >
              <PhoneIcon className="h-4 w-4" /> {siteConfig.phone.display}
            </a>
            <Link
              href="/appointment"
              onClick={() => trackEvent("book_click", { entry_point: "mobile_menu" })}
              className="rounded-sm bg-amber px-4 py-3 text-center text-sm font-bold uppercase tracking-wide text-navy"
            >
              Book Consultation
            </Link>
            <SocialLinks settings={settings} />
          </div>
        </nav>
      </div>
    </header>
  );
}
