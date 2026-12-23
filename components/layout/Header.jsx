"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";
import { RegistrationModal } from "@/components/sections/RegistrationModal";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Our Domains", href: "/domains" },
  { label: "Events", href: "/events" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [registrationOpen, setRegistrationOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onOpenReg = () => setRegistrationOpen(true);
    window.addEventListener("sdi:open-registration", onOpenReg);
    return () => window.removeEventListener("sdi:open-registration", onOpenReg);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-200",
          scrolled
            ? "border-surface-border bg-white/95 shadow-soft backdrop-blur-md"
            : "border-surface-border/70 bg-white"
        )}
      >
        <div className="container-page">
          <div className="flex h-16 items-center justify-between gap-4 sm:h-[76px]">
            <Link
              href="/"
              className="flex shrink-0 items-center gap-2.5 focus-visible:rounded-md sm:gap-3"
              aria-label="SDI Ummeed — Education, Career, Healthcare"
            >
              <Image
                src="/images/sdi-emblem.png"
                alt=""
                width={240}
                height={254}
                quality={100}
                unoptimized
                priority
                className="h-10 w-auto shrink-0 object-contain sm:h-12"
              />
              <div className="flex flex-col">
                <span className="text-base font-extrabold leading-none tracking-tight text-navy sm:text-xl">
                  SDI UMMEED
                </span>
                <span className="mt-1 text-[10px] font-medium tracking-wide text-ink-muted sm:text-xs">
                  Education | Career | Healthcare
                </span>
              </div>
            </Link>

            <nav
              aria-label="Primary Navigation"
              className="hidden items-center gap-2 lg:flex xl:gap-3"
            >
              {NAV_LINKS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "relative whitespace-nowrap rounded-lg px-4 py-2 text-sm transition-colors",
                      active
                        ? "font-semibold text-navy"
                        : "font-medium text-ink-muted hover:bg-surface-paper hover:text-navy"
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="header-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-lg bg-navy-soft"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5">
              <Button
                size="sm"
                variant="green"
                onClick={() => setRegistrationOpen(true)}
                className="hidden sm:inline-flex"
              >
                Register
              </Button>
              <Button
                size="sm"
                variant="green"
                onClick={() => setRegistrationOpen(true)}
                className="sm:hidden"
              >
                Register
              </Button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-navigation"
                aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border text-navy transition-colors hover:bg-surface-paper lg:hidden"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              id="mobile-navigation"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-surface-border bg-white lg:hidden"
            >
              <div className="container-page flex flex-col gap-1 py-4">
                {NAV_LINKS.map((item) => {
                  const active =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(item.href);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "rounded-lg px-3 py-2.5 text-base transition-colors",
                        active
                          ? "bg-navy-soft font-semibold text-navy"
                          : "font-medium text-ink-muted hover:bg-surface-paper hover:text-navy"
                      )}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <RegistrationModal
        isOpen={registrationOpen}
        onClose={() => setRegistrationOpen(false)}
      />
    </>
  );
}
