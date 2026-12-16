import ContactFaq, { type FaqItem } from "@/components/ContactFaq";
import ContactWorkspace from "@/components/ContactWorkspace";
import SubpageHero from "@/components/SubpageHero";
import "@/styles/refined-subpage.css";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const OFFICE = {
  entity: "Rivanta Green Innovative Ventures Private Limited",
  cin: "U32900MP2026PTC087753",
  label: "Corporate & Operations Office",
  lines: [
    "B-29, 3rd Floor, Kasturba Nagar,",
    "Next to Lake City Hospital, Chetak Bridge,",
    "Bhopal, Madhya Pradesh 462023, India",
  ],
  phone: "0755 427 0755",
  phoneTel: "+917554270755",
  mobile: "+91 98930 13735",
  mobileTel: "+919893013735",
  email: "info@rivantagreen.com",
  supportEmail: "support@rivantagreen.com",
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=B-29%2C+3rd+Floor%2C+Kasturba+Nagar%2C+Next+to+Lake+City+Hospital%2C+Chetak+Bridge%2C+Bhopal%2C+Madhya+Pradesh+462023%2C+India",
};

const FAQS: FaqItem[] = [
  {
    q: "How can industrial buyers engage regarding Precipitated Silica?",
    a: "Industrial procurement and technical teams in tyres, rubber compounding, and coatings can select 'Precipitated Silica' in the inquiry desk to initiate formal discussions around prospective supply requirements and material evaluation.",
  },
  {
    q: "What partnership discussions apply to EDSP / EOCM renewable gas?",
    a: "Rivanta welcomes exploratory dialogue with clean mobility operators, gas distribution entities, and industrial fuel users regarding prospective long-term off-take as project planning progresses.",
  },
  {
    q: "How can technology providers engage on Sustainable Aviation Fuel?",
    a: "Engineering licensors, refining groups, and aviation stakeholders can select 'Sustainable Aviation Fuel' above to initiate strategic and technical feasibility discussions.",
  },
  {
    q: "How do regional paddy millers and Farmer Producer Organizations (FPOs) connect?",
    a: "Regional paddy mills, rural aggregators, and FPOs interested in structured crop-residue sourcing may select 'Feedstock Sourcing & Logistics' or write directly to support@rivantagreen.com.",
  },
  {
    q: "Which desk handles official corporate and executive correspondence?",
    a: "Official corporate correspondence and institutional inquiries are coordinated from our Bhopal Corporate Office at info@rivantagreen.com or on 0755 427 0755 / +91 98930 13735 during office hours.",
  },
];

export default function ContactPage() {
  return (
    <div className="refined-subpage-page">
      {/* Framed Canvas Hero matching global Rivanta architecture */}
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title="Direct Channels For"
        highlightedText="Corporate Engagement."
        description="Connect with Rivanta Green Innovative Ventures Private Limited across industrial materials, renewable energy partnerships, and regional biomass sourcing."
        imageSrc="/images/company-facility-overview.jpg"
        imageAlt="Rivanta Green corporate and industrial development campus overview"
        breadcrumbs={[{ label: "Contact" }]}
        primaryCtaText="Initiate Business Inquiry"
        primaryCtaHref="#inquiry-desk"
        secondaryCtaText="Corporate Overview"
        secondaryCtaHref="/about"
      />

      {/* Institutional Headquarters & Diagonal Campus Split */}
      <section className="py-14 sm:py-20 md:py-24 lg:py-28 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-y-14 lg:gap-x-12 items-center">
            {/* Left Institutional Identity & Registered Location */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#e06425] block mb-3">
                  Corporate Headquarters
                </span>
                <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-5xl lg:text-[3rem] tracking-tight leading-[1.08] text-[#13271e] reveal-up">
                  Bhopal Corporate Office.
                </h2>
                <p className="font-sans text-sm sm:text-base text-[#13271e]/80 font-normal mt-4 leading-[1.7] max-w-[44ch] reveal-up delay-150">
                  Executive correspondence, commercial negotiations, and project
                  coordination for {OFFICE.entity} operate from our Bhopal
                  headquarters.
                </p>
              </div>

              <div className="border-y border-[#13271e]/12 py-5 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-sans text-sm font-medium text-[#13271e]">
                    {OFFICE.label}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#13271e]/55">
                    CIN: {OFFICE.cin}
                  </span>
                </div>

                <address className="not-italic font-sans text-sm text-[#13271e]/80 leading-relaxed">
                  {OFFICE.lines.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </address>

                <div className="pt-1">
                  <a
                    href={OFFICE.mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#13271e] hover:text-[#e06425] border-b border-[#13271e]/25 hover:border-[#e06425] pb-1 transition-colors"
                  >
                    <span>View Corporate Location</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Signature Diagonal Split Campus Visual (Matches Business Vertical Pages) */}
            <div className="lg:col-span-7 relative w-full reveal-up delay-150">
              <div className="relative w-full h-[240px] sm:h-[300px] lg:h-[350px] xl:h-[380px] rounded-xl lg:rounded-2xl overflow-hidden [--diag:48px] sm:[--diag:64px] lg:[--diag:80px] [--gap:8px] lg:[--gap:12px]">
                <div
                  className="absolute inset-y-0 left-0 overflow-hidden"
                  style={{
                    width: "calc(46% + var(--diag) / 2)",
                    clipPath:
                      "polygon(0 0, 100% 0, calc(100% - var(--diag)) 100%, 0 100%)",
                  }}
                >
                  <Image
                    src="/images/about-industrial-plant-ground.jpg"
                    alt="Rivanta Green planned industrial campus architecture"
                    fill
                    sizes="(max-width: 1024px) 52vw, 32vw"
                    className="object-cover object-center"
                  />
                </div>
                <div
                  className="absolute inset-y-0 right-0 overflow-hidden"
                  style={{
                    left: "calc(46% - var(--diag) / 2 + var(--gap))",
                    clipPath:
                      "polygon(var(--diag) 0, 100% 0, 100% 100%, 0 100%)",
                  }}
                >
                  <Image
                    src="/images/projects-engineering-civil.jpg"
                    alt="Industrial engineering and project execution infrastructure"
                    fill
                    sizes="(max-width: 1024px) 58vw, 38vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>

            {/* Four Numbered Institutional Communication Desks */}
            <div className="lg:col-span-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 pt-10 border-t border-[#13271e]/12 reveal-up delay-200">
              <div className="space-y-2.5">
                <span className="block font-sans text-xl sm:text-2xl font-medium tracking-tight text-[#e06425] leading-none">
                  01
                </span>
                <h3 className="font-sans font-medium text-lg tracking-tight text-[#13271e] leading-snug">
                  Direct Telephone
                </h3>
                <div className="space-y-1 pt-0.5">
                  <a
                    href={`tel:${OFFICE.phoneTel}`}
                    className="block font-sans text-sm sm:text-[15px] font-medium text-[#13271e] hover:text-[#e06425] transition-colors"
                  >
                    {OFFICE.phone}
                  </a>
                  <a
                    href={`tel:${OFFICE.mobileTel}`}
                    className="block font-sans text-sm sm:text-[15px] font-medium text-[#13271e] hover:text-[#e06425] transition-colors"
                  >
                    {OFFICE.mobile}
                  </a>
                </div>
                <p className="font-sans text-xs text-[#13271e]/65 leading-relaxed">
                  Corporate reception &amp; direct desk line
                </p>
              </div>

              <div className="space-y-2.5">
                <span className="block font-sans text-xl sm:text-2xl font-medium tracking-tight text-[#e06425] leading-none">
                  02
                </span>
                <h3 className="font-sans font-medium text-lg tracking-tight text-[#13271e] leading-snug">
                  Commercial &amp; Executive Desk
                </h3>
                <a
                  href={`mailto:${OFFICE.email}`}
                  className="block font-sans text-sm sm:text-[15px] font-medium text-[#13271e] hover:text-[#e06425] transition-colors pt-0.5 break-all"
                >
                  {OFFICE.email}
                </a>
                <p className="font-sans text-xs text-[#13271e]/65 leading-relaxed">
                  Institutional alliances, product enquiries &amp; licensing
                </p>
              </div>

              <div className="space-y-2.5">
                <span className="block font-sans text-xl sm:text-2xl font-medium tracking-tight text-[#e06425] leading-none">
                  03
                </span>
                <h3 className="font-sans font-medium text-lg tracking-tight text-[#13271e] leading-snug">
                  Vendor &amp; Feedstock Desk
                </h3>
                <a
                  href={`mailto:${OFFICE.supportEmail}`}
                  className="block font-sans text-sm sm:text-[15px] font-medium text-[#13271e] hover:text-[#e06425] transition-colors pt-0.5 break-all"
                >
                  {OFFICE.supportEmail}
                </a>
                <p className="font-sans text-xs text-[#13271e]/65 leading-relaxed">
                  Paddy millers, rural aggregators &amp; logistics coordination
                </p>
              </div>

              <div className="space-y-2.5">
                <span className="block font-sans text-xl sm:text-2xl font-medium tracking-tight text-[#e06425] leading-none">
                  04
                </span>
                <h3 className="font-sans font-medium text-lg tracking-tight text-[#13271e] leading-snug">
                  Office Operations
                </h3>
                <p className="font-sans text-sm sm:text-[15px] font-medium text-[#13271e] pt-0.5">
                  09:30 – 18:30 IST
                </p>
                <p className="font-sans text-xs text-[#13271e]/65 leading-relaxed">
                  Monday through Saturday • Bhopal Corporate Office
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep Forest Executive Routing & Direct Submission Workspace */}
      <ContactWorkspace />

      {/* 2-Column Executive Governance & Protocols FAQ Section */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#eceee9] border-t border-[#13271e]/8">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
              <div>
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#e06425] block mb-2.5">
                  Engagement Guidelines
                </span>
                <h2 className="font-sans font-normal text-3xl sm:text-4xl tracking-tight leading-[1.1] text-[#13271e]">
                  Engagement Protocols.
                </h2>
              </div>
              <p className="font-sans text-sm sm:text-[15px] text-[#13271e]/75 font-normal leading-relaxed max-w-[38ch]">
                Reference guidance for industrial procurement teams,
                technology partners, and agricultural suppliers initiating
                formal correspondence.
              </p>
              <div className="pt-2 flex flex-wrap gap-5 border-t border-[#13271e]/12">
                <Link
                  href="/privacy-policy"
                  className="font-mono text-xs uppercase tracking-wider text-[#13271e] hover:text-[#e06425] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/#businesses"
                  className="font-mono text-xs uppercase tracking-wider text-[#13271e] hover:text-[#e06425] transition-colors"
                >
                  Business Verticals
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactFaq items={FAQS} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
