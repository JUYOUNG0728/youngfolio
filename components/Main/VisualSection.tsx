"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";

const HeroGlass = dynamic(() => import("@/components/Main/HeroGlass"), {
  ssr: false,
});

type VisualSectionProps = {
  sectionStyle: {
    horizontalPaddingStyle: string;
    verticalPaddingStyle: string;
  };
};

export default function VisualSection(_props: VisualSectionProps) {
  const heroRef = useRef<HTMLElement>(null);

  return (
    <section
      ref={heroRef}
      className="relative h-[100dvh] w-full overflow-hidden bg-background text-foreground"
    >
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <h2
          className="absolute left-5 top-20 md:left-[30px] md:top-[100px] lg:left-5 lg:top-[120px]"
          aria-label="Everyday objects redefined by Makers"
        >
          <span className="block" data-hero-refract>
            <span data-hero-refract-text className="h1 block whitespace-nowrap">
              BEYOND
            </span>
          </span>
          <span className="block" data-hero-refract>
            <span data-hero-refract-text className="h1 block whitespace-nowrap">
              ORDINARY
            </span>
          </span>
        </h2>

        <div className="absolute bottom-5 right-5 flex flex-col items-end gap-4 text-right md:bottom-6 md:right-[30px] lg:right-5">
          <div className="relative z-[3] text-foreground pb-4 md:pb-8 lg:pb-12">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100"
              height="100"
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
              className="w-10 h-10 md:w-16 md:h-16 lg:w-[100px] lg:h-[100px]"
            >
              <path
                d="M54.9998 80.86L85.3548 50.505L92.4248 57.575L49.9998 100L46.4648 96.465L7.57481 57.575L14.6448 50.505L44.9998 80.86L44.9998 6.5036e-06L54.9998 7.37783e-06L54.9998 80.86Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <p
            className="body1"
            aria-label="A collective of Makers creating categories the world has never seen"
          >
            <span className="block" data-hero-refract>
              <span data-hero-refract-text className="block whitespace-nowrap">
                WITH EVERY STEP FORWARD,
              </span>
            </span>
            <span className="block" data-hero-refract>
              <span data-hero-refract-text className="block whitespace-nowrap">
                I EVOLVE, INNOVATE, AND CREATE SOMETHING NEW.
              </span>
            </span>
          </p>
          <div className="h1 whitespace-nowrap">
            <span className="block" data-hero-refract>
              <span data-hero-refract-text className="block">
                DARE TO
              </span>
            </span>
            <span className="block" data-hero-refract>
              <span data-hero-refract-text className="block">
                EVOLVE
              </span>
            </span>
          </div>
        </div>
      </div>

      <HeroGlass heroRef={heroRef} />

      <div className="body3 hidden gap-3 absolute bottom-5 left-5 z-[3] text-foreground md:grid md:grid-cols-2 md:bottom-8 md:left-[30px] lg:left-5">
        <span className="border border-foreground px-6 py-4 rounded-full">
          DESIGNER JUYOUNG
        </span>
        <span className="border border-foreground px-6 py-4 rounded-full">
          PORTFOLIO WEBSITE
        </span>
      </div>
    </section>
  );
}
