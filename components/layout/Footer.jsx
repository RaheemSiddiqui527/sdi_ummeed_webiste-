import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import { ORGANIZATION } from "@/lib/data/siteContent";

const SOCIAL_ICONS = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
  YouTube: Youtube,
};

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-surface-border bg-navy text-slate-200">
      <div className="container-page py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link
              href="/"
              className="inline-flex items-center gap-3 rounded-xl bg-white px-3.5 py-2.5 shadow-sm"
            >
              <Image
                src="/images/sdi-emblem.png"
                alt=""
                width={240}
                height={254}
                quality={100}
                unoptimized
                className="h-11 w-auto shrink-0 object-contain"
              />
              <div className="flex flex-col">
                <span className="text-lg font-extrabold leading-none tracking-tight text-navy">
                  SDI UMMEED
                </span>
                <span className="mt-1 text-[11px] font-medium tracking-wide text-ink-muted">
                  Education | Career | Healthcare
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-200/90">
              {ORGANIZATION.shortDescription}
            </p>
            <p className="text-xs font-medium text-gold">
              {ORGANIZATION.recognition}
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Our Domains", href: "/domains" },
                { label: "Events", href: "/events" },
                { label: "Resources", href: "/resources" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-slate-200 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider text-gold">
              Domains &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/domains#education" className="text-slate-200 transition-colors hover:text-white">
                  Education
                </Link>
              </li>
              <li>
                <Link href="/domains#career" className="text-slate-200 transition-colors hover:text-white">
                  Career &amp; Professional Growth
                </Link>
              </li>
              <li>
                <Link href="/domains#healthcare" className="text-slate-200 transition-colors hover:text-white">
                  Healthcare
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="text-slate-200 transition-colors hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-200 transition-colors hover:text-white">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold">
              Contact Us
            </h3>
            <ul className="space-y-3 text-sm text-slate-200">
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={`mailto:${ORGANIZATION.email}`}
                  className="break-all transition-colors hover:text-white"
                >
                  {ORGANIZATION.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <a
                  href={ORGANIZATION.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {ORGANIZATION.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <address className="not-italic leading-relaxed">
                  {ORGANIZATION.addressLines.map((line, i) => (
                    <span key={i} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </li>
            </ul>

            <div className="flex items-center gap-3 pt-2">
              {ORGANIZATION.socials.map((item) => {
                const Icon = SOCIAL_ICONS[item.label];
                return (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`SDI Ummeed on ${item.label}`}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition-colors hover:bg-emerald-brand"
                  >
                    {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-slate-300 sm:flex-row">
          <p>
            &copy; {year} {ORGANIZATION.legalName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
