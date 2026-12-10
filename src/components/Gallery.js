
"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/* =========================================================
   SNBLENDZ - SERVICES MENU
========================================================= */

const BOOKING_URL = "https://snblendz.setmore.com/";

/* =========================================================
   SERVICE DATA
========================================================= */

const services = [
  {
    id: "kids",
    name: "Kids Cut",
    description: "A fresh, clean cut for the younger generation.",
    duration: 35,
    price: 45,
    image: "/images/gallery/textured1.png",
  },
  {
    id: "highschool",
    name: "High School",
    description: "Modern cuts tailored to your personal style.",
    duration: 40,
    price: 50,
    image: "/images/gallery/textured2.png",
  },
  {
    id: "standard",
    name: "Standard Cut",
    description: "Precision cutting, finished and styled.",
    duration: 30,
    price: 50,
    image: "/images/gallery/textured3.png",
  },
  {
    id: "standard-fade",
    name: "Standard Fade (0.5)",
    description: "A seamless blend with a clean, sharp finish.",
    duration: 35,
    price: 55,
    image: "/images/gallery/fade1.png",
  },
  {
    id: "skinfade",
    name: "Zero & Skinfade",
    description: "Blurry fades with attention to every detail.",
    duration: 40,
    price: 60,
    image: "/images/gallery/fade2.png",
  },
  {
    id: "beard",
    name: "Beard & Trim Line Up",
    description: "Sharp lines and refined beard shaping.",
    duration: 15,
    price: 40,
    image: null,
  },
  {
    id: "hair-beard",
    name: "Hair & Beard",
    description: "The complete grooming experience.",
    duration: 50,
    price: 70,
    image: null,
  },
];

/* =========================================================
   DESKTOP GRID CONFIGURATION
========================================================= */

const desktopGrid =
  "grid-cols-[36px_minmax(0,1fr)_170px_106px_86px_18px] xl:grid-cols-[46px_minmax(0,1fr)_220px_120px_96px_20px]";

/* =========================================================
   DESKTOP SERVICE ROW
========================================================= */

function DesktopServiceRow({ service, index }) {
  return (
    <li className="group relative list-none border-b border-white/[0.13] hover:z-30 focus-within:z-30">

      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Book ${service.name}, $${service.price}, ${service.duration} minutes`}
        className="relative isolate block w-full outline-none focus-visible:ring-1 focus-visible:ring-white"
      >

        {/* DESKTOP HOVER GRADIENT */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
          style={{
            background: `
              linear-gradient(
                100deg,
                rgba(255,255,255,0.105) 0%,
                rgba(255,255,255,0.055) 35%,
                rgba(255,255,255,0.025) 70%,
                transparent 100%
              )
            `,
          }}
        />

        {/* SILVER ACCENT */}

        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[2px] origin-center scale-y-0 bg-white/70 transition-transform duration-300 group-hover:scale-y-100 group-focus-within:scale-y-100 motion-reduce:transition-none"
        />

        {/* SERVICE ROW */}

        <div
          className={`grid min-h-[100px] items-center gap-4 px-3 xl:min-h-[108px] xl:gap-5 ${desktopGrid}`}
        >

          {/* SERVICE NUMBER */}

          <span className="text-[12px] font-medium tabular-nums tracking-[0.08em] text-[#888888] transition-colors duration-300 group-hover:text-white">

            {String(index + 1).padStart(2, "0")}

          </span>

          {/* SERVICE INFORMATION */}

          <div className="min-w-0 py-5 transition-transform duration-300 group-hover:translate-x-1 group-focus-within:translate-x-1 motion-reduce:transform-none motion-reduce:transition-none">

            <h3
              className="text-[clamp(22px,2.2vw,36px)] font-medium leading-[1.15] tracking-[-0.045em]"
              style={{ color: "#eeeeee" }}
            >
              {service.name}
            </h3>

            <p className="mt-2 text-[13px] font-normal leading-relaxed text-[#999999] transition-colors duration-300 group-hover:text-[#cccccc] xl:text-[14px]">

              {service.description}

            </p>

          </div>

          {/* =============================================
              FLOATING HAIRCUT PHOTOGRAPH
          ============================================== */}

          <div
            aria-hidden="true"
            className="pointer-events-none relative h-full w-full"
          >

            {service.image && (

              <div className="absolute left-1/2 top-1/2 z-40 aspect-[4/5] w-[145px] -translate-x-1/2 -translate-y-[44%] scale-95 overflow-hidden rounded-[7px] border border-white/[0.16] bg-[#151515] opacity-0 shadow-[0_20px_65px_rgba(0,0,0,0.65)] transition-all duration-300 ease-out group-hover:-translate-y-1/2 group-hover:scale-100 group-hover:-rotate-2 group-hover:opacity-100 group-focus-within:-translate-y-1/2 group-focus-within:scale-100 group-focus-within:opacity-100 motion-reduce:transition-none xl:w-[178px]">

                <Image
                  src={service.image}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 178px, 145px"
                  className="object-cover object-center"
                  style={{
                    filter: "brightness(0.98) saturate(0.90)",
                  }}
                />

                {/* PHOTOGRAPH GRADIENT */}

                <div
                  className="absolute inset-0"
                  style={{
                    background: `
                      linear-gradient(
                        to top,
                        rgba(0,0,0,0.70),
                        transparent 45%
                      )
                    `,
                  }}
                />

                {/* IMAGE BRANDING */}

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">

                  <span className="text-[8px] font-medium uppercase tracking-[0.20em] text-white">

                    SNBLENDZ

                  </span>

                  <ArrowUpRight
                    size={13}
                    strokeWidth={1.5}
                    className="text-white"
                  />

                </div>

              </div>

            )}

          </div>

          {/* DURATION */}

          <div className="flex items-center justify-end">

            <span className="inline-flex min-w-[90px] items-center justify-center rounded-full border border-white/[0.14] bg-white/[0.025] px-3 py-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#aaaaaa] transition-colors duration-300 group-hover:border-white/30 group-hover:bg-white/[0.06] group-hover:text-white">

              {service.duration} MIN

            </span>

          </div>

          {/* PRICE */}

          <div className="flex items-center justify-end">

            <span className="whitespace-nowrap text-[clamp(29px,2.8vw,44px)] font-light leading-none tracking-[-0.055em] text-[#dddddd] tabular-nums transition-colors duration-300 group-hover:text-white">

              ${service.price}

            </span>

          </div>

          {/* BOOKING ARROW */}

          <div className="flex items-center justify-end">

            <ArrowUpRight
              size={17}
              strokeWidth={1.5}
              className="-translate-x-1 translate-y-1 text-white/80 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none"
            />

          </div>

        </div>

      </a>

    </li>
  );
}

/* =========================================================
   MOBILE SERVICE ITEM

   Minimal two-column editorial menu.
   No cards, numbers, badges or vertical dividers.
========================================================= */

function MobileServiceItem({ service, index }) {
  const isLast = index === services.length - 1;

  return (
    <li
      className={
        isLast
          ? "relative col-span-2 min-w-0 list-none border-b border-white/[0.16]"
          : "relative min-w-0 list-none border-b border-white/[0.16]"
      }
    >

      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Book ${service.name}, $${service.price}, ${service.duration} minutes`}
        className="block h-full outline-none transition-colors duration-200 active:bg-white/[0.05] focus-visible:ring-1 focus-visible:ring-white motion-reduce:transition-none"
        style={{
          touchAction: "manipulation",
        }}
      >

        <div
          className={
            isLast
              ? "flex min-h-[82px] items-center justify-between gap-4 py-5"
              : "flex h-full min-h-[96px] flex-col justify-between gap-3 py-5 pr-1"
          }
        >

          {/* SERVICE NAME */}

          <div className="min-w-0">

            <h3
              className="text-[15px] font-medium leading-[1.35] tracking-[-0.025em] min-[390px]:text-[17px] sm:text-[20px]"
              style={{ color: "#eeeeee" }}
            >

              {service.name}

            </h3>

            {isLast && (

              <p className="mt-1.5 text-[12px] leading-relaxed text-[#aaaaaa]">

                {service.duration} min

              </p>

            )}

          </div>

          {/* PRICE AND DURATION */}

          <div className="flex shrink-0 flex-wrap items-baseline gap-x-2 gap-y-1">

            <span
              className="text-[29px] font-light leading-none tracking-[-0.045em] tabular-nums min-[390px]:text-[32px] sm:text-[36px]"
              style={{ color: "#eeeeee" }}
            >

              ${service.price}

            </span>

            {!isLast && (

              <span className="whitespace-nowrap text-[11px] font-normal text-[#aaaaaa] min-[390px]:text-[12px]">

                / {service.duration} min

              </span>

            )}

          </div>

        </div>

      </a>

    </li>
  );
}

/* =========================================================
   MAIN SERVICE SECTION
========================================================= */

export default function Gallery() {
  return (
    <section
      id="service-menu"
      aria-labelledby="service-menu-heading"
      className="relative isolate w-full overflow-hidden bg-[#080808] text-white scroll-mt-20"
    >

      {/* EXISTING GALLERY NAVIGATION ANCHOR */}

      <span
        id="gallery"
        aria-hidden="true"
        className="absolute left-0 top-0 scroll-mt-20"
      />

      {/* =====================================================
          MOBILE BACKGROUND

          Soft cinematic charcoal gradient.
          Seamless black section boundaries.
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 lg:hidden"
        style={{
          background: `
            linear-gradient(
              180deg,
              #080808 0%,
              rgba(8,8,8,0) 14%,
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

      {/* =====================================================
          DESKTOP BACKGROUND
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{
          background: `
            linear-gradient(
              180deg,
              #080808 0%,
              rgba(8,8,8,0) 12%,
              rgba(8,8,8,0) 85%,
              #080808 100%
            ),

            radial-gradient(
              ellipse 65% 35% at 92% 5%,
              rgba(110,110,110,0.12) 0%,
              rgba(45,45,45,0.045) 45%,
              transparent 85%
            ),

            linear-gradient(
              135deg,
              transparent 25%,
              rgba(65,65,65,0.035) 45%,
              rgba(100,100,100,0.055) 57%,
              transparent 78%
            ),

            #080808
          `,
        }}
      />

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-8 pt-10 min-[390px]:px-6 sm:px-8 sm:pt-12 lg:px-[clamp(48px,6vw,100px)] lg:pb-8 lg:pt-14 xl:pt-16">

        {/* SECTION LABEL */}

        <div className="flex items-center justify-between gap-3">

          <div className="flex items-center gap-3 lg:gap-4">

            <span className="h-px w-6 bg-white/45 lg:w-10" />

            <p className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.24em] text-[#bbbbbb] lg:text-[11px] lg:tracking-[0.30em]">

              <span className="lg:hidden">
                Services
              </span>

              <span className="hidden lg:inline">
                The Menu
              </span>

            </p>

          </div>

          {/* DESKTOP SECONDARY LABEL ONLY */}

          <p className="hidden text-right text-[10px] font-medium uppercase tracking-[0.26em] text-[#999999] lg:block">

            Precision in every cut

          </p>

        </div>

        {/* =================================================
            MAIN HEADING
        ================================================== */}

        <div className="mt-6 lg:mt-8 lg:grid lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)] lg:items-end lg:gap-12">

          <h2
            id="service-menu-heading"
            className="text-[clamp(36px,10.5vw,58px)] font-semibold leading-[1.02] tracking-[-0.06em] lg:text-[clamp(54px,5.2vw,88px)] lg:leading-[0.98] lg:tracking-[-0.065em]"
          >

            <span
              className="block"
              style={{ color: "#f5f5f5" }}
            >

              Precision cuts.

            </span>

            <span
              className="block"
              style={{ color: "#999999" }}
            >

              Blurry fades.

            </span>

          </h2>

          {/* DESKTOP DESCRIPTION ONLY */}

          <div className="hidden max-w-[380px] lg:mb-1 lg:block lg:justify-self-end">

            <p className="text-[15px] leading-[1.8] text-[#aaaaaa] xl:text-[16px]">

              Find the right cut for your style.
              Every service is tailored to the
              individual, with precision and
              attention to detail.

            </p>

          </div>

        </div>

        {/* =================================================
            DESKTOP COLUMN HEADINGS
        ================================================== */}

        <div
          className={`mt-9 hidden items-center gap-4 px-3 pb-3 lg:grid xl:gap-5 ${desktopGrid}`}
        >

          <span className="text-[9px] uppercase tracking-[0.18em] text-[#888888]">

            No.

          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.24em] text-[#999999]">

            Services

          </span>

          <span />

          <span className="text-right text-[10px] font-medium uppercase tracking-[0.18em] text-[#999999]">

            Duration

          </span>

          <span className="text-right text-[10px] font-medium uppercase tracking-[0.18em] text-[#999999]">

            Price

          </span>

          <span />

        </div>

        {/* =================================================
            DESKTOP INTERACTIVE MENU
        ================================================== */}

        <ol className="relative m-0 hidden list-none border-t border-white/[0.18] p-0 lg:block">

          {services.map((service, index) => (

            <DesktopServiceRow
              key={service.id}
              service={service}
              index={index}
            />

          ))}

        </ol>

        {/* =================================================
            MOBILE MINIMAL TWO-COLUMN MENU
        ================================================== */}

        <ol className="relative m-0 mt-7 grid list-none grid-cols-2 gap-x-5 border-t border-white/[0.20] p-0 min-[390px]:gap-x-7 sm:gap-x-10 lg:hidden">

          {services.map((service, index) => (

            <MobileServiceItem
              key={service.id}
              service={service}
              index={index}
            />

          ))}

        </ol>

        {/* =================================================
            DESKTOP PAYMENT FOOTER
        ================================================== */}

        <div className="mt-6 hidden items-center justify-between gap-4 lg:flex">

          <div className="flex items-center gap-3">

            <span className="h-px w-5 bg-white/30" />

            <p className="text-[12px] leading-relaxed text-[#999999]">

              Cash and Eftpos also accepted.

            </p>

          </div>

          <p className="shrink-0 text-[10px] font-medium uppercase tracking-[0.18em] text-[#999999]">

            All prices in AUD

          </p>

        </div>

        {/* =================================================
            MOBILE PAYMENT FOOTER

            No booking button.
            No promotional banner.
        ================================================== */}

        <div className="mt-5 flex items-center justify-between gap-4 lg:hidden">

          <p className="text-[11px] leading-relaxed text-[#aaaaaa]">

            Cash & Eftpos accepted.

          </p>

          <p className="shrink-0 text-[10px] font-medium tracking-[0.12em] text-[#999999]">

            AUD

          </p>

        </div>

      </div>

      {/* =====================================================
          SEAMLESS TOP TRANSITION
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-10 lg:h-20"
        style={{
          background:
            "linear-gradient(to bottom, #080808, transparent)",
        }}
      />

      {/* =====================================================
          SEAMLESS BOTTOM TRANSITION INTO LOCATION
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-16 lg:h-28"
        style={{
          background:
            "linear-gradient(to top, #080808, transparent)",
        }}
      />

    </section>
  );
}
