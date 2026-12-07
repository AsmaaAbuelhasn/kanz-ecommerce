
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiStar } from "react-icons/fi";


const heroImages = [
  {
    src: "/Images/header1.avif",
    alt: "Home and Living",
    shape: "rounded-tl-[100px] rounded-br-[35px]",
  },
  {
    src: "/Images/header2.avif",
    alt: "Food and Drinks",
    shape: "rounded-tr-[90px] rounded-bl-[35px]",
  },
  {
    src: "/Images/header3.avif",
    alt: "Fashion",
    shape: "rounded-bl-[90px] rounded-tr-[35px]",
  },
  {
    src: "/Images/header4.avif",
    alt: "Music and Instruments",
    shape: "rounded-br-[100px] rounded-tl-[35px]",
  },
];


export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-kanz-ivory">

      <div className="relative mx-auto min-h-[650px] max-w-[1600px] lg:min-h-[590px]">

        {/* Images Collage */}
       
<div className="relative h-[360px] overflow-hidden px-3 pt-3 sm:h-[430px] lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[65%] lg:px-0 lg:pt-0">

  <div className="grid h-full grid-cols-2 grid-rows-2 gap-3">

    {heroImages.map((item) => (
      <div
        key={item.alt}
        className={`group relative min-h-0 overflow-hidden bg-kanz-cream ${item.shape}`}
      >
        <Image
          src={item.src}
          alt={item.alt}
          fill
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-kanz-charcoal/5" />
      </div>
    ))}

  </div>

  {/* Decorative Badge */}
  <div className="absolute bottom-7 right-7 z-10 flex h-24 w-24 rotate-[-8deg] flex-col items-center justify-center rounded-[25px] bg-kanz-gold text-center text-kanz-ivory shadow-xl sm:bottom-10 sm:right-10 sm:h-28 sm:w-28 lg:bottom-12 lg:right-12">
    <span className="text-[10px] tracking-[2px]">A WORLD</span>
    <span className="text-[10px] tracking-[2px]">OF TREASURES</span>
    <FiStar className="mt-2 text-lg" />
  </div>

</div>

        {/* Organic Ivory Shape */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] hidden w-[55%] lg:block">
          <svg
            viewBox="0 0 800 650"
            preserveAspectRatio="none"
            className="h-full w-full"
          >
            <path
              d="M0 0 H690 C620 90 570 160 610 245 C650 335 710 380 625 465 C545 550 390 620 0 650 Z"
              fill="#FFF8EF"
            />

            <path
              d="M690 0 C620 90 570 160 610 245"
              fill="none"
              stroke="#C58B35"
              strokeWidth="1.5"
            />

            <path
              d="M625 465 C545 550 390 620 0 650"
              fill="none"
              stroke="#C58B35"
              strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Hero Content */}
        <div className="relative z-10 flex min-h-[300px] items-center px-6 pb-12 pt-10 sm:px-10 lg:min-h-[590px] lg:w-[53%] lg:px-12 lg:py-20 xl:px-16">

          <div className="max-w-[540px]">

            <div className="mb-5 flex items-center gap-3">
              <FiStar className="text-2xl text-kanz-gold" />

              <p className="text-[10px] font-medium tracking-[4px] text-kanz-charcoal sm:text-xs">
                DISCOVER
              </p>
            </div>

            <h1 className="font-heading text-5xl leading-[1.08] text-kanz-charcoal sm:text-6xl lg:text-7xl xl:text-[82px]">
              Your World
              <br />
              with{" "}
              <span className="text-kanz-gold">
                KANZ
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-7 text-kanz-charcoal sm:text-base">
              Everything You Love, All in One Place.
            </p>

            <Link
              href="/shop"
              className="group mt-8 inline-flex items-center gap-4 rounded-full bg-kanz-gold px-7 py-3.5 text-xs font-semibold text-white shadow-kanz transition-all duration-300 hover:-translate-y-1 hover:bg-kanz-gold-hover hover:shadow-kanz-hover"
            >
              Explore Now

              <FiArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

          </div>
        </div>
      </div>

      {/* Bottom Organic Wave */}
      <div className="relative z-20 -mt-1 w-full">
        <svg
          viewBox="0 0 1440 75"
          preserveAspectRatio="none"
          className="h-10 w-full sm:h-14 md:h-[70px]"
        >
          <path
            d="M0 20 C180 80 310 75 480 30 C650 -5 760 75 930 48 C1120 15 1280 10 1440 45 L1440 75 L0 75 Z"
            fill="#F5EBDD"
          />
        </svg>
      </div>

    </section>
  );
}
