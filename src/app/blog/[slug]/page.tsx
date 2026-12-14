import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_ARTICLES } from "@/data/blog";
import {
  BlogCard,
  BrixButton,
  CtaBanner,
  revealStyle,
} from "@/components/UI";

export function generateStaticParams() {
  return BLOG_ARTICLES.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) return { title: "Article Not Found — BRIXENTRA" };
  return {
    title: `${article.title} — BRIXENTRA | Brixentra Group`,
    description: article.subtitle,
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = BLOG_ARTICLES.find((a) => a.slug === slug);
  if (!article) notFound();

  const relatedArticles = BLOG_ARTICLES.filter((a) => a.slug !== article.slug).slice(
    0,
    3
  );

  return (
    <>
      {/* Editorial Article Header */}
      <section className="pt-32 md:pt-40 pb-12">
        <div className="brix-container">
          <div
            data-mount-reveal="y56"
            style={revealStyle(0.1)}
            className="max-w-[960px]"
          >
            <span className="inline-block rounded-full bg-[#f3f4f6] px-3.5 py-1.5 text-[11px] font-medium tracking-[0.06em] uppercase text-[#0e0f11] mb-6">
              {article.category}
            </span>
            <h1 className="brix-display brix-h2 text-[#0e0f11] mb-6">
              {article.title}
            </h1>
            <p className="text-[17px] md:text-[19px] leading-[1.6] text-[#62666d] max-w-[700px] mb-8">
              {article.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-x-8 gap-y-2 border-t border-[#e3e5e8] pt-6 text-[12px] font-medium tracking-[0.06em] uppercase text-[#62666d] tnum">
              <span className="text-[#0e0f11]">{article.author}</span>
              <span>{article.date}</span>
              <span>{article.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Width Rounded Cover Image (620px desktop) */}
      <section className="brix-frame">
        <div
          data-mount-reveal="y56"
          style={revealStyle(0.2)}
          className="w-full h-[340px] sm:h-[480px] lg:h-[620px] overflow-hidden rounded-[24px] bg-[#f3f4f6]"
        >
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* Article Body */}
      <article className="py-24 md:py-28">
        <div className="max-w-[820px] mx-auto px-6 md:px-10 space-y-12">
          {article.sections.map((section) => (
            <div key={section.heading}>
              <h2 className="brix-display text-[28px] md:text-[34px] leading-[1.1] tracking-[-0.03em] text-[#0e0f11] mb-4">
                {section.heading}
              </h2>
              <p className="text-[17px] leading-[1.7] text-[#62666d]">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </article>

      {/* / RELATED ARTICLES */}
      <section className="brix-section border-t border-[#e3e5e8]">
        <div className="brix-container">
          <div
            data-reveal="y56"
            style={revealStyle(0)}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14"
          >
            <div>
              <p className="brix-eyebrow text-[#62666d] mb-5">
                / RELATED ARTICLES
              </p>
              <h2 className="brix-display brix-h2 text-[#0e0f11]">
                Keep Reading.
              </h2>
            </div>
            <div className="shrink-0">
              <BrixButton href="/blog" variant="outline">
                EXPLORE ALL ARTICLES
              </BrixButton>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <BlogCard key={rel.slug} article={rel} delay={0.05} />
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        eyebrow="LET’S BUILD TOGETHER"
        title="Have a Project in Mind?"
        description="Let’s discuss your ideas and find the right construction solution for your next project."
        image={article.ctaImage}
        primaryLabel="START A CONVERSATION"
        primaryHref="/contact"
      />
    </>
  );
}
