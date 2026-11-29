import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { RelatedPages } from "@/components/RelatedPages";
import { SchoolPartnershipCta } from "@/components/cta/SchoolPartnershipCta";
import { SubpageHero } from "@/components/forge/SubpageHero";
import { SectionHeader } from "@/components/forge/ForgeMotion";
import { faqs } from "@/content/faqs";
import { cta } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";

export const metadata: Metadata = pageMetadata({
  title: "Frequently Asked Questions | Anvaddya Orbit",
  description:
    "Answers to common questions about Anvaddya Orbit — coding experience, homework, how progress is evaluated, and how schools can explore a partnership.",
  path: "/faq",
});

export default function FaqPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div className="bg-[#FCFBF8] text-[#2B1810]">
      <JsonLd data={jsonLd} />

      {/* HERO — UNIFIED ARCHITECTURAL BLUEPRINT SHELL */}
      <SubpageHero
        crumbs={[{ label: "FAQ", href: "/faq" }]}
        railIndex={9}
        eyebrow="FAQ · Common Questions & Clarifications"
        title={
          <>
            Questions,{" "}
            <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
              answered
            </span>{" "}
            plainly
          </>
        }
        intro="If your question isn't here, send it with a partnership enquiry and the team will respond promptly."
        asideTitle="Direct Clarity"
        asideSubtitle="Key Policy Boundaries"
        asideStats={[
          { value: String(faqs.length), label: "Core policy clarifications" },
          { value: "0", label: "Added after-school homework" },
          { value: "1–12", label: "Classes covered" },
          { value: "100%", label: "Transparent evaluation" },
        ]}
        asideNote="No guaranteed admissions claims, no rote coding drills, and complete respect for board exam schedules."
        actions={
          <Link
            href={cta.primary.href}
            className="group inline-flex items-center justify-center gap-2 rounded-full border border-[#F45A0A] bg-[#F45A0A] px-7 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-150 hover:bg-[#D94B06] hover:border-[#D94B06] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#F45A0A] focus:ring-offset-2"
          >
            <span>Ask us directly</span>
            <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        }
      />

      {/* SECTION 1: FAQ ACCORDION CONTAINER (ANIM-ACC-01 + ANIM-CRD-04) */}
      <section className="py-16 sm:py-24 border-b border-[#2B1810/12] bg-[#FCFBF8]" aria-labelledby="faq-list-title">
        <div className="mx-auto w-full max-w-[1720px] px-4 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              id="faq-list-title"
              eyebrow="Clarifications & Core Principles"
              title={
                <>
                  Common{" "}
                  <span className="font-[family-name:var(--font-serif)] italic font-normal text-[#F45A0A]">
                    inquiries
                  </span>
                </>
              }
              className="mb-10"
            />

            <FaqAccordion faqs={faqs} />

            {/* Prompt for direct inquiry */}
            <div className="mt-12 rounded-2xl border border-[#2B1810/12] bg-white p-6 sm:p-8 text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
              <div>
                <h3 className="text-lg font-bold text-[#2B1810]">Have a specific question about your school?</h3>
                <p className="mt-1 text-sm text-[#6A625C]">We would be happy to discuss timetabling, equipment, and facilitator logistics.</p>
              </div>
              <Link
                href="/contact"
                className="mt-4 sm:mt-0 inline-flex shrink-0 items-center justify-center rounded-full border border-[#2B1810]/25 bg-[#FCFBF8] px-6 py-2.5 text-sm font-semibold text-[#2B1810] transition-all hover:border-[#2B1810] hover:bg-white"
              >
                Get in touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedPages from="faq" />
      <SchoolPartnershipCta />
    </div>
  );
}
