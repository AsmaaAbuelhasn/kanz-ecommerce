"use client"

export default function Newsletter() {
  return (
    <section className="px-5 py-20 text-center md:py-28">
      <p className="mb-4 text-xs tracking-[4px] text-kanz-gold">
        STAY IN THE WORLD OF KANZ
      </p>

      <h2 className="font-heading text-4xl text-kanz-charcoal md:text-5xl">
        A Little Something Special.
      </h2>

      <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-kanz-gray">
        Subscribe to receive updates on new arrivals,
        exclusive offers, and inspiring discoveries.
      </p>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="mx-auto mt-8 flex max-w-lg flex-col gap-3 sm:flex-row"
      >
        <input
          type="email"
          placeholder="Enter your email address"
          className="min-w-0 flex-1 border border-kanz bg-transparent px-5 py-4 text-sm text-kanz-charcoal outline-none placeholder:text-kanz-gray focus:border-kanz-gold"
        />

        <button
          type="submit"
          className="bg-kanz-charcoal px-8 py-4 text-xs tracking-[2px] text-white transition-colors hover:bg-kanz-gold"
        >
          SUBSCRIBE
        </button>
      </form>
    </section>
  )
}
