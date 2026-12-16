import ContactFaq, { type FaqItem } from "@/components/ContactFaq";
import ContactForm from "@/components/ContactForm";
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

const BUSINESS_DESKS = [
  {
    name: "Precipitated Silica",
    detail: "Rubber compounding, coatings, and material specification discussions.",
  },
  {
    name: "EDSP / EOCM (Renewable Gas)",
    detail: "Clean mobility, industrial thermal fuel, and prospective off-take.",
  },
  {
    name: "Sustainable Aviation Fuel",
    detail: "Technology licensing and aviation fuel infrastructure discussions.",
  },
  {
    name: "Feedstock Sourcing & Logistics",
    detail: "Regional paddy millers, aggregators, and agricultural residue supply.",
  },
];

const FAQS: FaqItem[] = [
  {
    q: "How can industrial buyers inquire about Precipitated Silica?",
    a: "Industrial procurement and technical teams in tyres, rubber compounding, and coatings can select 'Precipitated Silica' in the inquiry form to start discussions around prospective supply requirements.",
  },
  {
    q: "What partnership discussions apply to EDSP / EOCM renewable gas?",
    a: "Rivanta welcomes exploratory dialogue with clean mobility operators, gas distribution entities, and industrial fuel users regarding prospective long-term off-take as project planning progresses.",
  },
  {
    q: "How can technology providers connect regarding Sustainable Aviation Fuel?",
    a: "Engineering licensors, refining groups, and aviation stakeholders can select 'Sustainable Aviation Fuel' above to initiate strategic and technical feasibility discussions.",
  },
  {
    q: "How do regional paddy millers and Farmer Producer Organizations (FPOs) connect?",
    a: "Regional paddy mills, rural aggregators, and FPOs interested in structured crop-residue sourcing may select 'Feedstock Sourcing & Logistics' or write directly to support@rivantagreen.com.",
  },
  {
    q: "Who handles general corporate and executive correspondence?",
    a: "Official corporate correspondence is handled from our Bhopal office at info@rivantagreen.com or on 0755 427 0755 / +91 98930 13735 during working hours.",
  },
];

export default function ContactPage() {
  return (
    <div className="refined-subpage-page">
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title="Contact"
        highlightedText="Rivanta Green."
        description="Connect with our corporate and operations team in Bhopal regarding commercial partnerships, biomass sourcing, and industrial inquiries."
        imageSrc="/images/company-facility-overview.jpg"
        imageAlt="Rivanta Green corporate and industrial campus overview"
        breadcrumbs={[{ label: "Contact" }]}
        primaryCtaText="Send an Inquiry"
        primaryCtaHref="#inquiry"
        secondaryCtaText="About the Company"
        secondaryCtaHref="/about"
      />

      {/* Corporate Headquarters & Diagonal Campus Photography */}
      <section className="py-14 sm:py-20 md:py-24 lg:py-28 bg-[#f6f8f6]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-10 lg:gap-y-14 lg:gap-x-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl md:text-[2.75rem] tracking-tight leading-[1.1] text-[#13271e] reveal-up">
                Corporate Office
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#13271e]/80 font-normal leading-[1.7] max-w-[44ch]">
                All commercial discussions, feedstock partnerships, and corporate
                correspondence for {OFFICE.entity} are coordinated from Bhopal.
              </p>

              <div className="border-t border-[#13271e]/15 divide-y divide-[#13271e]/12">
                <div className="py-4 space-y-1.5">
                  <div className="text-sm font-medium text-[#13271e]">
                    {OFFICE.label}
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
                      className="inline-flex items-center gap-1.5 font-sans text-sm font-medium text-[#13271e] hover:text-[#e06425] border-b border-[#13271e]/25 hover:border-[#e06425] pb-0.5 transition-colors"
                    >
                      <span>View on Google Maps</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#13271e]/60 mb-1">
                      Telephone
                    </div>
                    <a
                      href={`tel:${OFFICE.phoneTel}`}
                      className="block font-sans text-sm font-medium text-[#13271e] hover:text-[#e06425] transition-colors"
                    >
                      {OFFICE.phone}
                    </a>
                    <a
                      href={`tel:${OFFICE.mobileTel}`}
                      className="block font-sans text-sm font-medium text-[#13271e] hover:text-[#e06425] transition-colors mt-0.5"
                    >
                      {OFFICE.mobile}
                    </a>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#13271e]/60 mb-1">
                      Office Hours
                    </div>
                    <div className="font-sans text-sm font-medium text-[#13271e]">
                      09:30 – 18:30 IST
                    </div>
                    <div className="font-sans text-xs text-[#13271e]/65 mt-0.5">
                      Monday – Saturday
                    </div>
                  </div>
                </div>

                <div className="py-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-medium text-[#13271e]/60 mb-1">
                      Corporate &amp; Commercial
                    </div>
                    <a
                      href={`mailto:${OFFICE.email}`}
                      className="font-sans text-sm font-medium text-[#13271e] hover:text-[#e06425] transition-colors break-all"
                    >
                      {OFFICE.email}
                    </a>
                  </div>

                  <div>
                    <div className="text-xs font-medium text-[#13271e]/60 mb-1">
                      Feedstock &amp; Vendor Support
                    </div>
                    <a
                      href={`mailto:${OFFICE.supportEmail}`}
                      className="font-sans text-sm font-medium text-[#13271e] hover:text-[#e06425] transition-colors break-all"
                    >
                      {OFFICE.supportEmail}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 relative w-full reveal-up delay-150">
              <div className="relative w-full h-[260px] sm:h-[340px] lg:h-[420px] rounded-xl lg:rounded-2xl overflow-hidden [--diag:48px] sm:[--diag:64px] lg:[--diag:80px] [--gap:8px] lg:[--gap:12px]">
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
                    alt="Rivanta Green industrial campus architecture"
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
                    alt="Rivanta Green engineering and infrastructure site"
                    fill
                    sizes="(max-width: 1024px) 58vw, 38vw"
                    className="object-cover object-center"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Corporate Inquiry Section — Clean Two-Column Architectural Surface */}
      <section
        id="inquiry"
        className="py-16 sm:py-20 md:py-24 lg:py-28 bg-white border-y border-[#13271e]/10 scroll-mt-24"
      >
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl lg:text-[2.65rem] tracking-tight leading-[1.1] text-[#13271e]">
                Write to Our Team
              </h2>
              <p className="font-sans text-sm sm:text-base text-[#13271e]/75 leading-relaxed max-w-[42ch]">
                Share your organization profile and requirements using the form.
                Each inquiry is reviewed directly by the appropriate team in
                Bhopal.
              </p>

              <div className="border-t border-[#13271e]/12 divide-y divide-[#13271e]/10 pt-1">
                {BUSINESS_DESKS.map((desk) => (
                  <div key={desk.name} className="py-3.5">
                    <div className="font-sans text-sm font-medium text-[#13271e]">
                      {desk.name}
                    </div>
                    <p className="font-sans text-xs sm:text-[13px] text-[#13271e]/65 mt-0.5 leading-relaxed">
                      {desk.detail}
                    </p>
                  </div>
                ))}
              </div>

              <p className="font-sans text-xs text-[#13271e]/55 pt-2">
                {OFFICE.entity} &middot; CIN: {OFFICE.cin}
              </p>
            </div>

            <div className="lg:col-span-7 lg:pl-12 lg:border-l lg:border-[#13271e]/12">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#eceee9]">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-4">
              <h2 className="font-sans font-normal text-3xl sm:text-4xl tracking-tight leading-[1.1] text-[#13271e]">
                Frequently Asked Questions
              </h2>
              <p className="font-sans text-sm sm:text-[15px] text-[#13271e]/75 font-normal leading-relaxed max-w-[38ch]">
                Answers to common questions from industrial buyers, technology
                partners, and regional suppliers.
              </p>
              <div className="pt-2 flex flex-wrap gap-6 border-t border-[#13271e]/12">
                <Link
                  href="/privacy-policy"
                  className="font-sans text-sm font-medium text-[#13271e] hover:text-[#e06425] transition-colors"
                >
                  Privacy Policy
                </Link>
                <Link
                  href="/about"
                  className="font-sans text-sm font-medium text-[#13271e] hover:text-[#e06425] transition-colors"
                >
                  About Rivanta Green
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
