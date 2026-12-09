
"use client";

import { useEffect, useState } from "react";
import {
  MapPin,
  ArrowUpRight,
  LockKeyhole,
} from "lucide-react";

/* =========================================================
   SNBLENDZ - LOCATION
========================================================= */

const MOBILE_MAP_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=152.950%2C-27.612%2C152.992%2C-27.571&layer=mapnik";

const DESKTOP_MAP_URL =
  "https://www.openstreetmap.org/export/embed.html?bbox=152.945%2C-27.620%2C153.000%2C-27.570&layer=mapnik";

const VIEW_MAP_URL =
  "https://www.google.com/maps/search/?api=1&query=Inala%2C%20QLD%204077%2C%20Australia";

const BOOKING_URL = "https://snblendz.setmore.com/";

/* =========================================================
   MOBILE LOCATION

   Existing iPhone design retained.
========================================================= */

function MobileLocation({ showMap }) {
  return (
    <div className="relative lg:hidden">

      {/* MOBILE BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(
              180deg,
              #080808 0%,
              rgba(8,8,8,0) 18%,
              rgba(8,8,8,0) 78%,
              #080808 100%
            ),

            radial-gradient(
              ellipse 115% 55% at 100% 12%,
              #232323 0%,
              #151515 32%,
              #0c0c0c 65%,
              #080808 90%
            )
          `,
        }}
      />

      {/* MOBILE CONTENT */}

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-6 pt-6 min-[390px]:px-6 sm:px-8 sm:pt-8">

        {/* SECTION HEADING */}

        <div className="mb-7">

          <div className="flex items-center gap-3">

            <span className="h-px w-6 bg-white/45" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#bbbbbb]">
              The Location
            </p>

          </div>

          <div className="mt-6 flex flex-col gap-5">

            <h2
              id="location-heading-mobile"
              className="text-[clamp(36px,10.5vw,58px)] font-semibold leading-[1.02] tracking-[-0.06em]"
            >

              <span
                className="block"
                style={{ color: "#f5f5f5" }}
              >
                Find me in
              </span>

              <span
                className="block"
                style={{ color: "#999999" }}
              >
                Inala.
              </span>

            </h2>

            <p className="max-w-[380px] text-[13px] font-normal leading-[1.8] text-[#aaaaaa] min-[390px]:text-[14px]">

              Based in Inala, Brisbane. I operate
              independently from a private home studio,
              offering appointments in a relaxed,
              one-on-one environment.

            </p>

          </div>

        </div>

        {/* =================================================
            MOBILE MAP
        ================================================== */}

        <div className="relative isolate h-[490px] w-full overflow-hidden rounded-[18px] border border-white/[0.13] bg-[#151515] sm:h-[530px]">

          {showMap && (
            <iframe
              title="General map of Inala, Brisbane"
              src={MOBILE_MAP_URL}
              loading="lazy"
              referrerPolicy="no-referrer"
              tabIndex={-1}
              className="pointer-events-none absolute inset-0 h-full w-full border-0"
              style={{
                filter:
                  "grayscale(1) invert(0.91) hue-rotate(180deg) brightness(0.76) contrast(1.18)",
              }}
            />
          )}

          {/* MOBILE MAP VIGNETTE */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: `
                linear-gradient(
                  180deg,
                  rgba(0,0,0,0.30) 0%,
                  transparent 27%,
                  rgba(0,0,0,0.08) 50%,
                  rgba(0,0,0,0.56) 100%
                ),

                linear-gradient(
                  90deg,
                  rgba(0,0,0,0.20),
                  transparent 38%,
                  rgba(0,0,0,0.12)
                )
              `,
            }}
          />

          {/* MOBILE MAP HEADER */}

          <div className="absolute inset-x-0 top-0 z-20 flex h-[66px] items-center justify-between border-b border-white/15 bg-[#0b0b0b]/95 px-5 backdrop-blur-xl sm:px-8">

            <div className="flex items-center gap-3">

              <span className="h-px w-6 bg-white/50" />

              <p className="text-[17px] font-bold uppercase tracking-[-0.035em] text-white sm:text-[21px]">
                INALA
              </p>

            </div>

            <span className="text-[9px] font-semibold uppercase tracking-[0.2em] text-white/50">
              Brisbane, QLD
            </span>

          </div>

          {/* MOBILE APPROXIMATE LOCATION */}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[40%] z-10 flex h-[195px] w-[195px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/50 bg-white/[0.07] shadow-[0_0_0_14px_rgba(255,255,255,0.035),0_0_65px_rgba(255,255,255,0.15)] sm:h-[255px] sm:w-[255px]"
          >

            <div className="flex h-[65%] w-[65%] flex-col items-center justify-center rounded-full border border-white/25 bg-black/15 text-center">

              <MapPin
                size={23}
                strokeWidth={1.5}
                className="mb-2 text-white"
              />

              <span className="text-[12px] font-bold uppercase tracking-[0.22em] text-white">
                Inala
              </span>

              <span className="mt-1 text-[8px] font-medium uppercase tracking-[0.12em] text-white/75">
                Approximate Area
              </span>

            </div>

          </div>

          {/* MOBILE INFORMATION CARD */}

          <div className="absolute bottom-4 left-4 right-4 z-20 overflow-hidden rounded-[13px] border border-white/20 bg-[#111111]/95 p-5 shadow-[0_12px_45px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-auto sm:w-[390px] sm:p-6">

            <p className="text-[15px] font-bold uppercase tracking-[0.22em] text-white">
              SNBLENDZ
            </p>

            <div className="my-4 h-px w-full bg-white/10" />

            <div className="flex items-start gap-3">

              <MapPin
                size={18}
                strokeWidth={1.6}
                className="mt-0.5 shrink-0 text-white/75"
              />

              <div>

                <p className="text-[16px] font-semibold text-white">
                  Inala, Brisbane
                </p>

                <p className="mt-1 text-[11px] uppercase tracking-[0.15em] text-white/45">
                  Queensland 4077
                </p>

              </div>

            </div>

            {/* PRIVATE STUDIO NOTICE */}

            <div className="mt-4 flex items-start gap-3">

              <LockKeyhole
                size={16}
                strokeWidth={1.6}
                className="mt-0.5 shrink-0 text-white/60"
              />

              <p className="text-[12px] font-light leading-[1.65] text-white/65">

                Private home studio. Exact address
                provided following booking confirmation.

              </p>

            </div>

            {/* MOBILE ACTION BUTTONS */}

            <div className="mt-5 grid grid-cols-2 gap-2.5">

              <a
                href={VIEW_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-2 border border-white/25 px-3 text-[9px] font-semibold uppercase tracking-[0.1em] text-white/80 transition-colors hover:bg-white/10 active:bg-white/10 focus-visible:outline focus-visible:outline-white"
                style={{ touchAction: "manipulation" }}
              >

                View Area

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />

              </a>

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[44px] items-center justify-between gap-2 border border-white/65 bg-white/[0.09] px-3 text-[9px] font-semibold uppercase tracking-[0.1em] text-white transition-colors hover:bg-white/20 active:bg-white/20 focus-visible:outline focus-visible:outline-white"
                style={{ touchAction: "manipulation" }}
              >

                Book Now

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />

              </a>

            </div>

          </div>

        </div>

      </div>

      {/* MOBILE TOP TRANSITION */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10"
        style={{
          background:
            "linear-gradient(to bottom, #080808, transparent)",
        }}
      />

      {/* MOBILE BOTTOM TRANSITION */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-6"
        style={{
          background:
            "linear-gradient(to top, #080808, transparent)",
        }}
      />

    </div>
  );
}

/* =========================================================
   DESKTOP LOCATION

   Premium editorial layout.
   Refined monochrome map.
   Cinematic charcoal gradients.
========================================================= */

function DesktopLocation({ showMap }) {
  return (
    <div className="relative isolate hidden overflow-hidden lg:block">

      {/* =====================================================
          DESKTOP BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(
              180deg,
              #080808 0%,
              rgba(8,8,8,0) 15%,
              rgba(8,8,8,0) 85%,
              #080808 100%
            ),

            radial-gradient(
              ellipse 65% 85% at 90% 18%,
              rgba(95,95,95,0.14) 0%,
              rgba(40,40,40,0.06) 45%,
              transparent 85%
            ),

            linear-gradient(
              135deg,
              transparent 25%,
              rgba(65,65,65,0.03) 45%,
              rgba(100,100,100,0.055) 57%,
              transparent 78%
            ),

            #080808
          `,
        }}
      />

      {/* =====================================================
          MAIN DESKTOP CONTAINER
      ====================================================== */}

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-[clamp(48px,6vw,100px)] pb-10 pt-8 xl:pb-14 xl:pt-12">

        <div className="grid grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] items-center gap-10 xl:grid-cols-[minmax(340px,460px)_minmax(0,1fr)] xl:gap-16">

          {/* =================================================
              LEFT CONTENT
          ================================================== */}

          <div className="relative z-20 min-w-0">

            {/* SECTION LABEL */}

            <div className="flex items-center gap-4">

              <span className="h-px w-10 bg-white/45" />

              <p className="text-[11px] font-semibold uppercase tracking-[0.30em] text-[#bbbbbb]">
                The Location
              </p>

            </div>

            {/* MAIN HEADING */}

            <h2
              id="location-heading-desktop"
              className="mt-7 text-[clamp(48px,5.2vw,88px)] font-semibold leading-[0.98] tracking-[-0.065em]"
            >

              <span
                className="block"
                style={{ color: "#f5f5f5" }}
              >
                Find me in
              </span>

              <span
                className="block"
                style={{
                  color: "#999999",
                  background:
                    "linear-gradient(180deg, #b9b9b9 0%, #8d8d8d 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Inala.
              </span>

            </h2>

            {/* DESCRIPTION */}

            <p className="mt-6 max-w-[390px] text-[14px] leading-[1.9] text-[#b5b5b5] xl:text-[16px]">

              Independent barbering in a private home
              studio. Offering precision cuts and a relaxed,
              one-on-one experience.

            </p>

            {/* SUBTLE DIVIDER */}

            <div
              aria-hidden="true"
              className="my-6 h-px w-full max-w-[390px]"
              style={{
                background:
                  "linear-gradient(to right, rgba(255,255,255,0.22), transparent)",
              }}
            />

            {/* LOCATION DETAILS */}

            <div className="flex items-center gap-3">

              <MapPin
                size={18}
                strokeWidth={1.5}
                className="shrink-0 text-[#bbbbbb]"
              />

              <div>

                <p className="text-[15px] font-medium text-[#eeeeee]">
                  Inala, Brisbane
                </p>

                <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#999999]">
                  Queensland 4077
                </p>

              </div>

            </div>

            {/* PRIVATE ADDRESS NOTICE */}

            <div className="mt-4 flex max-w-[390px] items-start gap-3">

              <LockKeyhole
                size={15}
                strokeWidth={1.5}
                className="mt-0.5 shrink-0 text-[#888888]"
              />

              <p className="text-[12px] leading-[1.7] text-[#999999]">

                Exact studio address provided following
                booking confirmation.

              </p>

            </div>

            {/* =============================================
                DESKTOP ACTIONS
            ============================================== */}

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">

              {/* BOOK NOW */}

              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[49px] items-center justify-between gap-7 border border-white/40 bg-white/[0.07] px-5 text-[10px] font-semibold uppercase tracking-[0.15em] transition-colors duration-300 hover:border-white/80 hover:bg-white/[0.15] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white xl:min-w-[200px]"
              >

                <span style={{ color: "#eeeeee" }}>
                  Book Now
                </span>

                <ArrowUpRight
                  size={17}
                  strokeWidth={1.6}
                  style={{ color: "#eeeeee" }}
                  className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />

              </a>

              {/* VIEW AREA */}

              <a
                href={VIEW_MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[44px] items-center gap-3 text-[10px] font-medium uppercase tracking-[0.15em] text-[#bbbbbb] transition-colors duration-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >

                View Area

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />

              </a>

            </div>

          </div>

          {/* =================================================
              DESKTOP MAP
          ================================================== */}

          <div className="relative z-10 min-w-0">

            {/* SUBTLE MAP BACKGROUND GLOW */}

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-12"
              style={{
                background: `
                  radial-gradient(
                    ellipse at center,
                    rgba(100,100,100,0.075) 0%,
                    transparent 72%
                  )
                `,
              }}
            />

            {/* MAP CONTAINER */}

            <div className="relative isolate h-[440px] overflow-hidden rounded-[20px] border border-white/[0.12] bg-[#151515] shadow-[0_25px_80px_rgba(0,0,0,0.35)] xl:h-[500px] min-[1600px]:h-[530px]">

              {/* =========================================
                  MAP IFRAME
              ========================================== */}

              {showMap && (

                <iframe
                  title="General suburb map of Inala, Brisbane"
                  src={DESKTOP_MAP_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  tabIndex={-1}
                  className="pointer-events-none absolute border-0"
                  style={{
                    width: "112%",
                    height: "112%",
                    top: "-6%",
                    left: "-6%",
                    filter:
                      "grayscale(1) invert(0.96) brightness(0.92) contrast(1.12)",
                  }}
                />

              )}

              {/* =========================================
                  MONOCHROME MAP TINT

                  Reduces harsh contrast while maintaining
                  visible roads and suburb names.
              ========================================== */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `
                    linear-gradient(
                      145deg,
                      rgba(18,18,18,0.32) 0%,
                      rgba(18,18,18,0.08) 45%,
                      rgba(18,18,18,0.20) 100%
                    )
                  `,
                }}
              />

              {/* SOFT EDGE VIGNETTE */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background: `
                    radial-gradient(
                      ellipse at 52% 48%,
                      transparent 30%,
                      rgba(8,8,8,0.12) 65%,
                      rgba(8,8,8,0.60) 100%
                    )
                  `,
                }}
              />

              {/* TOP GRADIENT */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-[100px]"
                style={{
                  background:
                    "linear-gradient(to bottom, rgba(8,8,8,0.55), transparent)",
                }}
              />

              {/* BOTTOM GRADIENT */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[130px]"
                style={{
                  background:
                    "linear-gradient(to top, rgba(8,8,8,0.85), transparent)",
                }}
              />

              {/* =========================================
                  MINIMAL MAP LABEL
              ========================================== */}

              <div className="pointer-events-none absolute left-6 top-6 z-20 flex items-center gap-3">

                <span className="h-px w-6 bg-white/60" />

                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#dddddd]">
                  Inala, Queensland
                </p>

              </div>

              {/* =========================================
                  APPROXIMATE LOCATION INDICATOR
              ========================================== */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2"
              >

                <div className="relative flex h-[140px] w-[140px] items-center justify-center rounded-full border border-white/25 bg-white/[0.035] xl:h-[170px] xl:w-[170px]">

                  {/* OUTER RING */}

                  <div className="absolute inset-[-15px] rounded-full border border-white/10" />

                  {/* INNER RING */}

                  <div className="absolute inset-[18px] rounded-full border border-dashed border-white/30" />

                  {/* CENTER MARKER */}

                  <div className="relative flex flex-col items-center">

                    <div className="flex h-[46px] w-[46px] items-center justify-center rounded-full border border-white/45 bg-[#161616] shadow-[0_0_35px_rgba(255,255,255,0.15)]">

                      <MapPin
                        size={21}
                        strokeWidth={1.5}
                        className="text-[#eeeeee]"
                      />

                    </div>

                    <span className="mt-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-white">

                      Inala

                    </span>

                    <span className="mt-1.5 text-[8px] font-medium uppercase tracking-[0.12em] text-[#bbbbbb]">

                      Approx. area

                    </span>

                  </div>

                </div>

              </div>

              {/* =========================================
                  MINIMAL MAP FOOTER

                  Integrated into the map rather than
                  another large floating information card.
              ========================================== */}

              <div className="pointer-events-none absolute inset-x-6 bottom-10 z-20 flex items-end justify-between gap-4">

                <div>

                  <p className="text-[9px] font-medium uppercase tracking-[0.20em] text-[#aaaaaa]">

                    Brisbane, Australia

                  </p>

                  <p className="mt-2 text-[27px] font-medium leading-none tracking-[-0.045em] text-[#eeeeee] xl:text-[32px]">

                    Inala 4077

                  </p>

                </div>

                <div className="flex items-center gap-2">

                  <span className="h-[5px] w-[5px] rounded-full bg-white/70" />

                  <p className="text-[9px] font-medium uppercase tracking-[0.15em] text-[#bbbbbb]">

                    General location

                  </p>

                </div>

              </div>

              {/* MAP ATTRIBUTION */}

              <div className="absolute bottom-3 right-5 z-30 rounded-[3px] bg-[#080808]/80 px-2 py-1">

                <a
                  href="https://www.openstreetmap.org/copyright"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[10px] text-[#bbbbbb] underline-offset-2 hover:underline"
                >

                  © OpenStreetMap contributors

                </a>

              </div>

              {/* CLEAN INNER BORDER */}

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-[1px] rounded-[19px] border border-white/[0.035]"
              />

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          SEAMLESS SECTION TRANSITIONS
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-12"
        style={{
          background:
            "linear-gradient(to bottom, #080808, transparent)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12"
        style={{
          background:
            "linear-gradient(to top, #080808, transparent)",
        }}
      />

    </div>
  );
}

/* =========================================================
   MAIN LOCATION COMPONENT

   Loads only the appropriate map for the screen size.
========================================================= */

export default function Location() {
  const [isDesktop, setIsDesktop] = useState(null);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1024px)");

    function updateScreen() {
      setIsDesktop(media.matches);
    }

    updateScreen();

    media.addEventListener("change", updateScreen);

    return () => {
      media.removeEventListener("change", updateScreen);
    };
  }, []);

  return (
    <section
      id="location"
      aria-label="The Location"
      className="relative isolate w-full overflow-hidden bg-[#080808] text-white scroll-mt-16"
    >

      {/* MOBILE LOCATION */}

      <MobileLocation showMap={isDesktop === false} />

      {/* DESKTOP LOCATION */}

      <DesktopLocation showMap={isDesktop === true} />

    </section>
  );
}
