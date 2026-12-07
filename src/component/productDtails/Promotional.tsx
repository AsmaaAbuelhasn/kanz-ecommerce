import { FiChevronRight } from 'react-icons/fi'

export default function Promotional() {
  return <>
   <section className="relative mx-4 mb-0 overflow-hidden rounded-t-[100px] bg-kanz-cream md:mx-10">
        <div className="grid min-h-75 items-center gap-6 px-8 py-12 text-center md:grid-cols-3 md:px-14">

          <img
            src="https://images.unsplash.com/photo-1521369909029-2afed882baee?w=700"
            alt="KANZ lifestyle"
            className="hidden h-48 w-full rounded-[70px_20px_70px_20px] object-cover md:block"
          />

          <div>
            <h2 className="font-heading text-4xl md:text-5xl">
              Discover More
            </h2>
            <p className="mb-6 mt-2 font-heading text-xl text-kanz-gray">
              A World of Treasures
            </p>
            <a
              href="/shop"
              className="inline-flex items-center gap-3 rounded-full bg-kanz-gold px-8 py-3 text-sm font-semibold text-kanz-charcoal transition hover:bg-kanz-gold-hover hover:text-white"
            >
              Shop Now <FiChevronRight />
            </a>
          </div>

          <img
            src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=700"
            alt="KANZ collection"
            className="hidden h-48 w-full rounded-[20px_70px_20px_70px] object-cover md:block"
          />

        </div>
      </section>
  </>
}
