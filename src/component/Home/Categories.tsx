
import getCats from "@/CallApi/GetCats.action";
import Link from "next/link";
import {
  FiArrowRight,
  FiHome,
  FiCoffee,
  FiMusic,
  FiShoppingBag,
} from "react-icons/fi";
import Image from "next/image";

function getCategoryIcon(name: string) {
  const categoryName = name.toLowerCase();

  if (categoryName.includes("home")) return <FiHome />;
  if (categoryName.includes("food")) return <FiCoffee />;
  if (categoryName.includes("music")) return <FiMusic />;
  if (categoryName.includes("fashion")) return <FiShoppingBag />;

  return <FiShoppingBag />;
}

function getCategoryDescription(name: string) {
  const categoryName = name.toLowerCase();

  if (categoryName.includes("home")) return "Decor & Essentials";
  if (categoryName.includes("food")) return "Taste the Goodness";
  if (categoryName.includes("music")) return "Play Your Passion";
  if (categoryName.includes("fashion")) return "For Him & Her";

  return "Discover the Collection";
}

export default async function Categories() {
  const categories = await getCats();

  return (
    <section className="relative overflow-hidden bg-kanz-ivory py-12 md:py-16">

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 md:px-10 lg:px-12">

        {/* Section Heading */}
        <div className="mb-8 flex items-center justify-center gap-4 md:mb-10">
          <span className="h-px w-10 bg-kanz-gold/60 md:w-16" />

          <h2 className="whitespace-nowrap font-heading text-2xl font-medium text-kanz-charcoal sm:text-3xl md:text-4xl">
            Explore Our Categories
          </h2>

          <span className="h-px w-10 bg-kanz-gold/60 md:w-16" />
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-4 md:gap-6">

          {categories.map((category: any) => (
            <Link
              href={`/shop?category=${category._id}`}
              key={category._id}
              className="group block"
            >
              <div className="relative isolate aspect-[4/5] overflow-hidden rounded-t-[85px] rounded-b-[24px] border border-kanz-gold/10 bg-kanz-cream shadow-kanz transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-kanz-hover sm:rounded-t-[110px] md:rounded-t-[125px]">

                {/* Category Image */}
                <Image
                  src={category.image}
                  alt={category.name}
                  
                  fill
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-kanz-charcoal/10" />

                {/* Organic Cream Wave */}
                <div className="absolute inset-x-0 bottom-0 z-[1] h-[43%]">
                  <svg
                    viewBox="0 0 400 180"
                    preserveAspectRatio="none"
                    className="h-full w-full"
                  >
                    <path
                      d="M0 65 C55 5 125 0 190 30 C255 60 320 65 400 20 L400 180 L0 180 Z"
                      fill="#F5EBDD"
                    />
                  </svg>
                </div>

                {/* Category Content */}
                <div className="absolute inset-x-0 bottom-0 z-10 flex h-[39%] flex-col items-center justify-end px-2 pb-4 text-center sm:pb-5">

                  {/* Category Icon */}
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-full border border-kanz-gold/20 bg-kanz-ivory text-kanz-charcoal shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-kanz-gold group-hover:text-white sm:h-10 sm:w-10 md:mb-2.5">
                    <span className="text-base sm:text-lg">
                      {getCategoryIcon(category.name)}
                    </span>
                  </div>

                  {/* Category Name */}
                  <h3 className="font-heading text-base font-semibold text-kanz-charcoal sm:text-lg md:text-xl">
                    {category.name}
                  </h3>

                  {/* Category Description */}
                  <p className="mt-1 text-[9px] font-medium text-kanz-brown sm:text-[10px] md:text-xs">
                    {getCategoryDescription(category.name)}
                  </p>

                  {/* Arrow Button */}
                  <span className="absolute bottom-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-kanz-gold text-white shadow-sm transition-all duration-300 group-hover:translate-x-1 group-hover:bg-kanz-gold-hover sm:bottom-4 sm:right-4 sm:h-8 sm:w-8">
                    <FiArrowRight size={15} />
                  </span>

                </div>
              </div>
            </Link>
          ))}

        </div>
      </div>

      {/* Bottom Decorative Wave */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-full translate-y-[1px]">
        <svg
          viewBox="0 0 1440 65"
          preserveAspectRatio="none"
          className="h-8 w-full md:h-12"
        >
          <path
            d="M0 35 C240 0 390 65 650 35 C900 5 1120 5 1440 35 L1440 65 L0 65 Z"
            fill="#FCF5EA"
          />
        </svg>
      </div>

    </section>
  );
}
