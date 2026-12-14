"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/data/site";
import { BrixButton, BrixLogo } from "./UI";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="fixed top-4 left-0 right-0 z-40 px-4 md:px-10 pointer-events-none">
      <div className="max-w-[1280px] mx-auto pointer-events-auto">
        <nav
          aria-label="Primary"
          className="brix-nav-pill h-[68px] rounded-full px-5 md:px-6 flex items-center justify-between"
        >
          <Link
            href="/"
            aria-label="BRIXENTRA Home"
            className="flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6f8dae] rounded-md"
          >
            <BrixLogo variant="dark" />
          </Link>

          {/* Desktop center nav links */}
          <ul className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`text-[14px] font-medium transition-colors duration-300 ${
                      active
                        ? "text-[#6f8dae]"
                        : "text-[#0e0f11] hover:text-[#6f8dae]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Desktop right CTA */}
          <div className="hidden lg:flex items-center">
            <BrixButton href="/contact" variant="dark">
              START A PROJECT
            </BrixButton>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-[#0e0f11] text-white hover:bg-[#6f8dae] transition-colors duration-[450ms] cursor-pointer"
          >
            {menuOpen ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M4.5 4.5L15.5 15.5M15.5 4.5L4.5 15.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path
                  d="M3 6.5H17M3 13.5H17"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </button>
        </nav>

        {/* Mobile Dropdown Panel */}
        {menuOpen && (
          <div className="lg:hidden mt-2 rounded-[24px] bg-white/95 backdrop-blur-xl border border-[#e3e5e8] shadow-[0_20px_48px_rgba(14,15,17,0.14)] p-6">
            <ul className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const active = isActive(item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block py-2.5 text-[18px] font-medium tracking-[-0.02em] transition-colors ${
                        active
                          ? "text-[#6f8dae]"
                          : "text-[#0e0f11] hover:text-[#6f8dae]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="mt-5 pt-5 border-t border-[#e3e5e8]">
              <BrixButton href="/contact" variant="dark" className="w-full">
                START A PROJECT
              </BrixButton>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
