"use client";

import Link from "next/link";
import {
  FiArrowLeft,
  FiCompass,
  FiHome,
  FiSearch,
  FiStar,
} from "react-icons/fi";

export default function NotFound() {
  return (
    <main className="relative flex min-h-[85vh] items-center justify-center overflow-hidden bg-kanz-ivory px-5 py-20">

      {/* Decorative Background */}
      <div className="pointer-events-none absolute -left-32 -top-32 h-80 w-80 rounded-full bg-kanz-gold/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-kanz-cream blur-3xl" />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">

        {/* Decorative Icon */}
        <div className="mx-auto mb-8 flex h-20 w-20 rotate-[-10deg] items-center justify-center rounded-[28px] border border-kanz-gold/40 bg-white shadow-lg">
          <FiCompass className="text-4xl text-kanz-gold" />
        </div>

        {/* 404 */}
        <div className="relative mb-4">
          <h1 className="font-heading text-[130px] font-medium leading-none text-kanz-gold sm:text-[190px]">
            404
          </h1>

          <FiStar className="absolute right-[18%] top-5 text-2xl text-kanz-gold/70" />
          <FiStar className="absolute bottom-5 left-[18%] text-lg text-kanz-gold/50" />
        </div>

        {/* Content */}
        <p className="mb-4 text-[10px] font-semibold tracking-[5px] text-kanz-gold sm:text-xs">
          LOST IN THE WORLD OF TREASURES
        </p>

        <h2 className="font-heading text-3xl text-kanz-charcoal sm:text-5xl">
          Oops! Treasure Not Found
        </h2>

        <p className="mx-auto mt-5 max-w-md text-sm leading-8 text-kanz-gray sm:text-base">
          It looks like this page has wandered off.
          Don't worry, there are plenty of beautiful treasures waiting for you at KANZ.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">

          <Link
            href="/"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-kanz-gold px-8 py-4 text-xs font-semibold text-white shadow-kanz transition-all duration-300 hover:-translate-y-1 hover:bg-kanz-gold-hover hover:shadow-kanz-hover sm:w-auto"
          >
            <FiHome className="text-base" />
            Back to Home
          </Link>

          <Link
            href="/shop"
            className="group inline-flex w-full items-center justify-center gap-3 rounded-full border border-kanz-gold/50 bg-white px-8 py-4 text-xs font-semibold text-kanz-charcoal transition-all duration-300 hover:-translate-y-1 hover:border-kanz-gold hover:bg-kanz-cream sm:w-auto"
          >
            Explore Shop
            <FiArrowLeft className="rotate-180 transition-transform group-hover:translate-x-1" />
          </Link>

        </div>

        {/* Footer Text */}
        <div className="mt-16 flex items-center justify-center gap-3">
          <span className="h-px w-10 bg-kanz-gold/40" />
          <span className="text-[10px] tracking-[3px] text-kanz-gray">
            KANZ · A WORLD OF TREASURES
          </span>
          <span className="h-px w-10 bg-kanz-gold/40" />
        </div>

      </div>
    </main>
  );
}