import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { ServiceItem } from "@/data/services";
import type { BlogArticle } from "@/data/blog";
import type { ProjectItem } from "@/data/site";

export function revealStyle(delaySec: number): CSSProperties {
  return { "--reveal-delay": `${delaySec}s` } as CSSProperties;
}

/* Brand Mark: 3 staggered horizontal bricks matching Brixentra verbatim */
export function BrixLogo({
  variant = "dark",
  className = "",
}: {
  variant?: "dark" | "light";
  className?: string;
}) {
  const fill = variant === "dark" ? "#0e0f11" : "#ffffff";
  return (
    <span
      className={`inline-flex items-center gap-2.5 select-none ${className}`}
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 22 22"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <rect x="0" y="1" width="13" height="5" rx="1" fill={fill} />
        <rect x="9" y="8.5" width="13" height="5" rx="1" fill={fill} />
        <rect x="0" y="16" width="13" height="5" rx="1" fill={fill} />
      </svg>
      <span
        className={`text-[17px] font-semibold tracking-[-0.03em] leading-none ${
          variant === "dark" ? "text-[#0e0f11]" : "text-white"
        }`}
      >
        BRIXENTRA
      </span>
    </span>
  );
}

/* 8-ray Architectural Asterisk Icon for Hero Top Right */
export function AsteriskMark({ className = "w-5 h-5 text-white" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      className={className}
      aria-hidden="true"
    >
      <line x1="12" y1="2" x2="12" y2="22" />
      <line x1="2" y1="12" x2="22" y2="12" />
      <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
      <line x1="19.07" y1="4.93" x2="4.93" y2="19.07" />
    </svg>
  );
}

/* Signature Pill Button with 6px -> 18px Dot Expansion (0.45s no-bounce) */
export function BrixButton({
  href,
  children,
  variant = "dark",
  className = "",
  onClick,
  type,
}: {
  href?: string;
  children: ReactNode;
  variant?: "dark" | "light" | "outline" | "outline-light";
  className?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const variantClass =
    variant === "dark"
      ? "brix-btn-dark"
      : variant === "light"
      ? "brix-btn-light"
      : variant === "outline"
      ? "brix-btn-outline"
      : "brix-btn-outline-light";

  const content = (
    <>
      <span>{children}</span>
      <span className="brix-btn-dot" aria-hidden="true" />
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`brix-btn ${variantClass} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type || "button"}
      onClick={onClick}
      className={`brix-btn ${variantClass} ${className}`}
    >
      {content}
    </button>
  );
}

/* Inner Page Inset Rounded Hero (640px desktop, mount y:56 -> 0 at 0.15s) */
export function PageHero({
  eyebrow,
  eyebrowAccent,
  title,
  description,
  image,
  ctaLabel,
  ctaHref,
}: {
  eyebrow: string;
  eyebrowAccent?: string;
  title: string;
  description: string;
  image: string;
  ctaLabel?: string;
  ctaHref?: string;
}) {
  return (
    <section className="brix-frame pt-3 md:pt-4">
      <div className="relative overflow-hidden rounded-[24px] min-h-[520px] md:min-h-[620px] lg:h-[640px] flex flex-col justify-end bg-[#0e0f11]">
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,14,20,0.34) 0%, rgba(10,14,20,0.44) 55%, rgba(10,14,20,0.68) 100%)",
          }}
        />
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-10 pb-12 md:pb-16 pt-32">
          <div
            data-mount-reveal="y56"
            style={revealStyle(0.15)}
            className="max-w-[980px]"
          >
            <p className="brix-eyebrow text-white/90 mb-5">
              {eyebrowAccent ? (
                <>
                  <span className="text-white/70">{eyebrow} </span>
                  <span className="text-white">{eyebrowAccent}</span>
                </>
              ) : (
                eyebrow
              )}
            </p>
            <h1 className="brix-display brix-h2 text-white mb-6">{title}</h1>
            <p className="text-[16px] md:text-[17px] leading-[1.55] text-white/85 max-w-[560px]">
              {description}
            </p>
            {ctaLabel && ctaHref && (
              <div className="mt-8">
                <BrixButton href={ctaHref} variant="light">
                  {ctaLabel}
                </BrixButton>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Service Card (0.45s: bg #f3f4f6 -> #dce4ee, img scale 1.06, dot 6 -> 18px) */
export function ServiceCard({
  service,
  useServicesPageDesc = false,
  delay = 0.05,
}: {
  service: ServiceItem;
  useServicesPageDesc?: boolean;
  delay?: number;
}) {
  const description = useServicesPageDesc
    ? service.servicesPageDesc
    : service.homeDesc;

  return (
    <div data-reveal="y56" style={revealStyle(delay)} className="h-full">
      <Link href={`/services/${service.slug}`} className="brix-service-card">
        <div className="w-full h-[240px] overflow-hidden rounded-[16px] bg-[#e3e5e8] mb-5">
            <img
            src={service.image}
            alt={service.title}
            className="brix-service-img"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col flex-1 justify-between px-2">
          <div>
            <p className="text-[12px] font-medium text-[#62666d] tracking-[0.04em] mb-3 tnum">
              {service.number}
            </p>
            <h4 className="brix-display brix-h4 text-[#0e0f11] mb-3">
              {service.title}
            </h4>
            <p className="text-[15px] leading-[1.55] text-[#62666d] mb-8">
              {description}
            </p>
          </div>
          <div className="inline-flex items-center gap-3 text-[12px] font-medium tracking-[0.05em] uppercase text-[#0e0f11]">
            <span>EXPLORE SERVICE</span>
            <span className="brix-service-dot" aria-hidden="true" />
          </div>
        </div>
      </Link>
    </div>
  );
}

/* Project Card (0.45s: image scale 1 -> 1.05, 630x478 architectural ratio) */
export function ProjectCard({
  project,
  delay = 0.05,
}: {
  project: ProjectItem;
  delay?: number;
}) {
  return (
    <div data-reveal="y56" style={revealStyle(delay)}>
      <article className="brix-project-card">
        <div className="w-full aspect-[630/478] overflow-hidden rounded-[24px] bg-[#f3f4f6]">
            <img
            src={project.image}
            alt={project.title}
            className="brix-project-img"
            loading="lazy"
          />
        </div>
        <div className="pt-1">
          <p className="brix-eyebrow text-[#62666d] mb-3">{project.meta}</p>
          <h3 className="brix-display brix-h3 text-[#0e0f11] mb-3">
            {project.title}
          </h3>
          <p className="text-[15px] leading-[1.55] text-[#62666d] max-w-[540px]">
            {project.description}
          </p>
        </div>
      </article>
    </div>
  );
}

/* Process Step Card (0.45s: bg #f3f4f6 -> #dce4ee, rule 28px -> 80px) */
export function ProcessStepCard({
  number,
  title,
  body,
  delay = 0,
}: {
  number: string;
  title: string;
  body: string;
  delay?: number;
}) {
  return (
    <div data-reveal="y56" style={revealStyle(delay)} className="h-full">
      <div className="brix-process-card">
        <p className="brix-display text-[64px] md:text-[72px] leading-[0.95] tracking-[-0.05em] text-[#6f8dae] tnum">
          {number}
        </p>
        <div className="mt-14">
          <div className="brix-process-rule mb-5" aria-hidden="true" />
          <h4 className="brix-display brix-h4 text-[#0e0f11] mb-3">{title}</h4>
          <p className="text-[15px] leading-[1.55] text-[#62666d]">{body}</p>
        </div>
      </div>
    </div>
  );
}

/* Value / Mission / Vision / Expertise Card (0.45s + corner dot 8px -> 28px) */
export function ValueCard({
  label,
  title,
  body,
  variant = "default",
  delay = 0,
  minHeightClass = "min-h-[280px]",
}: {
  label: string;
  title: string;
  body: string;
  variant?: "default" | "filled" | "dark";
  delay?: number;
  minHeightClass?: string;
}) {
  const variantClass =
    variant === "dark"
      ? "brix-value-dark"
      : variant === "filled"
      ? "brix-value-filled"
      : "brix-value-default";

  const isDark = variant === "dark";

  return (
    <div data-reveal="y56" style={revealStyle(delay)} className="h-full">
      <div className={`brix-value-card ${variantClass} ${minHeightClass}`}>
        <div className="flex items-center justify-between gap-4">
          <span
            className={`text-[12px] font-medium uppercase tracking-[0.06em] tnum ${
              isDark ? "text-white/70" : "text-[#62666d]"
            }`}
          >
            {label}
          </span>
          <span className="brix-value-dot" aria-hidden="true" />
        </div>
        <div className="mt-16">
          <h4
            className={`brix-display brix-h4 mb-3 ${
              isDark ? "text-white" : "text-[#0e0f11]"
            }`}
          >
            {title}
          </h4>
          <p
            className={`text-[15px] leading-[1.55] ${
              isDark ? "text-white/80" : "text-[#62666d]"
            }`}
          >
            {body}
          </p>
        </div>
      </div>
    </div>
  );
}

/* Why Choose Us List Row (0.45s: padding-left 0 -> 16px, title -> #6f8dae) */
export function ListRow({
  number,
  title,
  body,
  delay = 0,
}: {
  number: string;
  title: string;
  body: string;
  delay?: number;
}) {
  return (
    <div data-reveal="y56" style={revealStyle(delay)}>
      <div className="brix-list-row">
        <span className="text-[12px] font-medium tracking-[0.05em] text-[#62666d] tnum">
          {number}
        </span>
        <h3 className="brix-display brix-h3 brix-list-title">{title}</h3>
        <p className="text-[15px] leading-[1.55] text-[#62666d] col-start-2 lg:col-start-auto">
          {body}
        </p>
      </div>
    </div>
  );
}

/* Blog Card (0.45s: bg #f3f4f6 -> #dce4ee, image scale 1.06) */
export function BlogCard({
  article,
  delay = 0.05,
}: {
  article: BlogArticle;
  delay?: number;
}) {
  return (
    <div data-reveal="y56" style={revealStyle(delay)} className="h-full">
      <Link href={`/blog/${article.slug}`} className="brix-blog-card">
        <div className="w-full h-[250px] overflow-hidden rounded-[16px] bg-[#e3e5e8] mb-5">
            <img
            src={article.image}
            alt={article.title}
            className="brix-blog-img"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col flex-1 justify-between px-2">
          <div>
            <span className="inline-block rounded-full bg-white px-3 py-1.5 text-[11px] font-medium tracking-[0.05em] uppercase text-[#0e0f11] mb-4">
              {article.category}
            </span>
            <h4 className="brix-display brix-h4 text-[#0e0f11] mb-8">
              {article.title}
            </h4>
          </div>
          <p className="text-[12px] font-medium tracking-[0.04em] uppercase text-[#62666d] tnum">
            {article.shortDate} · {article.readTime}
          </p>
        </div>
      </Link>
    </div>
  );
}

/* Team Card (/about, 0.45s: grayscale(1) -> grayscale(0) + scale 1 -> 1.04) */
export function TeamCard({
  name,
  role,
  image,
  delay = 0.05,
}: {
  name: string;
  role: string;
  image: string;
  delay?: number;
}) {
  return (
    <div data-reveal="y56" style={revealStyle(delay)}>
      <article className="brix-team-card">
        <div className="w-full aspect-[308/393] overflow-hidden rounded-[20px] bg-[#f3f4f6]">
            <img
            src={image}
            alt={name}
            className="brix-team-img"
            loading="lazy"
          />
        </div>
        <div>
          <h4 className="brix-display brix-h4 text-[#0e0f11] mb-1.5">{name}</h4>
          <p className="text-[11px] font-medium tracking-[0.06em] uppercase text-[#62666d]">
            {role}
          </p>
        </div>
      </article>
    </div>
  );
}

/* Inset Rounded Full-Photo Architectural CTA Banner (600px desktop) */
export function CtaBanner({
  eyebrow = "LET’S BUILD TOGETHER",
  title,
  description,
  image,
  primaryLabel,
  primaryHref = "/contact",
  secondaryLabel,
  secondaryHref = "/contact",
}: {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  primaryLabel: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="brix-frame pb-4">
      <div data-reveal="y56" style={revealStyle(0)}>
        <div className="relative overflow-hidden rounded-[24px] min-h-[500px] md:h-[600px] flex flex-col justify-center bg-[#0e0f11]">
            <img
            src={image}
            alt={title}
            className="absolute inset-0 h-full w-full object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, rgba(10,14,20,0.34) 0%, rgba(10,14,20,0.48) 55%, rgba(10,14,20,0.68) 100%)",
            }}
          />
          <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-10 py-16">
            <div className="max-w-[780px]">
              <p className="brix-eyebrow text-white/90 mb-5">{eyebrow}</p>
              <h2 className="brix-display brix-h2 text-white mb-6">{title}</h2>
              <p className="text-[16px] md:text-[17px] leading-[1.55] text-white/85 max-w-[540px] mb-9">
                {description}
              </p>
              <div className="flex flex-col items-start gap-3">
                <BrixButton href={primaryHref} variant="light">
                  {primaryLabel}
                </BrixButton>
                {secondaryLabel && (
                  <BrixButton href={secondaryHref} variant="outline-light">
                    {secondaryLabel}
                  </BrixButton>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
