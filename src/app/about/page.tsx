
import Image from "next/image";
import Link from "next/link";
import {
  FiArrowUpRight,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiHeadphones,
  FiHeart,
} from "react-icons/fi";

const benefits = [
  {
    icon: FiTruck,
    title: "Complimentary Shipping",
    description:
      "Enjoy complimentary shipping on orders over $100, bringing your favorite finds right to your doorstep.",
  },
  {
    icon: FiShield,
    title: "Secure Shopping",
    description:
      "Shop with confidence through a smooth and secure shopping experience.",
  },
  {
    icon: FiRefreshCw,
    title: "Easy Returns",
    description:
      "We want you to love every purchase. Enjoy a simple and convenient return experience.",
  },
  {
    icon: FiHeadphones,
    title: "Dedicated Support",
    description:
      "Our team is always here to help make your shopping journey easier.",
  },
];

export default function AboutPage() {
  return (
    <main className="overflow-hidden bg-kanz-ivory">

      {/* Hero */}
      <section className="relative px-5 pb-20 pt-24 md:px-10 md:pb-32 md:pt-32">
        <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-kanz-gold/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="mb-6 inline-block rounded-full border border-kanz-gold/40 px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-kanz-gold">
            The Story Behind KANZ
          </span>

          <h1 className="font-heading text-5xl font-medium leading-tight text-kanz-charcoal sm:text-6xl md:text-8xl">
            More Than a Store,
            <span className="block italic text-kanz-gold">
              A World of Treasures.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-kanz-gray md:text-base">
            We believe that the little things make life beautiful.
            KANZ brings together thoughtfully selected treasures
            for every corner of your world.
          </p>

          <Link
            href="/shop"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-kanz-charcoal px-8 py-4 text-sm font-medium text-white transition hover:bg-kanz-gold"
          >
            Discover KANZ
            <FiArrowUpRight size={18} />
          </Link>
        </div>
      </section>

      {/* Story */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 md:grid-cols-2 md:gap-20">

          <div className="relative">
            <div className="absolute -left-5 -top-5 h-32 w-32 rounded-tl-[4rem] border-l border-t border-kanz-gold/60" />

            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Image
                src="/Images/kanz-our-story-image.png"
                alt="Discover the KANZ story"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-6 -right-4 rounded-2xl bg-kanz-gold px-7 py-5 text-center shadow-lg md:-right-8">
              <span className="font-heading text-3xl italic text-white">
                KANZ
              </span>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/90">
                A World of Treasures
              </p>
            </div>
          </div>

          <div className="pt-4 md:pt-0">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-kanz-gold">
              Our Story
            </span>

            <h2 className="mt-5 font-heading text-4xl leading-tight text-kanz-charcoal md:text-6xl">
              A Little Something
              <span className="block italic text-kanz-gold">
                for Everyone.
              </span>
            </h2>

            <div className="mt-7 space-y-5 text-sm leading-8 text-kanz-gray md:text-base">
              <p>
                KANZ was created around a simple idea: shopping should be
                more than finding what you need. It should be about
                discovering things that inspire you and make everyday
                moments feel special.
              </p>

              <p>
                From beautiful home essentials and lifestyle finds to
                fashion, food, and music, we bring different worlds
                together in one place.
              </p>

              <p>
                Every collection is an invitation to explore, discover,
                and find something that feels uniquely yours.
              </p>
            </div>

            <div className="mt-9 flex items-center gap-4">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-kanz-cream text-kanz-gold">
                <FiHeart size={21} />
              </span>

              <p className="font-heading text-xl italic text-kanz-charcoal">
                Curated with care, discovered with joy.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative bg-kanz-cream px-5 py-24 md:px-10 md:py-32">
        <div className="absolute left-0 top-0 h-12 w-full rounded-b-[50%] bg-kanz-ivory" />

        <div className="mx-auto max-w-4xl py-6 text-center">
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-kanz-gold">
            Our Philosophy
          </span>

          <h2 className="mt-6 font-heading text-4xl leading-tight text-kanz-charcoal md:text-6xl">
            We believe life is made of
            <span className="block italic text-kanz-gold">
              beautiful little discoveries.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-kanz-gray md:text-base">
            Your home, your style, your everyday rituals, and the things
            you love deserve attention. That is why KANZ brings together
            a diverse world of products in one inspiring destination.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="px-5 py-24 md:px-10 md:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-kanz-gold">
              The KANZ Experience
            </span>

            <h2 className="mt-5 font-heading text-4xl text-kanz-charcoal md:text-5xl">
              Why Choose KANZ?
            </h2>

            <p className="mt-5 text-sm leading-7 text-kanz-gray">
              More than products, we care about every detail of your
              shopping experience.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <div
                  key={benefit.title}
                  className="group rounded-[1.75rem] border border-kanz-border bg-white/60 p-7 transition duration-300 hover:-translate-y-2 hover:border-kanz-gold/50 hover:bg-white"
                >
                  <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-kanz-cream text-kanz-gold transition group-hover:bg-kanz-gold group-hover:text-white">
                    <Icon size={24} />
                  </div>

                  <span className="text-xs font-medium tracking-widest text-kanz-gold">
                    0{index + 1}
                  </span>

                  <h3 className="mt-3 font-heading text-2xl text-kanz-charcoal">
                    {benefit.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-kanz-gray">
                    {benefit.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-5 pb-24 md:px-10 md:pb-32">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-kanz-charcoal px-7 py-16 text-center md:px-16 md:py-24">
          <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full border border-kanz-gold/20" />
          <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full border border-kanz-gold/20" />

          <div className="relative">
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-kanz-gold">
              Your Journey Starts Here
            </span>

            <h2 className="mx-auto mt-6 max-w-3xl font-heading text-4xl leading-tight text-kanz-ivory md:text-6xl">
              Find the treasures
              <span className="block italic text-kanz-gold">
                that make life yours.
              </span>
            </h2>

            <Link
              href="/shop"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-kanz-gold px-8 py-4 text-sm font-semibold text-white transition hover:bg-kanz-gold-hover"
            >
              Start Exploring
              <FiArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}
