import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  SERVICES,
  SERVICE_DETAIL_PROCESS,
  SERVICE_WHY_CLIENTS,
} from "@/data/services";
import {
  BrixButton,
  CtaBanner,
  ListRow,
  PageHero,
  ProcessStepCard,
  ServiceCard,
  revealStyle,
} from "@/components/UI";

export function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: "Service Not Found — BRIXENTRA" };
  return {
    title: `${service.title} — BRIXENTRA | Brixentra Group`,
    description: service.heroDesc,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  const relatedServices = SERVICES.filter((s) => s.slug !== service.slug).slice(
    0,
    3
  );

  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES /"
        eyebrowAccent={service.category}
        title={service.title}
        description={service.heroDesc}
        image={service.image}
        ctaLabel="START YOUR PROJECT"
        ctaHref="/contact"
      />

      {/* / SERVICE INTRODUCTION */}
      <section className="brix-section">
        <div className="brix-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div
              data-reveal="y56"
              style={revealStyle(0)}
              className="lg:col-span-6"
            >
              <p className="brix-eyebrow text-[#62666d] mb-5">
                / SERVICE INTRODUCTION
              </p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Bringing Your Vision to Life with Confidence.
              </h2>
            </div>

            <div
              data-reveal="y56"
              style={revealStyle(0.1)}
              className="lg:col-span-6 space-y-6 lg:pt-8"
            >
              <h4 className="brix-display brix-h4 text-[#0e0f11]">
                {service.homeDesc}
              </h4>
              <p className="text-[17px] leading-[1.6] text-[#62666d]">
                At Brixentra Group, we approach every project with careful
                planning, professional coordination, and a strong focus on
                quality. Our team works to understand your objectives and
                deliver solutions that fit your requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* / OUR PROCESS */}
      <section className="brix-section pt-4">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[760px] mb-14"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">/ OUR PROCESS</p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              From Planning to Completion.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SERVICE_DETAIL_PROCESS.map((step, idx) => (
              <ProcessStepCard
                key={step.number}
                number={step.number}
                title={step.title}
                body={step.body}
                delay={idx * 0.08}
              />
            ))}
          </div>
        </div>
      </section>

      {/* / QUALITY COMMITMENT (Image Left delay 0s, Text Right delay 0.1s matching REF) */}
      <section className="brix-section bg-[#f3f4f6]">
        <div className="brix-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div
              data-reveal="y56"
              style={revealStyle(0)}
              className="lg:col-span-6"
            >
              <div className="w-full h-[360px] sm:h-[460px] overflow-hidden rounded-[24px] bg-[#e3e5e8]">
                <img
                  src={service.qualityImage}
                  alt={`Quality execution for ${service.title}`}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <div
              data-reveal="y56"
              style={revealStyle(0.1)}
              className="lg:col-span-6"
            >
              <p className="brix-eyebrow text-[#62666d] mb-5">
                / QUALITY COMMITMENT
              </p>
              <h2 className="brix-display brix-h2 text-[#0e0f11] mb-6">
                Quality Built Into Every Stage.
              </h2>
              <p className="text-[17px] leading-[1.6] text-[#62666d] max-w-[520px]">
                We believe lasting results come from thoughtful decisions and
                careful execution. From selecting suitable materials to managing
                finishing details, quality remains central to our approach.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* / WHY CHOOSE BRIXENTRA */}
      <section className="brix-section">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[760px] mb-12"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">
              / WHY CHOOSE BRIXENTRA
            </p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              Why Clients Build with Us.
            </h2>
          </div>

          <div className="border-t border-[#e3e5e8]">
            {SERVICE_WHY_CLIENTS.map((item, idx) => (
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

      {/* / RELATED SERVICES */}
      <section className="brix-section pt-4">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
          >
            <div className="max-w-[760px]">
              <p className="brix-eyebrow text-[#62666d] mb-5">
                / RELATED SERVICES
              </p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Explore More Ways We Can Help.
              </h2>
            </div>
            <div className="shrink-0">
              <BrixButton href="/services" variant="outline">
                VIEW ALL SERVICES
              </BrixButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel) => (
              <ServiceCard key={rel.slug} service={rel} delay={0.05} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="LET’S BUILD TOGETHER"
        title="Let’s Make Your Next Project Happen."
        description="Tell us what you’re planning. Our team is ready to help you take the next step."
        image={service.ctaImage}
        primaryLabel="CONTACT OUR TEAM"
        primaryHref="/contact"
      />
    </>
  );
}
