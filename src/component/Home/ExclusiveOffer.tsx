
import Link from "next/link";
import {
  FiArrowRight,
  FiStar,
} from "react-icons/fi";
import Image from "next/image";

export default function ExclusiveOffer() {
  return (
    <section className="bg-kanz-ivory px-5 py-12 md:px-10 md:py-16 lg:px-12">
      <div className="relative mx-auto max-w-[1440px]">

        {/* Main Banner */}
        <div className="group relative min-h-[390px] overflow-hidden rounded-[32px] bg-kanz-charcoal md:min-h-[440px] md:rounded-[45px]">

          {/* Background Image */}
          <Image
            src="/Images/exclusiveOffer.png"
            alt="Discover the KANZ collection"
            width={1440}
            height={440}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#29231F]/95 via-[#29231F]/75 to-[#29231F]/10" />

          {/* Decorative Shapes */}
          <div className="pointer-events-none absolute -right-20 -top-32 h-[340px] w-[340px] rounded-full border border-[#E4C78D]/30 md:h-[460px] md:w-[460px]" />

          <div className="pointer-events-none absolute -right-10 -top-20 h-[260px] w-[260px] rounded-full border border-[#E4C78D]/20 md:h-[360px] md:w-[360px]" />

          <div className="relative z-10 flex min-h-[390px] items-center px-7 py-14 sm:px-12 md:min-h-[440px] md:px-16 lg:px-20">

            <div className="max-w-[600px]">

              {/* Eyebrow */}
              <div className="mb-6 flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D6A24A]/50 text-[#E4C78D]">
                  <FiStar size={15} />
                </span>

                <p className="text-[10px] font-medium tracking-[4px] text-[#E4C78D] sm:text-xs">
                  SOMETHING SPECIAL FOR YOU
                </p>
              </div>

              {/* Heading */}
              <h2 className="font-heading text-4xl leading-[1.15] text-[#FFF8EF] sm:text-5xl md:text-6xl lg:text-7xl">
                Discover More.
                <br />
                <span className="text-[#D6A24A]">
                  Love Every Find.
                </span>
              </h2>

              {/* Description */}
              <p className="mt-5 max-w-md text-sm leading-7 text-[#FFF8EF]/80 md:text-base">
                From everyday essentials to little treasures,
                explore a world of products made to inspire your lifestyle.
              </p>

              {/* CTA */}
              <Link
                href="/shop"
                className="group/btn mt-8 inline-flex items-center gap-4 rounded-full bg-[#C58B35] px-7 py-3.5 text-xs font-semibold tracking-[1px] text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#A96F22] hover:shadow-xl sm:px-9 sm:py-4"
              >
                EXPLORE THE COLLECTION

                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/20 transition-transform duration-300 group-hover/btn:translate-x-1">
                  <FiArrowRight size={15} />
                </span>
              </Link>

              {/* Bottom Caption */}
              <p className="mt-7 text-[10px] tracking-[2px] text-[#FFF8EF]/55">
                HOME & LIVING · FOOD · MUSIC · FASHION
              </p>

            </div>
          </div>

          {/* Gold Bottom Accent */}
          <div className="absolute bottom-0 left-0 h-[3px] w-full bg-gradient-to-r from-transparent via-[#D6A24A] to-transparent opacity-70" />

        </div>
      </div>
    </section>
  );
}
