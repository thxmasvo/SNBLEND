
/* =========================================================
   SNBLENDZ - PREMIUM RESPONSIVE FOOTER

   Desktop:
   Editorial three-column layout.

   Mobile:
   Existing compact footer retained.
========================================================= */

const socialLinks = [
  {
    name: "Instagram",
    url: "https://www.instagram.com/snblendz/",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/sebastian.nguyen.316116",
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@snblendzz",
  },
];

/* =========================================================
   SOCIAL MEDIA ICONS
========================================================= */

function SocialIcon({ name }) {
  if (name === "Instagram") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle
          cx="17.5"
          cy="6.5"
          r="1"
          fill="currentColor"
          stroke="none"
        />
      </svg>
    );
  }

  if (name === "Facebook") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M14.2 21V13.8H16.9L17.3 10.4H14.2V8.2C14.2 7.2 14.5 6.5 16 6.5H17.6V3.4C17.3 3.4 16.2 3.3 14.9 3.3C12.2 3.3 10.4 5 10.4 8.1V10.4H7.6V13.8H10.4V21H14.2Z" />
      </svg>
    );
  }

  if (name === "TikTok") {
    return (
      <svg
        viewBox="0 0 24 24"
        width="20"
        height="20"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M14 3.5v11.3a4.3 4.3 0 1 1-4.3-4.3" />
        <path d="M14 3.5c1.1 2.8 3 4.3 6 4.6" />
      </svg>
    );
  }

  return null;
}

/* =========================================================
   ARROW ICON
========================================================= */

function ArrowIcon({ upward = false }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {upward ? (
        <>
          <path d="M12 20V4" />
          <path d="M5 11L12 4L19 11" />
        </>
      ) : (
        <>
          <path d="M7 17L17 7" />
          <path d="M7 7H17V17" />
        </>
      )}
    </svg>
  );
}

/* =========================================================
   SECTION LABEL
========================================================= */

function FooterLabel({ children }) {
  return (
    <div className="flex items-center gap-2.5 lg:gap-3">

      <span className="h-px w-5 shrink-0 bg-white/35 lg:w-7" />

      <h3 className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/80 sm:text-[11px] sm:tracking-[0.2em] lg:text-[10px] lg:tracking-[0.25em]">

        {children}

      </h3>

    </div>
  );
}

/* =========================================================
   MOBILE FOOTER

   Existing iPhone layout retained.
========================================================= */

function MobileFooter() {
  return (
    <div className="relative isolate lg:hidden">

      {/* MOBILE BACKGROUND */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            radial-gradient(
              ellipse 78% 60% at 80% 78%,
              rgba(135,135,135,0.14) 0%,
              rgba(90,90,90,0.07) 42%,
              transparent 85%
            ),

            radial-gradient(
              ellipse 65% 55% at 12% 72%,
              rgba(90,90,90,0.09) 0%,
              transparent 85%
            ),

            linear-gradient(
              180deg,
              #080808 0%,
              #090909 12%,
              #0c0c0c 35%,
              #111111 64%,
              #0c0c0c 88%,
              #080808 100%
            )
          `,
        }}
      />

      {/* SOFT LIGHT BLOOM */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-80px] top-[35%] h-[200px] w-[200px] rounded-full bg-white/[0.025] blur-[95px]"
      />

      {/* MOBILE CONTENT */}

      <div className="relative z-10 mx-auto max-w-[1050px] px-5 pb-5 pt-6 sm:px-8 sm:pt-8">

        <div className="grid grid-cols-2 gap-5 sm:gap-12">

          {/* OPENING HOURS */}

          <div className="min-w-0">

            <FooterLabel>
              Opening Hours
            </FooterLabel>

            <div className="mt-5">

              <p className="text-[11px] font-medium leading-[1.6] text-white/55 sm:text-[12px]">
                Tuesday — Saturday
              </p>

              <p className="mt-1 text-[13px] font-semibold leading-[1.5] text-white sm:text-[15px]">
                12:00 PM — 7:00 PM
              </p>

              <p className="mt-4 text-[11px] font-medium text-white/55 sm:text-[12px]">
                Sunday — Monday
              </p>

              <p className="mt-1 text-[13px] font-medium text-white/65 sm:text-[15px]">
                Closed
              </p>

            </div>

          </div>

          {/* FOLLOW ME */}

          <div className="min-w-0">

            <FooterLabel>
              Follow Me
            </FooterLabel>

            <div className="mt-5 flex flex-wrap items-center gap-2">

              {socialLinks.map((social) => (

                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`SNBLENDZ on ${social.name}`}
                  title={social.name}
                  className="group flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/20 bg-white/[0.035] text-white/75 transition-all duration-300 hover:border-white/50 hover:bg-white/10 hover:text-white sm:h-11 sm:w-11"
                >

                  <SocialIcon name={social.name} />

                </a>

              ))}

            </div>

          </div>

        </div>

        {/* MOBILE COPYRIGHT */}

        <div className="mt-7 border-t border-white/10 pt-5">

          <p className="text-center text-[9px] font-medium uppercase tracking-[0.14em] text-white/40 sm:text-[10px]">

            © {new Date().getFullYear()} SNBLENDZ.
            All rights reserved.

          </p>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   DESKTOP FOOTER

   Premium editorial layout.
   Matches Services and Location section widths.
========================================================= */

function DesktopFooter() {
  return (
    <div className="relative isolate hidden overflow-hidden lg:block">

      {/* =====================================================
          CINEMATIC DESKTOP GRADIENT
      ====================================================== */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: `
            linear-gradient(
              180deg,
              #080808 0%,
              rgba(8,8,8,0) 22%,
              rgba(8,8,8,0) 80%,
              #080808 100%
            ),

            radial-gradient(
              ellipse 70% 110% at 92% 85%,
              rgba(115,115,115,0.18) 0%,
              rgba(65,65,65,0.07) 42%,
              transparent 80%
            ),

            radial-gradient(
              ellipse 55% 75% at 5% 90%,
              rgba(75,75,75,0.08) 0%,
              transparent 80%
            ),

            linear-gradient(
              135deg,
              transparent 20%,
              rgba(75,75,75,0.035) 45%,
              rgba(110,110,110,0.065) 60%,
              transparent 85%
            ),

            #080808
          `,
        }}
      />

      {/* =====================================================
          MAIN DESKTOP CONTAINER
      ====================================================== */}

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-[clamp(48px,6vw,100px)] pb-6 pt-2 xl:pb-7">

        {/* TOP GRADIENT DIVIDER */}

        <div
          aria-hidden="true"
          className="h-px w-full"
          style={{
            background: `
              linear-gradient(
                90deg,
                rgba(255,255,255,0.08) 0%,
                rgba(255,255,255,0.22) 50%,
                rgba(255,255,255,0.08) 100%
              )
            `,
          }}
        />

        {/* =================================================
            THREE-COLUMN DESKTOP LAYOUT
        ================================================== */}

        <div className="grid grid-cols-[minmax(0,1.35fr)_minmax(0,0.9fr)_minmax(0,0.75fr)] gap-10 pb-10 pt-12 xl:gap-20 xl:pb-12 xl:pt-14">

          {/* =============================================
              COLUMN 01 - BRAND IDENTITY
          ============================================== */}

          <div className="min-w-0">

            <a
              href="#"
              aria-label="SNBLENDZ — return to top"
              className="inline-block outline-none focus-visible:ring-1 focus-visible:ring-white"
            >

              <span
                className="block text-[clamp(25px,2.6vw,43px)] font-semibold leading-none tracking-[0.16em]"
                style={{
                  color: "#eeeeee",
                }}
              >

                SNBLENDZ

              </span>

            </a>

            {/* BRAND TAGLINE */}

            <p className="mt-5 text-[10px] font-medium uppercase leading-[1.8] tracking-[0.20em] text-[#aaaaaa] xl:text-[11px]">

              Precision cuts &amp; blurry fades.

            </p>

            {/* STUDIO DETAILS */}

            <div className="mt-6">

              <p className="text-[13px] leading-[1.85] text-[#999999] xl:text-[14px]">

                Independent barber studio.

              </p>

              <p className="text-[13px] leading-[1.85] text-[#999999] xl:text-[14px]">

                Inala, Brisbane — QLD 4077.

              </p>

            </div>

          </div>

          {/* =============================================
              COLUMN 02 - OPENING HOURS
          ============================================== */}

          <div className="min-w-0">

            <FooterLabel>
              Opening Hours
            </FooterLabel>

            <div className="mt-6">

              {/* OPEN DAYS */}

              <p className="text-[12px] font-normal leading-relaxed text-[#aaaaaa] xl:text-[13px]">

                Tuesday — Saturday

              </p>

              <p className="mt-2 text-[clamp(17px,1.45vw,23px)] font-medium leading-tight tracking-[-0.035em] text-[#eeeeee] tabular-nums">

                12:00 PM — 7:00 PM

              </p>

              {/* CLOSED DAYS */}

              <div className="mt-5">

                <p className="text-[12px] font-normal leading-relaxed text-[#999999] xl:text-[13px]">

                  Sunday — Monday

                </p>

                <p className="mt-1.5 text-[15px] font-medium text-[#cccccc]">

                  Closed

                </p>

              </div>

            </div>

          </div>

          {/* =============================================
              COLUMN 03 - SOCIAL LINKS

              Editorial links instead of boxed icons.
          ============================================== */}

          <div className="min-w-0">

            <FooterLabel>
              Follow Me
            </FooterLabel>

            <div className="mt-4">

              {socialLinks.map((social) => (

                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`SNBLENDZ on ${social.name}`}
                  className="group flex min-h-[43px] w-full items-center justify-between gap-4 border-b border-white/[0.10] outline-none transition-colors duration-300 hover:border-white/35 focus-visible:ring-1 focus-visible:ring-white"
                >

                  <div className="flex items-center gap-3">

                    {/* SOCIAL ICON */}

                    <span className="flex w-5 items-center justify-center text-[#999999] transition-colors duration-300 group-hover:text-white">

                      <SocialIcon name={social.name} />

                    </span>

                    {/* SOCIAL NAME */}

                    <span className="text-[13px] font-medium text-[#bbbbbb] transition-colors duration-300 group-hover:text-white xl:text-[14px]">

                      {social.name}

                    </span>

                  </div>

                  {/* EXTERNAL LINK ARROW */}

                  <span className="shrink-0 text-[#777777] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white motion-reduce:transition-none">

                    <ArrowIcon />

                  </span>

                </a>

              ))}

            </div>

          </div>

        </div>

        {/* =================================================
            BOTTOM FOOTER BAR
        ================================================== */}

        <div className="flex items-center justify-between gap-5 border-t border-white/[0.12] pt-6">

          {/* COPYRIGHT */}

          <p className="text-[10px] font-medium uppercase tracking-[0.14em] text-[#888888]">

            © {new Date().getFullYear()} SNBLENDZ.
            All rights reserved.

          </p>

          {/* BACK TO TOP */}

          <a
            href="#"
            aria-label="Back to top"
            className="group inline-flex min-h-[32px] items-center gap-3 text-[10px] font-medium uppercase tracking-[0.17em] outline-none transition-colors duration-300 focus-visible:ring-1 focus-visible:ring-white"
          >

            <span className="text-[#aaaaaa] transition-colors group-hover:text-white">

              Back to top

            </span>

            <span className="text-[#aaaaaa] transition-transform duration-300 group-hover:-translate-y-1 group-hover:text-white motion-reduce:transition-none">

              <ArrowIcon upward />

            </span>

          </a>

        </div>

      </div>

    </div>
  );
}

/* =========================================================
   MAIN FOOTER COMPONENT
========================================================= */

export default function Footer() {
  return (
    <footer
      id="footer"
      className="relative isolate w-full overflow-hidden bg-[#080808] text-white"
    >

      <MobileFooter />

      <DesktopFooter />

    </footer>
  );
}
