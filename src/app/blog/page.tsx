import type { Metadata } from "next";
import { SITE_IMAGES } from "@/data/site";
import { BLOG_ARTICLES } from "@/data/blog";
import {
  BlogCard,
  CtaBanner,
  PageHero,
  revealStyle,
} from "@/components/UI";

export const metadata: Metadata = {
  title: "Blog — BRIXENTRA | Brixentra Group",
  description:
    "Discover construction insights, practical guidance, and fresh perspectives from the Brixentra Group team.",
};

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="INSIGHTS & IDEAS"
        title="Knowledge That Builds Better Projects."
        description="Discover construction insights, practical guidance, and fresh perspectives from the Brixentra Group team."
        image={SITE_IMAGES.blogHero}
      />

      {/* / LATEST ARTICLES */}
      <section className="brix-section">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-16"
          >
            <div className="lg:col-span-7">
              <p className="brix-eyebrow text-[#62666d] mb-5">
                / LATEST ARTICLES
              </p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Explore Our Latest Articles.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[16px] md:text-[17px] leading-[1.6] text-[#62666d]">
                Stay informed with useful ideas and expert perspectives on
                construction, design, planning, and property development.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_ARTICLES.map((article) => (
              <BlogCard key={article.slug} article={article} delay={0.05} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="LET’S BUILD TOGETHER"
        title="Planning Your Next Build?"
        description="Get practical guidance and dependable construction support from our team."
        image={SITE_IMAGES.blogCta}
        primaryLabel="START A CONVERSATION"
        primaryHref="/contact"
      />
    </>
  );
}
