import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

/* =========================================================
   SNBLENDZ — ABOUT SEBASTIAN
========================================================= */

const PORTRAIT_IMAGE = "/images/barber/about.png";

const INSTAGRAM_URL = "https://www.instagram.com/snblendz/";

/* =========================================================
   COMMUNITY PHOTOS

   All files live in /public/images/barber/.
========================================================= */

const COMMUNITY_PHOTOS = [
  {
    id: "worlds",
    src: "/images/barber/worlds.png",
    alt: "A client holding their freshly cut ponytail after a World's Greatest Shave cut",
    eyebrow: "Pop-up",
    caption: "World's Greatest Shave",
  },
  {
    id: "awards",
    src: "/images/barber/awards.png",
    alt: "2024 Small Business Awards certificate for Best Beauty & Hairdressing, presented to Always Will Be Coffee & Barber",
    eyebrow: "2024 Award",
    caption: "Best Beauty & Hairdressing",
  },
];

/* =========================================================
   CAREER JOURNEY
========================================================= */

const journey = [
  {
    id: "beginning",
    year: "2019",
    title: "Humble beginnings.",
    description:
      "I started cutting hair in my backyard, turning a hobby into a passion.",
  },
  {
    id: "industry",
    year: "Forest Lake",
    title: "Entering the industry.",
    description:
      "I was offered an opportunity at Always Will Be Barber, where I developed my professional craft.",
  },
  {
    id: "head-barber",
    year: "Head Barber",
    title: "Building a reputation.",
    description:
      "I built a loyal clientele and helped lead the shop to nominations for Brisbane's best barbershop.",
  },
  {
    id: "independent",
    year: "2026",
    title: "A new chapter.",
    description:
      "Following the shop's closure, I began operating independently under SNBLENDZ.",
  },
];

/* =========================================================
   SECTION LABEL
========================================================= */

function SectionLabel({ children }) {
  return (
    <div className="flex items-center gap-3 lg:gap-4">

      <span className="h-px w-6 shrink-0 bg-white/45 lg:w-10" />

      <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#bbbbbb] lg:text-[11px] lg:tracking-[0.30em]">
        {children}
      </p>

    </div>
  );
}

/* =========================================================
   SEBASTIAN'S PORTRAIT
========================================================= */

function BarberPortrait() {
  return (
    <figure className="relative min-w-0">

      {/* PORTRAIT */}

      <div className="relative isolate aspect-[4/4.5] w-full overflow-hidden rounded-[5px] bg-[#151515] sm:aspect-[4/4] lg:aspect-[4/5] xl:max-h-[660px]">

        <Image
          src={PORTRAIT_IMAGE}
          alt="Sebastian Nguyen, barber and founder of SNBLENDZ"
          fill
          sizes="(max-width: 1023px) 90vw, (max-width: 1600px) 40vw, 600px"
          className="object-cover object-center"
        />

        {/* CINEMATIC IMAGE GRADIENT */}

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background: `
              linear-gradient(
                180deg,
                rgba(0,0,0,0.05) 0%,
                transparent 35%,
                transparent 55%,
                rgba(0,0,0,0.35) 78%,
                rgba(0,0,0,0.85) 100%
              )
            `,
          }}
        />

        {/* PORTRAIT CAPTION */}

        <div className="absolute inset-x-5 bottom-6 lg:inset-x-8 lg:bottom-8">

          <p className="text-[25px] font-medium leading-none tracking-[-0.045em] text-white lg:text-[36px] xl:text-[42px]">

            Sebastian Nguyen

          </p>

          <p className="mt-3 text-[9px] font-medium uppercase tracking-[0.20em] text-white/65 lg:text-[10px]">

            Founder &amp; Barber

          </p>

        </div>

      </div>

      {/* MINIMAL DESKTOP PHOTO CAPTION */}

      <figcaption className="mt-4 hidden items-center justify-between gap-4 lg:flex">

        <span className="text-[9px] font-medium uppercase tracking-[0.20em] text-[#888888]">

          SNBLENDZ — Behind the Blends

        </span>

        <span className="text-[9px] font-medium uppercase tracking-[0.18em] text-[#888888]">

          Brisbane, Australia

        </span>

      </figcaption>

    </figure>
  );
}

/* =========================================================
   FIRST-PERSON STORY
========================================================= */

function AboutStory() {
  return (
    <div className="space-y-4 text-[14px] font-normal leading-[1.85] text-[#b5b5b5] lg:space-y-5 lg:text-[15px] xl:text-[16px]">

      <p>

        I started cutting hair in 2019 as a hobby in my
        backyard. What began as something I enjoyed doing
        quickly became a passion and a craft I wanted to
        pursue seriously.

      </p>

      <p>

        I was offered an opportunity at the former Always
        Will Be Barber in Forest Lake, where I developed
        my skills and eventually worked my way up to
        Head Barber. During my time there, I built a loyal
        clientele and helped lead the shop to nominations
        for Brisbane&apos;s best barbershop.

      </p>

      <p>

        Following the shop&apos;s closure in 2026, I decided
        to take the next step in my journey and operate
        independently under SNBLENDZ.

      </p>

      <p>

        Beyond the chair, I&apos;ve run educational workshop
        training for aspiring barbers, sharing the techniques
        and habits that shaped my own craft. I&apos;ve also
        taken my clippers to pop-up events, including
        cutting for World&apos;s Greatest Shave in support
        of the cause.

      </p>

      <p>

        Today, I work from my private studio in Inala,
        Brisbane, offering a personalised, one-on-one
        experience built around quality, consistency
        and attention to detail.

      </p>

      <p className="font-medium text-[#eeeeee]">

        From the backyard to where I am today, my passion
        for barbering has never changed. I take pride
        in every cut and continue to push myself to
        become better at what I do.

      </p>

    </div>
  );
}

/* =========================================================
   CAREER TIMELINE

   Desktop: Four-column editorial timeline (unchanged).
   Mobile: Single-column vertical timeline with a
           continuous line, points, stage label,
           title and description.
========================================================= */

function CareerJourney() {
  return (
    <div className="mt-12 lg:mt-16 xl:mt-20">

      {/* JOURNEY HEADING */}

      <div className="flex items-end justify-between gap-6">

        <div>

          <SectionLabel>
            The Journey
          </SectionLabel>

          <h3 className="mt-4 text-[clamp(27px,7vw,36px)] font-semibold leading-[1.05] tracking-[-0.05em] text-[#eeeeee] lg:mt-5 lg:text-[clamp(32px,3.2vw,50px)]">

            Built from the ground up.

          </h3>

          {/* MOBILE DATE RANGE */}

          <p className="mt-3 text-[10px] font-medium uppercase tracking-[0.20em] text-[#888888] lg:hidden">

            2019 — Present

          </p>

        </div>

        <p className="hidden shrink-0 text-[10px] font-medium uppercase tracking-[0.20em] text-[#999999] lg:block">

          2019 — Present

        </p>

      </div>

      {/* RESPONSIVE TIMELINE */}

      <ol className="relative m-0 mt-8 grid list-none grid-cols-1 p-0 lg:mt-9 lg:grid-cols-4 lg:gap-8 xl:gap-12">

        {/* DESKTOP CONTINUOUS LINE */}

        <li
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[5px] hidden h-px lg:block"
          style={{
            background: `
              linear-gradient(
                90deg,
                rgba(255,255,255,0.40),
                rgba(255,255,255,0.15) 75%,
                rgba(255,255,255,0.05)
              )
            `,
          }}
        />

        {journey.map((item, index) => {
          const isCurrent = index === journey.length - 1;

          return (
            <li
              key={item.id}
              className="relative min-w-0 pb-9 pl-9 last:pb-0 lg:pb-0 lg:pl-0"
            >

              {/* MOBILE VERTICAL LINE (connects to next point) */}

              {!isCurrent && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-[-8px] left-[5px] top-[8px] w-px lg:hidden"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(255,255,255,0.32), rgba(255,255,255,0.12))",
                  }}
                />
              )}

              {/* TIMELINE POINT

                  Mobile: pinned to the vertical line.
                  Desktop: sits on the horizontal line. */}

              <span
                aria-hidden="true"
                className="absolute left-0 top-[2px] z-10 block h-[11px] w-[11px] rounded-full border lg:relative lg:left-auto lg:top-auto"
                style={{
                  backgroundColor: isCurrent
                    ? "#eeeeee"
                    : "#080808",

                  borderColor: isCurrent
                    ? "#eeeeee"
                    : "#888888",

                  boxShadow: isCurrent
                    ? "0 0 20px rgba(255,255,255,0.25)"
                    : "none",
                }}
              />

              {/* YEAR / CAREER STAGE

                  Mobile: small uppercase label so years
                  and stage names read consistently.
                  Desktop: large light display text. */}

              <p
                className="text-[10px] font-semibold uppercase leading-[15px] tracking-[0.22em] lg:mt-6 lg:text-[clamp(23px,2.25vw,36px)] lg:font-light lg:normal-case lg:leading-tight lg:tracking-[-0.045em]"
                style={{
                  color: isCurrent
                    ? "#eeeeee"
                    : "#aaaaaa",
                }}
              >

                {item.year}

              </p>

              {/* CAREER TITLE */}

              <h4 className="mt-2 text-[19px] font-medium leading-[1.3] tracking-[-0.025em] text-[#eeeeee] lg:mt-4 lg:text-[17px] lg:leading-[1.45] lg:tracking-normal xl:text-[19px]">

                {item.title}

              </h4>

              {/* DESCRIPTION */}

              <p className="mt-2 max-w-[440px] text-[13.5px] leading-[1.75] text-[#a5a5a5] lg:mt-3 lg:max-w-[280px] lg:text-[13px] lg:leading-[1.85]">

                {item.description}

              </p>

            </li>
          );
        })}

      </ol>

    </div>
  );
}

/* =========================================================
   BEYOND THE CHAIR

   Desktop: Copy and highlights on the left, a pair of
            equal framed photos on the right, top aligned.
   Mobile: Copy and highlights first, then the photo pair
           side by side.
========================================================= */

const highlights = [
  {
    id: "workshops",
    label: "Education",
    title: "Workshop training.",
    description:
      "I've run educational workshops for aspiring barbers, passing on the fundamentals, techniques and standards behind a clean cut.",
  },
  {
    id: "community",
    label: "Community",
    title: "Pop-ups & World's Greatest Shave.",
    description:
      "I've brought the chair to pop-up events, including cutting for World's Greatest Shave in support of the cause, and I'm proud of the recognition the work has earned along the way.",
  },
];

function CommunityPhoto({ photo, className = "" }) {
  return (
    <figure className={`group m-0 min-w-0 ${className}`}>

      {/* PRINT FRAME */}

      <div className="rounded-[5px] border border-white/[0.08] bg-[#111111] p-1.5 shadow-[0_24px_60px_-30px_rgba(0,0,0,0.9)] transition-colors duration-500 group-hover:border-white/[0.18] motion-reduce:transition-none lg:p-2">

        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[3px] bg-[#151515]">

          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 1023px) 45vw, 22vw"
            className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
          />

        </div>

      </div>

      {/* CAPTION */}

      <figcaption className="mt-3 pl-0.5">

        <p className="truncate text-[9px] font-semibold uppercase tracking-[0.22em] text-[#777777]">

          {photo.eyebrow}

        </p>

        <p className="mt-1 text-[12px] font-medium leading-snug tracking-[-0.01em] text-[#cccccc] lg:text-[13px]">

          {photo.caption}

        </p>

      </figcaption>

    </figure>
  );
}

function BeyondTheChair() {
  return (
    <div className="mt-14 lg:mt-20 xl:mt-24">

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-16 xl:gap-24">

        {/* COPY + HIGHLIGHTS */}

        <div className="min-w-0">

          <SectionLabel>
            Beyond the Chair
          </SectionLabel>

          <h3 className="mt-4 text-[clamp(27px,7vw,36px)] font-semibold leading-[1.05] tracking-[-0.05em] text-[#eeeeee] lg:mt-5 lg:text-[clamp(32px,3.2vw,50px)]">

            Giving back to the craft.

          </h3>

          <ul className="m-0 mt-7 list-none p-0 lg:mt-9">

            {highlights.map((item) => (
              <li
                key={item.id}
                className="grid grid-cols-[88px_minmax(0,1fr)] gap-x-4 border-t border-white/[0.12] py-5 last:border-b min-[390px]:grid-cols-[100px_minmax(0,1fr)] lg:grid-cols-[120px_minmax(0,1fr)] lg:gap-x-6 lg:py-6"
              >

                <p className="pt-[5px] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#999999]">

                  {item.label}

                </p>

                <div className="min-w-0">

                  <h4 className="text-[17px] font-medium leading-[1.3] tracking-[-0.025em] text-[#eeeeee] lg:text-[19px]">

                    {item.title}

                  </h4>

                  <p className="mt-2 max-w-[460px] text-[13.5px] leading-[1.75] text-[#a5a5a5] lg:text-[13.5px] lg:leading-[1.8]">

                    {item.description}

                  </p>

                </div>

              </li>
            ))}

          </ul>

        </div>

        {/* PHOTO PAIR — same size, tops and captions aligned */}

        <div className="grid w-full grid-cols-2 items-start gap-4 sm:max-w-[520px] lg:ml-auto lg:max-w-[520px] lg:gap-6">

          <CommunityPhoto photo={COMMUNITY_PHOTOS[0]} />

          <CommunityPhoto photo={COMMUNITY_PHOTOS[1]} />

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   MAIN ABOUT SECTION
========================================================= */

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative isolate w-full overflow-hidden bg-[#080808] text-white scroll-mt-20"
    >

      {/* =====================================================
          MOBILE BACKGROUND

          Soft charcoal gradient, consistent with
          Services and Location.
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 lg:hidden"
        style={{
          background: `
            linear-gradient(
              180deg,
              #080808 0%,
              transparent 12%,
              transparent 82%,
              #080808 100%
            ),

            radial-gradient(
              ellipse 115% 40% at 100% 12%,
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

          Signature cinematic diagonal lighting.
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 hidden lg:block"
        style={{
          background: `
            linear-gradient(
              180deg,
              #080808 0%,
              transparent 13%,
              transparent 82%,
              #080808 100%
            ),

            radial-gradient(
              ellipse 65% 65% at 90% 15%,
              rgba(115,115,115,0.18) 0%,
              rgba(55,55,55,0.07) 45%,
              transparent 85%
            ),

            linear-gradient(
              135deg,
              transparent 25%,
              rgba(65,65,65,0.035) 45%,
              rgba(100,100,100,0.065) 57%,
              transparent 78%
            ),

            #080808
          `,
        }}
      />

      {/* =====================================================
          MAIN CONTENT
      ====================================================== */}

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-10 pt-10 min-[390px]:px-6 sm:px-8 sm:pt-14 lg:px-[clamp(48px,6vw,100px)] lg:pb-10 lg:pt-16 xl:pt-20">

        {/* =================================================
            SECTION LABEL
        ================================================== */}

        <div className="flex items-center justify-between gap-4">

          <SectionLabel>
            Behind the Blends
          </SectionLabel>

          <p className="hidden text-[10px] font-medium uppercase tracking-[0.24em] text-[#999999] lg:block">

            Cutting Since 2019 — Brisbane

          </p>

        </div>

        {/* =================================================
            RESPONSIVE EDITORIAL LAYOUT
        ================================================== */}

        <div className="mt-6 grid grid-cols-1 gap-y-6 lg:mt-9 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start lg:gap-x-12 lg:gap-y-7 xl:gap-x-20">

          {/* =============================================
              MAIN HEADING

              Single shared heading for accessibility.
          ============================================== */}

          <div className="min-w-0 lg:col-start-1 lg:row-start-1">

            <h2
              id="about-heading"
              className="text-[clamp(32px,9.2vw,56px)] font-semibold leading-[1.02] tracking-[-0.06em] lg:text-[clamp(43px,4.15vw,72px)] lg:tracking-[-0.065em]"
            >

              <span
                className="block"
                style={{ color: "#f5f5f5" }}
              >

                Humble beginnings.

              </span>

              <span
                className="block"
                style={{
                  color: "#999999",
                  background:
                    "linear-gradient(180deg, #b5b5b5 0%, #888888 100%)",
                  WebkitBackgroundClip: "text",
                  backgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >

                Higher standards.

              </span>

            </h2>

          </div>

          {/* =============================================
              PORTRAIT

              Mobile: Below heading.
              Desktop: Right side.
          ============================================== */}

          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">

            <BarberPortrait />

          </div>

          {/* =============================================
              PERSONAL STORY
          ============================================== */}

          <div className="min-w-0 lg:col-start-1 lg:row-start-2">

            {/* PERSONAL INTRODUCTION */}

            <h3 className="text-[25px] font-medium leading-tight tracking-[-0.045em] text-[#eeeeee] lg:text-[30px] xl:text-[34px]">

              I&apos;m Sebastian.

            </h3>

            {/* ABOUT TEXT */}

            <div className="mt-4 max-w-[650px] lg:mt-5">

              <AboutStory />

            </div>

            {/* =========================================
                PERSONAL SIGN-OFF
            ========================================== */}

            <div className="mt-6 border-t border-white/[0.14] pt-5 lg:mt-8 lg:pt-6">

              <div className="flex flex-wrap items-center justify-between gap-4">

                <div>

                  <p className="text-[17px] font-medium tracking-[-0.025em] text-[#eeeeee] lg:text-[20px]">

                    Sebastian Nguyen

                  </p>

                  <p className="mt-1.5 text-[9px] font-medium uppercase tracking-[0.16em] text-[#999999] lg:text-[10px]">

                    SNBLENDZ

                  </p>

                </div>

                {/* INSTAGRAM LINK */}

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[44px] items-center gap-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#bbbbbb] outline-none transition-colors duration-300 hover:text-white focus-visible:ring-1 focus-visible:ring-white"
                >

                  Instagram

                  <ArrowUpRight
                    size={15}
                    strokeWidth={1.5}
                    className="shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />

                </a>

              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            CAREER JOURNEY
        ================================================== */}

        <CareerJourney />

        {/* =================================================
            BEYOND THE CHAIR
        ================================================== */}

        <BeyondTheChair />

      </div>

      {/* =====================================================
          SEAMLESS TOP TRANSITION
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-12 lg:h-20"
        style={{
          background:
            "linear-gradient(to bottom, #080808, transparent)",
        }}
      />

      {/* =====================================================
          SEAMLESS TRANSITION INTO SERVICES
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
