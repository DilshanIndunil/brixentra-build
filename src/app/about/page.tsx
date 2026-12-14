import type { Metadata } from "next";
import {
  ABOUT_APPROACH,
  ABOUT_EXPERTISE,
  ABOUT_STATS,
  SITE_IMAGES,
  TEAM_MEMBERS,
} from "@/data/site";
import {
  CtaBanner,
  PageHero,
  ProcessStepCard,
  TeamCard,
  ValueCard,
  revealStyle,
} from "@/components/UI";

export const metadata: Metadata = {
  title: "About — BRIXENTRA | Brixentra Group",
  description:
    "We are a construction company committed to creating functional, lasting, and thoughtfully designed spaces through expertise, collaboration, and quality workmanship.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT BRIXENTRA GROUP"
        title="Building with Vision. Growing with Purpose."
        description="We are a construction company committed to creating functional, lasting, and thoughtfully designed spaces through expertise, collaboration, and quality workmanship."
        image={SITE_IMAGES.aboutHero}
        ctaLabel="EXPLORE OUR SERVICES"
        ctaHref="/services"
      />

      {/* / OUR STORY */}
      <section className="brix-section">
        <div className="brix-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-16">
            <div
              data-reveal="y56"
              style={revealStyle(0)}
              className="lg:col-span-6"
            >
              <p className="brix-eyebrow text-[#62666d] mb-5">/ OUR STORY</p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Built on a Vision. Driven by a Commitment to Quality.
              </h2>
            </div>

            <div
              data-reveal="y56"
              style={revealStyle(0.1)}
              className="lg:col-span-6 space-y-6 lg:pt-8"
            >
              <p className="text-[17px] leading-[1.6] text-[#62666d]">
                Brixentra Group was founded on a simple belief: great
                construction is about more than building structures. It’s about
                creating spaces that improve how people live, work, and connect.
              </p>
              <p className="text-[17px] leading-[1.6] text-[#62666d]">
                With a focus on dependable service, careful planning, and
                skilled execution, we approach every project with the same
                commitment to excellence. Today, we continue to bring ideas to
                life by combining industry knowledge, modern construction
                practices, and a client-first mindset.
              </p>
              <div className="pt-4">
                <div className="w-full h-[320px] sm:h-[360px] overflow-hidden rounded-[24px] bg-[#f3f4f6]">
                  <img
                    src={SITE_IMAGES.aboutStory}
                    alt="Brixentra Group architectural detailing"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 4 Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {ABOUT_STATS.map((stat, idx) => (
              <div
                key={stat.label}
                data-reveal="y56"
                style={revealStyle(idx * 0.08)}
                className="border-t border-[#e3e5e8] pt-6"
              >
                <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#62666d] mb-5">
                  {stat.label}
                </p>
                <p className="brix-display text-[52px] md:text-[72px] leading-[0.95] tracking-[-0.05em] text-[#0e0f11] tnum">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* / MISSION & VISION (Dark Mission + Default White Vision on #f3f4f6) */}
      <section className="brix-section bg-[#f3f4f6]">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[760px] mb-14"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">
              / MISSION &amp; VISION
            </p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              What Drives Us Forward.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <ValueCard
              label="MISSION"
              title="Our Mission"
              body="To deliver dependable construction solutions that combine quality, efficiency, and thoughtful design while building lasting relationships with our clients."
              variant="dark"
              delay={0}
              minHeightClass="min-h-[320px]"
            />
            <ValueCard
              label="VISION"
              title="Our Vision"
              body="To become a trusted construction partner recognized for responsible building practices, innovative solutions, and exceptional project delivery."
              variant="default"
              delay={0.08}
              minHeightClass="min-h-[320px]"
            />
          </div>
        </div>
      </section>

      {/* / OUR APPROACH */}
      <section className="brix-section">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[780px] mb-14"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">/ OUR APPROACH</p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              Every Great Project Starts with a Clear Plan.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_APPROACH.map((step, idx) => (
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

      {/* / OUR EXPERTISE (4 Filled ValueCards) */}
      <section className="brix-section pt-4">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[780px] mb-14"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">/ OUR EXPERTISE</p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              Experience Across Every Stage of Construction.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ABOUT_EXPERTISE.map((item, idx) => (
              <ValueCard
                key={item.number}
                label={item.number}
                title={item.title}
                body={item.body}
                variant="filled"
                delay={idx * 0.08}
                minHeightClass="min-h-[300px]"
              />
            ))}
          </div>
        </div>
      </section>

      {/* / MEET OUR TEAM (4 Grayscale -> Color Team Cards) */}
      <section className="brix-section pt-4">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[780px] mb-14"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">/ MEET OUR TEAM</p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              Meet the Team Building What’s Next.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEAM_MEMBERS.map((member) => (
              <TeamCard
                key={member.name}
                name={member.name}
                role={member.role}
                image={member.image}
                delay={0.05}
              />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="LET’S BUILD TOGETHER"
        title="Let’s Build Something That Lasts."
        description="Have a project in mind? Our team is ready to understand your goals and help you take the next step."
        image={SITE_IMAGES.aboutCta}
        primaryLabel="GET IN TOUCH"
        primaryHref="/contact"
      />
    </>
  );
}
