import PackageAdvisor from "@/components/PackageAdvisor";

export default function HomePage() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-[#eceef2] bg-white">
        <div className="mx-auto flex h-[68px] max-w-[1280px] items-center justify-between gap-6 px-5 sm:h-[76px] sm:px-8">
          <a href="#" className="inline-flex shrink-0 items-center gap-0.5" aria-label="Cynbit Technologies">
            <svg
              width="92"
              height="38"
              viewBox="0 0 92 38"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <ellipse
                cx="22"
                cy="19"
                rx="18"
                ry="14"
                stroke="#016669"
                strokeWidth="1.6"
              />
              <ellipse
                cx="66"
                cy="19"
                rx="22"
                ry="14"
                stroke="#016669"
                strokeWidth="1.6"
              />
              <path
                d="M34 29L55 9"
                stroke="#016669"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <text
                x="11"
                y="23"
                fill="#016669"
                fontSize="12"
                fontWeight="700"
                letterSpacing="0.5"
              >
                YN
              </text>
              <text
                x="53"
                y="23"
                fill="#016669"
                fontSize="12"
                fontWeight="700"
                letterSpacing="0.5"
              >
                BIT
              </text>
            </svg>
          </a>

          <nav aria-label="Primary Navigation">
            <ul className="hidden list-none items-center gap-8 lg:flex">
              <li>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1f2937] transition-colors hover:text-[#016669]"
                >
                  COMPANY
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1f2937] transition-colors hover:text-[#016669]"
                >
                  EXPERTISE
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1f2937] transition-colors hover:text-[#016669]"
                >
                  BITELEVATE
                  <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                    <path
                      d="M1 1L5 5L9 1"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1f2937] transition-colors hover:text-[#016669]"
                >
                  BLOG
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#1f2937] transition-colors hover:text-[#016669]"
                >
                  CONTACT
                </a>
              </li>
            </ul>
          </nav>

          <a
            href="#"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#016669] px-[26px] py-3 text-[11.5px] font-bold uppercase tracking-[0.1em] text-white shadow-[0_6px_16px_rgba(1,102,105,0.25)] transition-all duration-200 hover:-translate-y-px hover:bg-[#005154]"
          >
            JOIN US
          </a>
        </div>
      </header>

      <main className="mx-auto max-w-[1280px] px-5 pt-7 pb-[100px] sm:px-8 sm:pt-10 sm:pb-[88px]">
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-[13px] text-[#4b5563] sm:mb-9" aria-label="Breadcrumb">
          <a href="#" className="hover:text-[#016669]">Home</a>
          <span className="text-[#9ca3af]">/</span>
          <a href="#" className="hover:text-[#016669]">Services</a>
          <span className="text-[#9ca3af]">/</span>
          <span className="font-medium text-[#14181f]">Website Development</span>
        </nav>

        <section
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14"
          aria-labelledby="hero-heading"
        >
          <div>
            <p className="mb-[18px] text-[14.5px] font-semibold text-[#016669]">
              Introductory Launch Offer — First 10 Clients
            </p>
            <h1
              id="hero-heading"
              className="mb-6 text-[clamp(2.25rem,4.2vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#14181f]"
            >
              Website Development Services Built for Business Growth
            </h1>
            <p className="mb-[34px] max-w-[600px] text-[16px] leading-[1.68] text-[#4b5563]">
              Cynbit Technologies designs and develops fast, SEO-ready business
              websites, e-commerce storefronts, and custom web applications from
              Jaipur for businesses across India and globally. Under our
              Introductory Launch Offer for the first 10 confirmed projects—valid
              until 31 January 2027—packages start at ₹4,999 with transparent
              deliverables and structured delivery milestones.
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-full border-none bg-[#016669] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-white shadow-[0_8px_20px_rgba(1,102,105,0.24)] transition-all duration-200 hover:-translate-y-px hover:bg-[#005154] sm:w-auto"
              >
                REQUEST PROJECT PROPOSAL
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 8H13M13 8L9 4M13 8L9 12"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
              <button
                type="button"
                className="inline-flex w-full cursor-pointer items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f3f4f6] px-7 py-4 text-[12px] font-bold uppercase tracking-[0.08em] text-[#1f2937] transition-colors duration-200 hover:border-[#d1d5db] hover:bg-[#ebedf0] sm:w-auto"
              >
                VIEW PACKAGES &amp; PRICING
              </button>
            </div>
          </div>

          <aside
            className="rounded-3xl border border-[#eef0f4] bg-white p-6 shadow-[0_14px_38px_rgba(15,23,42,0.06)] sm:p-8"
            aria-label="Offer Overview"
          >
            <h2 className="mb-1.5 text-[20px] font-bold text-[#14181f]">
              Offer Overview
            </h2>
            <p className="mb-[22px] text-[13.5px] text-[#6b7280]">
              Transparent commercial structure for new client engagements.
            </p>

            <div className="flex flex-col">
              <div className="flex items-center justify-between gap-4 border-b border-[#f1f5f9] py-[15px] text-[13px] sm:text-[14px]">
                <span className="text-[#6b7280]">Offer availability</span>
                <span className="text-right font-semibold text-[#14181f]">
                  First 10 confirmed clients
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[#f1f5f9] py-[15px] text-[13px] sm:text-[14px]">
                <span className="text-[#6b7280]">Offer validity</span>
                <span className="text-right font-semibold text-[#14181f]">
                  Until 31 January 2027
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[#f1f5f9] py-[15px] text-[13px] sm:text-[14px]">
                <span className="text-[#6b7280]">Starting package</span>
                <span className="text-right font-bold text-[#016669]">
                  ₹4,999 (Regular ₹9,999)
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[#f1f5f9] py-[15px] text-[13px] sm:text-[14px]">
                <span className="text-[#6b7280]">Payment milestones</span>
                <span className="text-right font-semibold text-[#14181f]">
                  50% / 30% / 20%
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-[#f1f5f9] py-[15px] text-[13px] sm:text-[14px]">
                <span className="text-[#6b7280]">Standard revisions</span>
                <span className="text-right font-semibold text-[#14181f]">
                  2 consolidated rounds
                </span>
              </div>
              <div className="flex items-center justify-between gap-4 pt-[15px] pb-1 text-[13px] sm:text-[14px]">
                <span className="text-[#6b7280]">Post-launch support</span>
                <span className="text-right font-semibold text-[#14181f]">
                  Defined bug-fix warranty
                </span>
              </div>
            </div>
          </aside>
        </section>
      </main>

      <PackageAdvisor />
    </>
  );
}
