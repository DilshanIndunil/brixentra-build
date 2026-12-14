import { SITE_IMAGES } from "@/data/site";
import { BrixButton, revealStyle } from "@/components/UI";

export default function NotFound() {
  return (
    <section className="brix-frame pt-3 md:pt-4 pb-4">
      <div className="relative overflow-hidden rounded-[24px] min-h-[680px] md:h-[820px] flex flex-col justify-center bg-[#0e0f11]">
        <img
          src={SITE_IMAGES.notFoundHero}
          alt="Construction crane skyline — Page under construction"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(10,14,20,0.34) 0%, rgba(10,14,20,0.44) 55%, rgba(10,14,20,0.68) 100%)",
          }}
        />
        <div className="relative z-10 w-full max-w-[1360px] mx-auto px-6 md:px-10 pt-24 pb-12">
          <div
            data-mount-reveal="y56"
            style={revealStyle(0.15)}
            className="max-w-[780px]"
          >
            <p className="brix-eyebrow text-white/90 mb-5">ERROR 404</p>
            <h1 className="brix-display brix-h2 text-white mb-6">
              Looks Like This Page Is Under Construction.
            </h1>
            <p className="text-[16px] md:text-[17px] leading-[1.55] text-white/85 max-w-[540px] mb-9">
              The page you’re looking for may have been moved, removed, or is
              temporarily unavailable. Don’t worry — let’s help you get back on
              track.
            </p>
            <div className="flex flex-col items-start gap-3">
              <BrixButton href="/" variant="light">
                BACK TO HOMEPAGE
              </BrixButton>
              <BrixButton href="/contact" variant="outline-light">
                CONTACT US
              </BrixButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
