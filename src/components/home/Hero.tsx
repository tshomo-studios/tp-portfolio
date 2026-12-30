import Image from "next/image";
import { assetPath } from "@/lib/assets";
import { RotatingRole } from "./RotatingRole";
import { WaveIllustration } from "./WaveIllustration";

const headline = "font-display text-[3.5rem] leading-[3.875rem] font-bold tracking-[-0.03em] uppercase lg:text-[7.5rem] lg:leading-[8.25rem]";

/**
 * Layout from portfolio-v2: the rotating role and "designer" sit either side
 * of a centred portrait on desktop, and stack above and below it on mobile.
 */
export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100dvh-var(--header-h))] items-center justify-center overflow-hidden px-6 py-12"
    >
      <video
        className="absolute inset-0 size-full object-cover"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        poster="/hero-portrait.png"
        aria-hidden="true"
      >
        <source src="/hero-background.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/40" aria-hidden="true" />

      <div className="relative z-10 grid w-full max-w-300 grid-cols-1 items-center justify-items-center gap-8 lg:grid-cols-[1fr_auto_1fr] lg:gap-12">
        {/* Left: name + rotating role */}
        <div className="flex flex-col items-center lg:items-end">
          <div className="flex flex-col items-center lg:items-start">
            <p className="font-display text-2xl uppercase lg:text-[2rem] lg:leading-[2.625rem]">Thapelo Ramahlo</p>
            <h1 className={`${headline} text-center lg:min-w-[4.2ch] lg:text-left`}>
              <RotatingRole /> <span className="sr-only">designer</span>
            </h1>
          </div>
        </div>

        {/* Centre: portrait with the "Hi" badge */}
        <div className="relative">
          <Image
            src={assetPath("/hero-portrait.png")}
            alt="Portrait of Thapelo Ramahlo"
            width={1024}
            height={1024}
            priority
            sizes="(min-width: 1024px) 340px, 180px"
            className="h-63 w-45 rounded-[20px] object-cover lg:h-119 lg:w-85"
          />
          <div className="absolute -bottom-4 -left-6 flex size-12.5 items-center justify-center overflow-hidden rounded-full bg-accent text-black lg:-bottom-12 lg:-left-15 lg:size-30">
            <div className="h-6 w-6 overflow-hidden lg:h-15 lg:w-15">
              <div className="flex animate-badge-swap flex-col motion-reduce:animate-none">
                <span className="flex h-6 items-center justify-center text-xl lg:h-15 lg:text-[2.5rem]">Hi</span>
                <WaveIllustration className="h-6 w-6 lg:h-15 lg:w-15" />
              </div>
            </div>
          </div>
        </div>

        {/* Right: "designer" + tagline */}
        <div className="flex flex-col items-center gap-4 lg:items-start">
          <p aria-hidden="true" className={headline}>
            Designer
          </p>
          <p className="max-w-87 text-center text-base font-light lg:text-right lg:text-lg">
            I am a South African based designer
          </p>
        </div>
      </div>
    </section>
  );
}
