import Image from "next/image";
import Link from "next/link";

import Arrow from "@/components/Common/Arrow";
import { aboutCapabilities } from "@/data/aboutCapabilities";

function StudioLink() {
  const { cta } = aboutCapabilities;

  return (
    <Link
      href={cta.href}
      className="body2 inline-flex items-center gap-2 text-foreground transition-opacity duration-300 hover:opacity-60"
    >
      {cta.label}
      <Arrow
        width={16}
        height={16}
        fill="currentColor"
        className="-rotate-90"
      />
    </Link>
  );
}

export default function AboutCapabilitiesSection() {
  const { label, englishCopy, image, paragraphs } = aboutCapabilities;

  return (
    <section
      aria-labelledby="about-Capabilities-heading"
      className="bg-background px-[16px] pb-20 text-foreground md:px-[30px] md:pb-28 lg:px-[140px] lg:pb-36"
    >
      <h2
        id="about-Capabilities-heading"
        className="about-rise h3 max-w-[20em]"
      >
        {englishCopy}
      </h2>

      <div className="mt-12 grid items-start gap-10 md:mt-16 md:grid-cols-12 md:gap-16 lg:mt-20 lg:gap-24">
        <p
          className="about-rise label1 text-muted md:col-span-2 md:pt-2"
          style={{ animationDelay: "120ms" }}
        >
          {label}
        </p>

        <figure
          className="about-rise w-full max-w-[16rem] md:col-span-4 md:max-w-none lg:col-span-3"
          style={{ animationDelay: "200ms" }}
        >
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 16rem"
              className="object-cover"
            />
          </div>
        </figure>

        <div
          className="about-rise flex flex-col gap-5 md:col-span-6 md:gap-6 lg:col-span-4 lg:pt-2"
          style={{ animationDelay: "280ms" }}
        >
          <p className="body1 font-medium text-muted">{paragraphs[0]}</p>
          <p className="body2 text-subtle">{paragraphs[1]}</p>
          <div className="mt-8 hidden md:block lg:hidden">
            <StudioLink />
          </div>
        </div>

        <div
          className="about-rise md:hidden lg:col-span-3 lg:block lg:justify-self-end lg:pt-2"
          style={{ animationDelay: "360ms" }}
        >
          <StudioLink />
        </div>
      </div>
    </section>
  );
}
