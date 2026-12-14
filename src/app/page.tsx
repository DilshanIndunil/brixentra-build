import {
  HOME_APPROACH,
  HOME_STATS,
  HOME_VALUES,
  PROJECTS,
  SITE_IMAGES,
  TESTIMONIALS,
} from "@/data/site";
import { SERVICES } from "@/data/services";
import { BLOG_ARTICLES } from "@/data/blog";
import {
  AsteriskMark,
  BlogCard,
  BrixButton,
  CtaBanner,
  ProcessStepCard,
  ProjectCard,
  ServiceCard,
  ValueCard,
  revealStyle,
} from "@/components/UI";

export default function HomePage() {
  const featuredArticles = BLOG_ARTICLES.slice(0, 3);

  return (
    <>
      {/* 1. Full-Bleed Inset Architectural Hero (900px desktop) */}
      <section className="brix-frame pt-3 md:pt-4">
        <div className="relative overflow-hidden rounded-[24px] min-h-[760px] md:min-h-[840px] lg:h-[900px] flex flex-col justify-between bg-[#0e0f11]">
          <img
            src={SITE_IMAGES.homeHero}
            alt="Modern architectural residence by Brixentra Group"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,14,20,0.34) 0%, rgba(10,14,20,0.22) 44%, rgba(10,14,20,0.68) 100%)",
            }}
          />

          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-10 pt-[116px] pb-10 md:pb-12 flex flex-col justify-between flex-1">
            {/* Top Row (mount delay: 0.1s) */}
            <div
              data-mount-reveal="y56"
              style={revealStyle(0.1)}
              className="flex flex-col sm:flex-row sm:items-start justify-between gap-4"
            >
              <p className="text-[11px] md:text-[12px] font-semibold tracking-[0.06em] uppercase text-white">
                BUILDING THE FUTURE, TOGETHER
              </p>
              <div className="flex items-center gap-3 text-white">
                <AsteriskMark className="w-5 h-5 shrink-0" />
                <p className="text-[11px] md:text-[12px] font-semibold tracking-[0.06em] uppercase leading-[1.35]">
                  CREATING LASTING VALUE
                  <br />
                  ACROSS TEXAS SINCE 2011
                </p>
              </div>
            </div>

            {/* Monumental Split Display Headline (mount delay: 0.2s) */}
            <div
              data-mount-reveal="y56"
              style={revealStyle(0.2)}
              className="my-10 lg:my-0 flex flex-col"
            >
              <h1 className="brix-display brix-h1-home text-white text-left">
                BUILDING BETTER
              </h1>
              <span
                aria-label="Spaces."
                className="brix-display brix-h1-home text-white text-right block"
              >
                SPACES.
              </span>
            </div>

            {/* Bottom Row + 250+ Proof Card (mount delay: 0.35s) */}
            <div
              data-mount-reveal="y56"
              style={revealStyle(0.35)}
              className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
            >
              <div className="max-w-[500px]">
                <h4 className="brix-display brix-h4 text-white mb-3">
                  Creating Lasting Value.
                </h4>
                <p className="text-[15px] md:text-[16px] leading-[1.55] text-white/85 mb-7">
                  Brixentra Group delivers modern construction solutions built
                  around quality, precision, and trust. From residential
                  developments to commercial projects, we bring your vision to
                  life.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <BrixButton href="/services" variant="light">
                    EXPLORE OUR SERVICES
                  </BrixButton>
                  <BrixButton href="/contact" variant="outline-light">
                    START A PROJECT
                  </BrixButton>
                </div>
              </div>

              {/* 250+ Proof White Card */}
              <div className="rounded-[20px] bg-white p-6 w-full sm:w-[260px] shadow-[0_16px_40px_rgba(14,15,17,0.18)]">
                <h3 className="brix-display brix-h3 text-[#0e0f11] mb-2 tnum">
                  250+
                </h3>
                <p className="text-[13.5px] leading-[1.5] text-[#62666d] mb-5">
                  Projects completed for homeowners, developers, and businesses.
                </p>
                <div className="flex items-center gap-2">
                  {SITE_IMAGES.heroAvatars.map((src, idx) => (
                    <div
                      key={src}
                      className="w-[30px] h-[30px] rounded-full overflow-hidden bg-[#f3f4f6] shrink-0"
                    >
                                  <img
                        src={src}
                        alt={`Brixentra team member ${idx + 1}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. / WHO WE ARE + 4 Stats */}
      <section className="brix-section">
        <div className="brix-container">
          {/* Header (2 exact Framer sibling reveal nodes, delay: 0s) */}
          <div data-reveal="y56" style={revealStyle(0)}>
            <p className="brix-eyebrow text-[#62666d] mb-5">/ WHO WE ARE</p>
          </div>
          <div data-reveal="y56" style={revealStyle(0)}>
            <h2 className="brix-display brix-h2 text-[#0e0f11] mb-10">
              Building with Purpose.
            </h2>
          </div>

          {/* Image Left + Silver Accent Heading Bottom-Right */}
          <div
            data-reveal="y56"
            style={revealStyle(0.1)}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-end mb-12"
          >
            <div className="lg:col-span-6">
              <div className="w-full h-[300px] sm:h-[380px] overflow-hidden rounded-[24px] bg-[#f3f4f6]">
                      <img
                  src={SITE_IMAGES.homeWhoWeAre}
                  alt="Architectural concrete craftsmanship"
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h2 className="brix-display brix-h2 text-[#b9bcc2]">
                / Delivering with Excellence.
              </h2>
            </div>
          </div>

          {/* Story Copy Left + CTA Right */}
          <div
            data-reveal="y56"
            style={revealStyle(0.1)}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-20"
          >
            <p className="text-[17px] md:text-[18px] leading-[1.6] text-[#62666d] max-w-[640px]">
              At Brixentra Group, we believe every great structure begins with a
              clear vision and a commitment to quality. We combine industry
              expertise, thoughtful planning, and reliable execution to deliver
              spaces that stand the test of time. Our team works closely with
              every client to understand their goals, solve challenges, and
              create results that make a lasting difference.
            </p>
            <div className="shrink-0">
              <BrixButton href="/about" variant="dark">
                DISCOVER OUR STORY
              </BrixButton>
            </div>
          </div>

          {/* 4 Stats Row (0 / 0.08 / 0.16 / 0.24 stagger) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {HOME_STATS.map((stat, idx) => (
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

      {/* 3. / WHAT WE DO — 6 Services Grid */}
      <section className="brix-section">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
          >
            <div className="max-w-[780px]">
              <p className="brix-eyebrow text-[#62666d] mb-5">/ WHAT WE DO</p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Complete Construction Solutions, Built Around You.
              </h2>
            </div>
            <div className="shrink-0">
              <BrixButton href="/services" variant="outline">
                VIEW ALL SERVICES
              </BrixButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((service) => (
              <ServiceCard key={service.slug} service={service} delay={0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. / OUR VALUES — Sticky Left + 2x2 White Cards on #f3f4f6 */}
      <section className="brix-section bg-[#f3f4f6]">
        <div className="brix-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-start">
            <div
              data-reveal="y56"
              style={revealStyle(0)}
              className="lg:col-span-5 lg:sticky lg:top-28"
            >
              <p className="brix-eyebrow text-[#62666d] mb-5">/ OUR VALUES</p>
              <h2 className="brix-display brix-h2 text-[#0e0f11] mb-6">
                Strong Foundations. Meaningful Values.
              </h2>
              <p className="text-[16px] leading-[1.55] text-[#62666d] max-w-[400px]">
                The principles that guide every decision we make, from the first
                conversation to the final handover.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {HOME_VALUES.map((val, idx) => (
                <ValueCard
                  key={val.number}
                  label={val.number}
                  title={val.title}
                  body={val.body}
                  variant="default"
                  delay={idx * 0.08}
                  minHeightClass="min-h-[300px]"
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. / FEATURED PROJECTS — 2x2 Showcase */}
      <section className="brix-section">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
          >
            <div className="max-w-[760px]">
              <p className="brix-eyebrow text-[#62666d] mb-5">
                / FEATURED PROJECTS
              </p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Spaces That Reflect Our Commitment.
              </h2>
            </div>
            <div className="shrink-0">
              <BrixButton href="/projects" variant="outline">
                VIEW ALL PROJECTS
              </BrixButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} delay={0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. / OUR APPROACH — 4 Process Step Cards */}
      <section className="brix-section">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[780px] mb-14"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">/ OUR APPROACH</p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              A Clear Process. A Better Building Experience.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOME_APPROACH.map((step, idx) => (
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

      {/* 7. / CLIENT TESTIMONIALS — 3 Editorial Columns on #f3f4f6 */}
      <section className="brix-section bg-[#f3f4f6]">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[760px] mb-16"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">
              / CLIENT TESTIMONIALS
            </p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              Built on Trust. Proven Through Results.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.author}
                data-reveal="y56"
                style={revealStyle(0.05)}
                className="flex flex-col justify-between"
              >
                <div>
                  <h2
                    aria-hidden="true"
                    className="brix-display text-[72px] leading-[0.8] tracking-[-0.05em] text-[#6f8dae] mb-4"
                  >
                    “
                  </h2>
                  <p className="text-[17px] leading-[1.6] text-[#0e0f11] mb-10">
                    {item.quote}
                  </p>
                </div>
                <div className="border-t border-[#e3e5e8] pt-5">
                  <p className="text-[12px] font-semibold tracking-[0.05em] uppercase text-[#0e0f11] mb-1">
                    {item.author}
                  </p>
                  <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#62666d]">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. / BLOG & INSIGHTS — 3 Featured Articles */}
      <section className="brix-section">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
          >
            <div className="max-w-[760px]">
              <p className="brix-eyebrow text-[#62666d] mb-5">
                / BLOG &amp; INSIGHTS
              </p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Ideas, Knowledge &amp; Perspectives.
              </h2>
            </div>
            <div className="shrink-0">
              <BrixButton href="/blog" variant="outline">
                EXPLORE ALL ARTICLES
              </BrixButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <BlogCard key={article.slug} article={article} delay={0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final Full-Photo CTA Banner */}
      <CtaBanner
        eyebrow="LET’S BUILD TOGETHER"
        title="Ready to Build Something Exceptional?"
        description="Whether you’re planning a new home, developing a commercial property, or transforming an existing space, Brixentra Group is ready to help."
        image={SITE_IMAGES.homeCta}
        primaryLabel="LET’S DISCUSS YOUR PROJECT"
        primaryHref="/contact"
        secondaryLabel="CONTACT OUR TEAM"
        secondaryHref="/contact"
      />
    </>
  );
}
