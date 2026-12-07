
import getProducts from "@/CallApi/GetProducts.action";
import {
  FiArrowRight,
  FiShoppingBag,
  FiTag,
} from "react-icons/fi";
import Link from "next/link";
import Image from "next/image";
import AddToCart from "../AddToCartButton/AddToCart";

export default async function SpecialOffers() {
  const products = await getProducts();

  const saleProducts = products.filter(
    (product) =>
      Number(product.priceAfterDiscount) > 0 &&
      Number(product.priceAfterDiscount) < Number(product.price)
  );

  return (
    <section className="relative overflow-hidden bg-kanz-cream py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-12">

        {/* Heading */}
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-kanz-gold" />
              <p className="text-xs tracking-[4px] text-kanz-gold">
                EXCLUSIVE OFFERS
              </p>
            </div>

            <h2 className="font-heading text-4xl text-kanz-charcoal md:text-5xl">
              Special Offers
              <span className="ml-2 italic text-kanz-gold">For You.</span>
            </h2>

            <p className="mt-3 text-sm text-kanz-gray">
              Discover something special at an even better price.
            </p>
          </div>

          <Link
            href="/shop"
            className="group inline-flex items-center gap-3 rounded-full border border-kanz-gold px-6 py-3 text-[10px] font-semibold tracking-[1.5px] text-kanz-charcoal transition-all duration-300 hover:bg-kanz-gold hover:text-white"
          >
            VIEW ALL PRODUCTS
            <FiArrowRight className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Products */}
        {saleProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {saleProducts.map((product) => {
              const discount = Math.round(
                ((Number(product.price) -
                  Number(product.priceAfterDiscount)) /
                  Number(product.price)) *
                100
              );

              return (
                <div key={product.id} className="group">
                  {/* Product Image */}
                  <div className="relative aspect-[3/4] overflow-hidden rounded-tl-[65px] rounded-br-[35px] rounded-tr-[18px] rounded-bl-[18px] bg-kanz-ivory shadow-kanz">

                    <Image
                      src={product.imageCover}
                      alt={product.title}
                      fill
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />

                    {/* Discount Badge */}
                    <span className="absolute left-3 top-3 flex items-center gap-1 rounded-full bg-kanz-charcoal px-3 py-2 text-[10px] font-semibold tracking-wider text-kanz-gold shadow-md">
                      <FiTag className="text-kanz-gold" />
                      {discount}% OFF
                    </span>

                    {/* Quick Add */}
                    { /* <button
                      aria-label={`Add ${product.title} to bag`}
                      className="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 rounded-full border border-kanz-gold/60 bg-kanz-charcoal py-3.5 text-[10px] font-bold tracking-[1.5px] text-kanz-gold opacity-100 shadow-xl transition-all duration-300 hover:bg-kanz-gold hover:text-kanz-charcoal md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
                    >
                      <FiShoppingBag className="text-kanz-gold" />
                      QUICK ADD
                    </button>*/}
                    <AddToCart
                      classes="absolute bottom-3 left-3 right-3 flex items-center justify-center gap-2 rounded-full border border-kanz-gold/60 bg-kanz-charcoal py-3.5 text-[10px] font-bold tracking-[1.5px] text-kanz-gold opacity-100 shadow-xl transition-all duration-300 hover:bg-kanz-gold hover:text-kanz-charcoal md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
                      title="QUICK ADD" id={product._id} />
                  </div>


                  {/* Product Info */}
                  <div className="px-1 pt-4">
                    <p className="text-[10px] tracking-[1px] text-kanz-gray">
                      {product.category?.name}
                    </p>

                    <Link href={`/shop/product/${product.id}`} className="mt-2 line-clamp-2 text-sm font-medium text-kanz-charcoal transition-colors group-hover:text-kanz-gold">
                      {product.title}
                    </Link>

                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-kanz-gold">
                        {product.priceAfterDiscount} EGP
                      </span>

                      <span className="text-xs text-kanz-gray line-through">
                        {product.price} EGP
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-3xl bg-kanz-ivory px-5 py-16 text-center">
            <p className="font-heading text-2xl text-kanz-charcoal">
              No Special Offers Right Now
            </p>
            <p className="mt-3 text-sm text-kanz-gray">
              Check back soon for something special!
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
