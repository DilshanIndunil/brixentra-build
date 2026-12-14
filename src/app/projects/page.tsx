import type { Metadata } from "next";
import { PROJECTS, SITE_IMAGES } from "@/data/site";
import {
  CtaBanner,
  PageHero,
  ProjectCard,
  revealStyle,
} from "@/components/UI";

export const metadata: Metadata = {
  title: "Projects — BRIXENTRA | Brixentra Group",
  description:
    "Explore a selection of residential and commercial projects delivered with quality, precision, and care across Texas and Colorado.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="OUR PROJECTS"
        title="Spaces That Reflect Our Commitment."
        description="Explore a selection of residential and commercial projects delivered with quality, precision, and care across Texas and Colorado."
        image={SITE_IMAGES.projectsHero}
        ctaLabel="START A PROJECT"
        ctaHref="/contact"
      />

      {/* / FEATURED WORK */}
      <section className="brix-section">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="max-w-[780px] mb-14"
          >
            <p className="brix-eyebrow text-[#62666d] mb-5">/ FEATURED WORK</p>
            <h2 className="brix-display brix-h2 text-[#0e0f11]">
              Residential and Commercial Projects Built to Last.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-14">
            {PROJECTS.map((project) => (
              <ProjectCard key={project.id} project={project} delay={0.05} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="LET’S BUILD TOGETHER"
        title="Ready to Build Something Exceptional?"
        description="Whether you’re planning a new home, developing a commercial property, or transforming an existing space, Brixentra Group is ready to help."
        image={SITE_IMAGES.projectsCta}
        primaryLabel="LET’S DISCUSS YOUR PROJECT"
        primaryHref="/contact"
        secondaryLabel="CONTACT OUR TEAM"
        secondaryHref="/contact"
      />
    </>
  );
}
