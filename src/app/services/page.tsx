import type { Metadata } from "next";
import { SITE_IMAGES } from "@/data/site";
import { SERVICES, SERVICES_WHY_CHOOSE_US } from "@/data/services";
import {
  CtaBanner,
  ListRow,
  PageHero,
  ServiceCard,
  revealStyle,
} from "@/components/UI";

export const metadata: Metadata = {
  title: "Services — BRIXENTRA | Brixentra Group",
  description:
    "From new builds to complex renovations, Brixentra Group provides comprehensive construction services focused on quality, efficiency, and lasting results.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title="Construction Solutions Designed Around Your Vision."
        description="From new builds to complex renovations, Brixentra Group provides comprehensive construction services focused on quality, efficiency, and lasting results."
        image={SITE_IMAGES.servicesHero}
        ctaLabel="DISCUSS YOUR PROJECT"
        ctaHref="/contact"
      />

      {/* / HOW WE HELP + 6 Service Cards */}
      <section className="brix-section">
        <div className="brix-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-16">
            <div
              data-reveal="y56"
              style={revealStyle(0)}
              className="lg:col-span-6"
            >
              <p className="brix-eyebrow text-[#62666d] mb-5">/ HOW WE HELP</p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                One Partner. Complete Construction Support.
              </h2>
            </div>
            <div
              data-reveal="y56"
              style={revealStyle(0.1)}
              className="lg:col-span-6 lg:pt-8"
            >
              <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#62666d]">
                Every project has its own challenges and opportunities. Our team
                brings the right expertise, planning, and resources together to
                deliver solutions that meet your specific needs.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard
                key={service.slug}
                service={service}
                useServicesPageDesc
                delay={0.05}
              />
            ))}
          </div>
        </div>
      </section>

      {/* / WHY CHOOSE US — 5 Interactive List Rows */}
      <section className="brix-section bg-[#f3f4f6]">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[760px] mb-12"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">/ WHY CHOOSE US</p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              A Better Building Experience Starts Here.
            </h2>
          </div>

          <div className="border-t border-[#e3e5e8]">
            {SERVICES_WHY_CHOOSE_US.map((item, idx) => (
              <ListRow
                key={item.number}
                number={item.number}
                title={item.title}
                body={item.body}
                delay={idx * 0.06}
              />
            ))}
          </div>
        </div>
      </section>

      <div className="h-[48px] md:h-[64px] lg:h-[80px] w-full bg-white" aria-hidden="true" />

      <CtaBanner
        eyebrow="LET’S BUILD TOGETHER"
        title="Have a Project in Mind?"
        description="Let’s discuss your ideas and find the right construction solution for your next project."
        image={SITE_IMAGES.servicesCta}
        primaryLabel="REQUEST A CONSULTATION"
        primaryHref="/contact"
      />
    </>
  );
}
