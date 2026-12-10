"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const BOOKING_URL = "https://snblendz.setmore.com/";

// Desktop links (unchanged)
const navLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/#service-menu" },
  { name: "Location", href: "/#location" },
];

// Mobile menu links
// NOTE: "/#gallery" is a guess. Change it to match the id of your gallery section.
const mobileLinks = [
  { name: "About", href: "/about" },
  { name: "Services", href: "/#service-menu" },
  { name: "Gallery", href: "/#gallery" },
  { name: "Location", href: "/#location" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);
  const firstLinkRef = useRef(null);

  const closeMenu = () => setOpen(false);

  // Escape to close, lock body scroll, close if resized to desktop
  useEffect(() => {
    if (!open) return;

    const onKey = (e) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };

    const mq = window.matchMedia("(min-width: 768px)");
    const onResize = () => mq.matches && setOpen(false);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);

    // Move focus into the menu once it's visible
    const t = setTimeout(() => firstLinkRef.current?.focus(), 150);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
      clearTimeout(t);
    };
  }, [open]);

  return (
    <>
      <nav className="fixed left-0 top-0 z-[9999] w-full border-b border-white/[0.07] bg-black/30 px-6 py-3 text-white backdrop-blur-xl md:px-10 lg:px-14 lg:py-3 xl:px-20">

        <div className="relative flex w-full items-center justify-between">

          {/* LEFT - LOGO */}

          <Link
            href="/"
            aria-label="SNBLENDZ Home"
            onClick={closeMenu}
            className="relative z-10 shrink-0 transition-opacity duration-300 hover:opacity-75"
          >
            <Image
              src="/logo/LogoText.png"
              alt="SNBLENDZ"
              width={400}
              height={100}
              priority
              className="h-auto w-[135px] md:w-[150px] lg:w-[165px] xl:w-[175px]"
            />
          </Link>

          {/* CENTRE - DESKTOP NAVIGATION */}

          <div className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center md:flex md:gap-8 lg:gap-11 xl:gap-14">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative py-2 text-[10px] font-medium uppercase tracking-[0.3em] text-white/55 transition-colors duration-300 hover:text-white lg:text-[11px]"
              >
                {link.name}

                <span className="absolute inset-x-0 bottom-0 h-px origin-center scale-x-0 bg-white/60 transition-transform duration-300 group-hover:scale-x-100" />

              </Link>
            ))}

          </div>

          {/* RIGHT - BOOK BUTTON (desktop only) */}

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Book an appointment with SNBLENDZ"
            className="relative z-10 hidden border border-white/30 bg-white/[0.03] px-5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.3em] text-white/85 transition-all duration-300 hover:border-white hover:bg-white hover:text-black md:block md:px-6 lg:text-[10px]"
          >
            Book
          </a>

          {/* RIGHT - MENU BUTTON (mobile only): 3 lines, turns into an X */}

          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative z-10 -mr-2 flex h-10 w-10 items-center justify-center md:hidden"
          >
            <span className="relative block h-[11px] w-6">
              <span
                className={`absolute left-0 h-px w-6 bg-white transition-all duration-300 ${
                  open ? "top-[5px] rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-[5px] h-px w-6 bg-white transition-opacity duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-6 bg-white transition-all duration-300 ${
                  open ? "top-[5px] -rotate-45" : "top-[10px]"
                }`}
              />
            </span>
          </button>

        </div>

      </nav>

      {/* MOBILE MENU OVERLAY
          Sits outside <nav> on purpose: the nav's backdrop-blur would otherwise
          trap this fixed overlay inside the nav bar's box. */}

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`fixed inset-0 z-[9998] flex flex-col bg-black/95 text-white backdrop-blur-xl transition-[opacity,visibility] duration-300 ease-out md:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col items-center justify-center gap-9 px-6 pt-16"
        >
          {mobileLinks.map((link, i) => (
            <Link
              key={link.name}
              ref={i === 0 ? firstLinkRef : undefined}
              href={link.href}
              onClick={closeMenu}
              style={{ transitionDelay: open ? `${100 + i * 60}ms` : "0ms" }}
              className={`text-sm font-medium uppercase tracking-[0.4em] text-white/70 transition-all duration-500 hover:text-white ${
                open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              {link.name}
            </Link>
          ))}

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMenu}
            aria-label="Book an appointment with SNBLENDZ (opens in a new tab)"
            style={{ transitionDelay: open ? `${100 + mobileLinks.length * 60}ms` : "0ms" }}
            className={`mt-4 border border-white/40 px-10 py-3.5 text-[11px] font-semibold uppercase tracking-[0.35em] text-white transition-all duration-500 hover:bg-white hover:text-black ${
              open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
            }`}
          >
            Book
          </a>
        </nav>

        <p className="pb-10 text-center text-[9px] uppercase tracking-[0.4em] text-white/30">
          Brisbane
        </p>
      </div>
    </>
  );
}
