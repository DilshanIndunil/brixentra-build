"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND, NAV_LINKS } from "@/data/site";
import { SERVICES } from "@/data/services";
import { BrixLogo } from "./UI";

export function Footer() {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <footer className="brix-frame pb-4">
      <div className="rounded-[24px] bg-[#6f8dae] text-white overflow-hidden">
        <div className="max-w-[1360px] mx-auto px-6 md:px-10 pt-16 md:pt-20 pb-10">
          {/* Top Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Brand & Contact Info */}
            <div className="lg:col-span-5 max-w-[400px]">
              <Link
                href="/"
                aria-label="BRIXENTRA Home"
                className="inline-flex items-center mb-6"
              >
                <BrixLogo variant="light" />
              </Link>
              <p className="text-[16px] leading-[1.55] text-white/95 mb-8">
                {BRAND.tagline}
              </p>
              <div className="flex flex-col gap-2 text-[14px] leading-[1.5] text-white/80">
                <a
                  href={`mailto:${BRAND.email}`}
                  className="hover:text-white transition-colors w-fit"
                >
                  {BRAND.email}
                </a>
                <a
                  href={BRAND.phoneHref}
                  className="hover:text-white transition-colors w-fit"
                >
                  {BRAND.phone}
                </a>
                <p>{BRAND.address}</p>
              </div>
            </div>

            {/* 3 Link Columns */}
            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 lg:pl-16">
              {/* Quick Links */}
              <div>
                <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-white mb-5">
                  QUICK LINKS
                </p>
                <ul className="flex flex-col gap-3">
                  {NAV_LINKS.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className={`text-[14px] transition-colors ${
                          isActive(item.href)
                            ? "text-white font-medium"
                            : "text-white/75 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div>
                <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-white mb-5">
                  SERVICES
                </p>
                <ul className="flex flex-col gap-3">
                  {SERVICES.map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className={`text-[14px] transition-colors ${
                          pathname === `/services/${service.slug}`
                            ? "text-white font-medium"
                            : "text-white/75 hover:text-white"
                        }`}
                      >
                        {service.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Social */}
              <div>
                <p className="text-[11px] font-semibold tracking-[0.06em] uppercase text-white mb-5">
                  SOCIAL
                </p>
                <ul className="flex flex-col gap-3">
                  <li>
                    <a
                      href={BRAND.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-white/75 hover:text-white transition-colors"
                    >
                      Instagram
                    </a>
                  </li>
                  <li>
                    <a
                      href={BRAND.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-white/75 hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                  </li>
                  <li>
                    <a
                      href={BRAND.facebookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[14px] text-white/75 hover:text-white transition-colors"
                    >
                      Facebook
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Giant Full-Bleed Architectural Wordmark */}
          <div className="mt-16 md:mt-20 mb-10 select-none overflow-hidden" aria-hidden="true">
            <svg
              viewBox="0 0 1280 210"
              className="w-full h-auto block"
              role="presentation"
            >
              <text
                x="0"
                y="184"
                textLength="1280"
                lengthAdjust="spacingAndGlyphs"
                fill="#ffffff"
                style={{
                  fontFamily: 'var(--font-inter), "Inter", sans-serif',
                  fontWeight: 600,
                  fontSize: "220px",
                  letterSpacing: "-0.04em",
                }}
              >
                BRIXENTRA
              </text>
            </svg>
          </div>

          {/* Bottom Legal Hairline */}
          <div className="border-t border-white/25 pt-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] font-medium tracking-[0.04em] uppercase text-white/85">
            <p>{BRAND.copyright}</p>
            <div className="flex items-center gap-6">
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                PRIVACY POLICY
              </Link>
              <Link
                href="/contact"
                className="hover:text-white transition-colors"
              >
                TERMS &amp; CONDITIONS
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
