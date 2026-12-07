
import Link from "next/link";
import Image from "next/image";
import getCats from "@/CallApi/GetCats.action";
import {
  FiArrowUpRight,
  FiArrowRight,
  FiShoppingBag,
} from "react-icons/fi";

export default async function CategoriesPage() {
  const categories = await getCats();

  return (
    <main className="min-h-screen bg-kanz-ivory">
      {/* Hero */}
      <section className="relative overflow-hidden px-5 pb-16 pt-20 md:px-10 md:pb-24 md:pt-28">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-kanz-gold/10 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-kanz-cream blur-3xl" />

        <div className="relative mx-auto max-w-7xl text-center">
          <span className="mb-5 inline-block rounded-full border border-kanz-gold/40 px-5 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-kanz-gold">
            Discover KANZ
          </span>

          <h1 className="font-heading text-5xl font-medium leading-tight text-kanz-charcoal md:text-7xl">
            Explore Our
            <span className="block italic text-kanz-gold">
              Collections
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-sm leading-7 text-kanz-gray md:text-base">
            A world of treasures, carefully selected for every part of your
            lifestyle. Find something special in every collection.
          </p>

          <div className="mx-auto mt-8 flex items-center justify-center gap-3 text-sm text-kanz-gray">
            <Link href="/" className="transition hover:text-kanz-gold">
              Home
            </Link>
            <FiArrowRight className="text-kanz-gold" />
            <span className="font-medium text-kanz-charcoal">
              Categories
            </span>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="px-5 pb-24 md:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-kanz-gold">
                Find Your Something
              </p>
              <h2 className="font-heading text-3xl text-kanz-charcoal md:text-4xl">
                Browse by Category
              </h2>
            </div>

            <p className="text-sm text-kanz-gray">
              {categories?.length ?? 0} collections to explore
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {categories?.map((category: any, index: number) => (
              <Link
                key={category._id}
                href={`/shop?category=${category._id}`}
                className="group relative overflow-hidden rounded-[2rem] bg-kanz-cream"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />

                  <span className="absolute left-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/20 text-sm text-white backdrop-blur-md">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                    <div>
                      <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-kanz-gold">
                        Explore Collection
                      </p>

                      <h3 className="font-heading text-3xl font-medium text-white md:text-4xl">
                        {category.name}
                      </h3>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-kanz-ivory text-kanz-charcoal transition duration-300 group-hover:-translate-y-1 group-hover:bg-kanz-gold group-hover:text-white">
                      <FiArrowUpRight size={20} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Banner */}
      <section className="px-5 pb-20 md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 rounded-[2rem] bg-kanz-charcoal px-8 py-12 text-center md:flex-row md:px-14 md:text-left">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-kanz-gold">
              Your Next Favorite Find
            </p>

            <h2 className="font-heading text-3xl text-kanz-ivory md:text-4xl">
              There is always more to discover.
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex shrink-0 items-center gap-3 rounded-full bg-kanz-gold px-7 py-4 text-sm font-semibold text-white transition hover:bg-kanz-gold-hover"
          >
            Explore All Products
            <FiShoppingBag size={18} />
          </Link>
        </div>
      </section>
    </main>
  );
}
