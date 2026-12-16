import ContactFaq, { type FaqItem } from "@/components/ContactFaq";
import ContactForm from "@/components/ContactForm";
import SubpageHero from "@/components/SubpageHero";
import "@/styles/refined-subpage.css";
import Image from "next/image";

const OFFICES = [
  {
    code: "01",
    label: "Corporate & Operations Office",
    entity: "Rivanta Green Innovative Ventures Private Limited",
    lines: [
      "B-29, 3rd Floor, Kasturba Nagar,",
      "Next to Lake City Hospital, Chetak Bridge,",
      "Bhopal, Madhya Pradesh 462023, India",
    ],
    phone: "0755 427 0755",
    phoneTel: "+917554270755",
    email: "info@rivantagreen.com",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=B-29%2C+3rd+Floor%2C+Kasturba+Nagar%2C+Next+to+Lake+City+Hospital%2C+Chetak+Bridge%2C+Bhopal%2C+Madhya+Pradesh+462023%2C+India",
  },
  {
    code: "02",
    label: "Registered Office",
    entity: "Rivanta Green Innovative Ventures Private Limited",
    lines: [
      "E4/271 Arera Colony, Huzur,",
      "Bhopal, Madhya Pradesh 462016, India",
    ],
    phone: "+91 98930 13735",
    phoneTel: "+919893013735",
    email: "support@rivantagreen.com",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=E4%2F271+Arera+Colony%2C+Huzur%2C+Bhopal%2C+Madhya+Pradesh+462016%2C+India",
  },
];

const FAQS: FaqItem[] = [
  {
    q: "How can industrial partners inquire about Precipitated Silica?",
    a: "Industrial procurement and technical teams in tyres, rubber compounding, and coatings can reach out to discuss development timelines and prospective supply requirements by selecting 'Precipitated Silica' in the inquiry form.",
  },
  {
    q: "What commercial discussions are relevant for EDSP / EOCM renewable gas?",
    a: "Rivanta welcomes exploratory dialogue with clean mobility operators, gas distribution networks, and industrial fuel users regarding prospective long-term off-take as project planning progresses.",
  },
  {
    q: "How can regional millers and Farmer Producer Organizations (FPOs) connect?",
    a: "Regional paddy mills, aggregators, and rural FPOs interested in seasonal crop-residue sourcing frameworks can write to our support desk or select 'Feedstock Sourcing & Logistics' in the form.",
  },
  {
    q: "Who handles general corporate, engineering, and media correspondence?",
    a: "Official corporate correspondence and technology collaboration inquiries are handled directly by our Corporate Office desk at info@rivantagreen.com or on 0755 427 0755 during working hours.",
  },
];

export default function ContactPage() {
  return (
    <div className="refined-subpage-page">
      {/* Framed Canvas Hero */}
      <SubpageHero
        badge=""
        telemetryTag=""
        refined
        title="Direct Channels For"
        highlightedText="Corporate Engagement."
        description="Connect with Rivanta Green Innovative Ventures Private Limited regarding commercial enquiries, agricultural biomass sourcing, and corporate partnerships."
        imageSrc="/images/company-facility-overview.jpg"
        breadcrumbs={[{ label: "Contact" }]}
        primaryCtaText="Submit Inquiry"
        primaryCtaHref="#inquiry-form"
        secondaryCtaText="About Rivanta Green"
        secondaryCtaHref="/about"
      />

      {/* Clean Architectural Contact Directory Strip */}
      <section className="py-10 sm:py-12 bg-white border-b border-[#13271e]/10">
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#13271e]/10">
            <div className="py-4 sm:py-2 lg:pr-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#e06425] block mb-2">
                Telephone
              </span>
              <div className="space-y-1">
                <a
                  href="tel:+917554270755"
                  className="font-sans font-medium text-base text-[#13271e] hover:text-[#e06425] transition-colors block"
                >
                  0755 427 0755
                </a>
                <a
                  href="tel:+919893013735"
                  className="font-sans font-medium text-base text-[#13271e] hover:text-[#e06425] transition-colors block"
                >
                  +91 98930 13735
                </a>
              </div>
            </div>

            <div className="py-4 sm:py-2 lg:px-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#e06425] block mb-2">
                Corporate Inquiries
              </span>
              <a
                href="mailto:info@rivantagreen.com"
                className="font-sans font-medium text-base text-[#13271e] hover:text-[#e06425] transition-colors block truncate"
              >
                info@rivantagreen.com
              </a>
              <span className="font-sans text-xs text-[#13271e]/60 mt-1 block">
                Commercial &amp; executive desk
              </span>
            </div>

            <div className="py-4 sm:py-2 lg:px-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#e06425] block mb-2">
                Partner Support
              </span>
              <a
                href="mailto:support@rivantagreen.com"
                className="font-sans font-medium text-base text-[#13271e] hover:text-[#e06425] transition-colors block truncate"
              >
                support@rivantagreen.com
              </a>
              <span className="font-sans text-xs text-[#13271e]/60 mt-1 block">
                Feedstock &amp; vendor coordination
              </span>
            </div>

            <div className="py-4 sm:py-2 lg:pl-6">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#e06425] block mb-2">
                Office Hours
              </span>
              <span className="font-sans font-medium text-base text-[#13271e] block">
                09:30 – 18:30 IST
              </span>
              <span className="font-sans text-xs text-[#13271e]/60 mt-1 block">
                Monday through Saturday
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Offices & Inquiry Form Split */}
      <section
        id="inquiry-form"
        className="py-12 sm:py-16 md:py-24 lg:py-28 bg-[#f6f8f6] scroll-mt-24"
      >
        <div className="u-container u-container--1 u-container--pad">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Left Column: Clean Offices Directory & Campus Visual */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="font-sans font-normal text-3xl sm:text-4xl tracking-tight leading-[1.12] text-[#13271e] reveal-up">
                  Offices in Bhopal, Madhya Pradesh.
                </h2>
                <p className="font-sans text-sm sm:text-base text-[#13271e]/75 font-normal mt-3 leading-relaxed max-w-[42ch]">
                  Direct corporate correspondence and regional coordination
                  operate through our offices in Bhopal.
                </p>
              </div>

              <div className="border-t border-[#13271e]/12 divide-y divide-[#13271e]/12">
                {OFFICES.map((office) => (
                  <div key={office.code} className="py-6 space-y-3">
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs text-[#e06425] font-medium tabular-nums">
                        {office.code}
                      </span>
                      <h3 className="font-sans font-medium text-lg text-[#13271e] tracking-tight">
                        {office.label}
                      </h3>
                    </div>

                    <div className="pl-7 space-y-2.5 text-sm text-[#13271e]/80 leading-relaxed">
                      <address className="not-italic">
                        {office.lines.map((line) => (
                          <div key={line}>{line}</div>
                        ))}
                      </address>

                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono pt-1">
                        <a
                          href={`tel:${office.phoneTel}`}
                          className="text-[#13271e] hover:text-[#e06425] transition-colors"
                        >
                          {office.phone}
                        </a>
                        <span className="text-[#13271e]/25">•</span>
                        <a
                          href={`mailto:${office.email}`}
                          className="text-[#13271e] hover:text-[#e06425] transition-colors"
                        >
                          {office.email}
                        </a>
                      </div>

                      <div>
                        <a
                          href={office.mapUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block font-sans text-xs font-medium text-[#13271e]/70 hover:text-[#e06425] border-b border-[#13271e]/25 hover:border-[#e06425] pb-0.5 transition-colors"
                        >
                          View on map
                        </a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="relative h-[200px] sm:h-[220px] rounded-2xl overflow-hidden bg-[#142a20]">
                <Image
                  src="/images/about-industrial-plant-ground.jpg"
                  alt="Rivanta Green planned industrial campus concept"
                  fill
                  sizes="(max-width: 1024px) 100vw, 38vw"
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Column: Clean Corporate Inquiry Form */}
            <div className="lg:col-span-7">
              <div className="p-7 sm:p-10 lg:p-12 rounded-2xl bg-white border border-[#13271e]/10">
                <div className="mb-8 pb-6 border-b border-[#13271e]/10">
                  <h2 className="font-sans font-normal text-2xl sm:text-3xl tracking-tight text-[#13271e]">
                    Business Inquiry
                  </h2>
                  <p className="font-sans text-sm text-[#13271e]/75 font-normal mt-2 leading-relaxed">
                    Share your organization details and area of interest. Our
                    corporate team reviews every inquiry directly.
                  </p>
                </div>

                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clean Architectural FAQ Section */}
      <section className="py-14 sm:py-20 md:py-24 bg-[#eceee9] border-t border-[#13271e]/8">
        <div className="u-container u-container--1 u-container--pad">
          <div className="max-w-2xl mb-10">
            <h2 className="font-sans font-normal text-3xl sm:text-4xl tracking-tight text-[#13271e]">
              Common Questions
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#13271e]/75 font-normal mt-3 leading-relaxed">
              Practical answers regarding corporate enquiries, feedstock
              coordination, and business verticals.
            </p>
          </div>

          <ContactFaq items={FAQS} />
        </div>
      </section>
    </div>
  );
}
