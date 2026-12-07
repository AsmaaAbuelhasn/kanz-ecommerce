
import { FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";

export default function OurStory() {
  return (
    <section className="relative overflow-hidden bg-kanz-cream py-20 md:py-28">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 md:grid-cols-2 md:gap-20 md:px-12">

        {/* Image */}
        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[70px] border-l border-t border-kanz-gold/60" />

          <div className="relative overflow-hidden rounded-tl-[150px] rounded-br-[150px] rounded-tr-[30px] rounded-bl-[30px] bg-kanz-sage shadow-kanz">
            <Image
              src="/Images/kanz-our-story-image.png"
              alt="KANZ brand story"
              width={560}
              height={560}
              className="aspect-[5/4] w-full object-cover transition-transform duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-kanz-charcoal/5" />
          </div>

          <div className="absolute -bottom-7 -right-5 flex h-28 w-28 flex-col items-center justify-center rounded-full border-4 border-kanz-cream bg-kanz-gold text-center text-kanz-charcoal shadow-kanz md:h-32 md:w-32">
            <span className="font-heading text-3xl font-semibold">KANZ</span>
            <span className="text-[8px] tracking-[2px]">SINCE 2026</span>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-xl">
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-kanz-gold" />
            <p className="text-xs tracking-[4px] text-kanz-gold">
              THE KANZ EXPERIENCE
            </p>
          </div>

          <h2 className="font-heading text-5xl leading-[1.15] text-kanz-charcoal md:text-6xl">
            More Than Shopping,
            <span className="block italic text-kanz-gold">
              It's Discovery.
            </span>
          </h2>

          <p className="mt-7 text-sm leading-8 text-kanz-gray">
            At KANZ, we believe that every treasure tells a story.
            Our world brings together carefully selected pieces
            that celebrate beauty, quality, and individuality.
          </p>

          <p className="mt-4 text-sm leading-8 text-kanz-gray">
            From home essentials and delicious finds to fashion
            and music, we make discovering something special
            simple, inspiring, and memorable.
          </p>

          <Link
            href="/about"
            className="group mt-9 inline-flex items-center gap-3 rounded-full bg-kanz-charcoal px-7 py-4 text-xs font-semibold tracking-[2px] text-kanz-gold transition-all duration-300 hover:-translate-y-1 hover:bg-kanz-gold"
          >
            DISCOVER OUR STORY
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>

      {/* Decorative shape */}
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-kanz-blush/40 blur-3xl" />
    </section>
  );
}
