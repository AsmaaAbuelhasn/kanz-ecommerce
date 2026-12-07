
import Link from "next/link";
import { FiArrowLeft } from "react-icons/fi";

export default function SignUpVisual() {
  return (
    <section className="relative hidden min-h-[750px] overflow-hidden rounded-[32px] bg-[#C6A66B] lg:block">

      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=85&w=1200')",
        }}
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#242321]/90 via-[#242321]/20 to-[#242321]/10" />

      {/* Decorative shapes */}
      <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-white/30" />
      <div className="absolute -right-12 -top-12 h-60 w-60 rounded-full border border-white/30" />

      <div className="relative z-10 flex h-full min-h-[750px] flex-col justify-between p-12 text-white">

        {/* Brand */}
        <Link href="/" className="inline-block w-fit">
          <h1 className="font-heading text-6xl tracking-[5px]">
            KANZ
          </h1>
          <p className="mt-1 text-xs tracking-[4px]">
            A WORLD OF TREASURES
          </p>
        </Link>

        {/* Content */}
        <div className="max-w-md pb-10">
          <span className="mb-5 inline-block rounded-full border border-white/50 px-5 py-2 text-xs tracking-[3px]">
            DISCOVER YOUR WORLD
          </span>

          <h2 className="font-heading text-5xl leading-tight">
            Every Treasure
            <br />
            Has a Story.
          </h2>

          <p className="mt-5 max-w-sm text-sm leading-7 text-white/80">
            Join KANZ and explore a carefully curated
            world of beautiful things, unique finds,
            and everyday treasures.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-3 text-sm transition hover:gap-5"
          >
            Explore KANZ
            <FiArrowLeft />
          </Link>
        </div>

        {/* Bottom */}
        <div className="flex items-center justify-between border-t border-white/30 pt-5 text-xs text-white/70">
          <span>A World of Treasures</span>
          <span>© KANZ 2026</span>
        </div>
      </div>
    </section>
  );
}
