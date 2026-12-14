import type { Metadata } from "next";
import { CONTACT_CARDS, SITE_IMAGES } from "@/data/site";
import { CtaBanner, PageHero, revealStyle } from "@/components/UI";
import { ContactFormClient } from "@/components/ContactFormClient";

export const metadata: Metadata = {
  title: "Contact — BRIXENTRA | Brixentra Group",
  description:
    "Whether you have a new construction project, a renovation idea, or simply want to learn more about our services, we’d love to hear from you.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="GET IN TOUCH"
        title="Let’s Build Something Together."
        description="Whether you have a new construction project, a renovation idea, or simply want to learn more about our services, we’d love to hear from you."
        image={SITE_IMAGES.contactHero}
      />

      {/* / START HERE — Contact Info Cards + Project Inquiry Form */}
      <section className="brix-section">
        <div className="brix-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            {/* Left Info & 4 Contact Cards */}
            <div className="lg:col-span-5">
              <div data-reveal="y56" style={revealStyle(0)} className="mb-10">
                <p className="brix-eyebrow text-[#62666d] mb-5">/ START HERE</p>
                <h2 className="brix-display brix-h2 text-[#0e0f11] mb-6">
                  Tell Us About Your Project.
                </h2>
                <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#62666d]">
                  Share a few details about what you’re planning. Our team will
                  review your inquiry and get back to you to discuss the next
                  steps.
                </p>
              </div>

              <div className="space-y-4">
                {CONTACT_CARDS.map((card, idx) => (
                  <div
                    key={card.label}
                    data-reveal="y56"
                    style={revealStyle(idx * 0.08)}
                  >
                    <div className="rounded-[20px] bg-[#f3f4f6] p-6">
                      <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#62666d] mb-2">
                        {card.label}
                      </p>
                      {card.href ? (
                        <a
                          href={card.href}
                          className="text-[17px] font-medium leading-[1.45] text-[#0e0f11] hover:text-[#6f8dae] transition-colors"
                        >
                          {card.value}
                        </a>
                      ) : (
                        <p className="text-[17px] font-medium leading-[1.45] text-[#0e0f11]">
                          {card.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Project Inquiry Form */}
            <div
              data-reveal="y56"
              style={revealStyle(0.1)}
              className="lg:col-span-7"
            >
              <ContactFormClient />
            </div>
          </div>
        </div>
      </section>

      {/* / FIND OUR OFFICE — Embedded Austin, TX Map */}
      <section className="brix-section pt-4">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12"
          >
            <div>
              <p className="brix-eyebrow text-[#62666d] mb-5">
                / FIND OUR OFFICE
              </p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Visit Our Office.
              </h2>
            </div>
            <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#62666d] max-w-[420px]">
              Visit our office to discuss your upcoming project with our team.
            </p>
          </div>

          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="w-full h-[380px] sm:h-[460px] rounded-[24px] overflow-hidden border border-[#e3e5e8] bg-[#f3f4f6]"
          >
            <iframe
              title="Brixentra Group Office — 1200 Congress Avenue, Austin, TX 78701"
              src="https://maps.google.com/maps?q=1200+Congress+Avenue,+Austin,+TX+78701&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="LET’S BUILD TOGETHER"
        title="Your Vision Deserves the Right Team."
        description="Let’s talk about your goals and build a plan that moves your project forward."
        image={SITE_IMAGES.contactCta}
        primaryLabel="START YOUR PROJECT"
        primaryHref="/contact"
      />
    </>
  );
}
