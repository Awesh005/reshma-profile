/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {Header} from './components/Header';
import {MediaFrame} from './components/MediaFrame';
import {InterestModal} from './components/InterestModal';
import {ContactSection} from './components/ContactSection';
import {
  EDUCATION_RECORDS,
  INTERESTS,
  PROFILE,
  type InterestItem,
} from './data/portfolio';

export default function App() {
  const [selectedInterest, setSelectedInterest] = useState<InterestItem | null>(
    null,
  );

  return (
    <div id="top" className="min-h-screen bg-[#FCFCFB] text-[#111827]">
      <Header />

      <main>
        {/* Hero Split */}
        <section className="mx-auto max-w-6xl px-6 pt-14 pb-12 sm:px-8 sm:pt-20 sm:pb-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-sm font-medium text-[#4B5563]">
                {PROFILE.roleLine}
              </p>

              <h1 className="mt-4 font-serif text-[clamp(2.75rem,5vw,4.5rem)] font-semibold leading-[1.04] tracking-tight text-[#111827]">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#374151]">
                {PROFILE.intro}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-6 no-print">
                <a
                  href="#education"
                  className="inline-flex items-center justify-center bg-[#163A5F] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#0F2944] whitespace-nowrap shrink-0"
                >
                  View Education
                </a>
                <a
                  href="#interests"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111827] underline decoration-[#111827]/30 underline-offset-4 transition-colors hover:text-[#163A5F] hover:decoration-[#163A5F] whitespace-nowrap shrink-0"
                >
                  <span>Explore Interests</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.75} />
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="w-full overflow-hidden border border-[#E5E7EB]">
                <MediaFrame
                  src={PROFILE.heroImage}
                  alt={PROFILE.heroImageAlt}
                  title={PROFILE.name}
                  aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
                />
              </div>
            </div>
          </div>

          {/* Full-width academic summary row below hero split */}
          <div className="mt-14 border-t border-b border-[#E5E7EB] py-8">
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 sm:gap-0 sm:divide-x sm:divide-[#E5E7EB]">
              {PROFILE.summaryStats.map((item, index) => (
                <div
                  key={item.label}
                  className={
                    index === 0
                      ? 'sm:pr-8'
                      : index === 1
                        ? 'sm:px-8'
                        : 'sm:pl-8'
                  }
                >
                  <p className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] tabular-nums">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#111827]">
                    {item.label}
                  </p>
                  <p className="mt-0.5 text-xs text-[#6B7280]">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          className="mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
                About
              </h2>
              <p className="mt-2 text-sm text-[#6B7280]">
                Academic path and personal expression
              </p>
            </div>

            <div className="lg:col-span-8 max-w-2xl space-y-5 text-[15px] sm:text-base leading-[1.75] text-[#374151]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>
        </section>

        {/* Education Ledger */}
        <section
          id="education"
          className="border-t border-[#E5E7EB] mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-20"
        >
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
                Education
              </h2>
              <p className="mt-2 text-sm text-[#6B7280]">
                Academic qualifications and current study
              </p>
            </div>
          </div>

          <div className="mt-10 border-t border-[#E5E7EB] divide-y divide-[#E5E7EB]">
            {EDUCATION_RECORDS.map((record) => (
              <article
                key={record.id}
                className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:gap-8 items-start"
              >
                <div className="md:col-span-3">
                  <p className="text-sm font-medium text-[#4B5563]">
                    {record.level}
                  </p>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-serif text-2xl font-semibold leading-snug text-[#111827]">
                    {record.program}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#374151]">
                    {record.institution}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4B5563] max-w-lg">
                    {record.note}
                  </p>
                </div>

                <div className="md:col-span-3 md:text-right">
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#163A5F] tabular-nums">
                    {record.result}
                  </p>
                  <p className="mt-1 text-xs text-[#6B7280]">
                    {record.resultLabel}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Interests & Strengths */}
        <section
          id="interests"
          className="border-t border-[#E5E7EB] mx-auto max-w-6xl px-6 py-16 sm:px-8 sm:py-24"
        >
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827]">
              Interests &amp; Strengths
            </h2>
            <p className="mt-2 text-[15px] leading-relaxed text-[#4B5563]">
              Where scientific inquiry meets calligraphic craft and confident
              communication. Select any card to read more.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {INTERESTS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedInterest(item)}
                className="group flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-[#163A5F] cursor-pointer"
              >
                <div className="w-full overflow-hidden border border-[#E5E7EB]">
                  <MediaFrame
                    src={item.image}
                    alt={item.imageAlt}
                    title={item.title}
                    aspectClass="aspect-[4/3]"
                    imgClassName="group-hover:scale-[1.03]"
                  />
                </div>

                <div className="mt-5 flex flex-1 flex-col">
                  <p className="text-xs font-medium text-[#6B7280]">
                    {item.category}
                  </p>
                  <div className="mt-1.5 flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-2xl font-semibold text-[#111827] transition-colors group-hover:text-[#163A5F]">
                      {item.title}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-[#6B7280] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#163A5F]"
                      strokeWidth={1.75}
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
                    {item.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Contact */}
        <ContactSection />
      </main>

      <footer className="border-t border-[#E5E7EB] bg-[#FCFCFB] no-print">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-sm text-[#4B5563]">
            © {new Date().getFullYear()} {PROFILE.name}
          </p>
          <div className="flex flex-wrap items-center gap-6 text-sm text-[#4B5563]">
            <a href="#about" className="hover:text-[#111827] whitespace-nowrap">
              About
            </a>
            <a
              href="#education"
              className="hover:text-[#111827] whitespace-nowrap"
            >
              Education
            </a>
            <a
              href="#interests"
              className="hover:text-[#111827] whitespace-nowrap"
            >
              Interests
            </a>
            <a href="#top" className="hover:text-[#111827] whitespace-nowrap">
              Back to Top
            </a>
          </div>
        </div>
      </footer>

      <InterestModal
        item={selectedInterest}
        onClose={() => setSelectedInterest(null)}
      />
    </div>
  );
}
