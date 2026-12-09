
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

import {
  FiArrowLeft,
  FiArrowRight,
  FiMinus,
  FiPlus,
  FiTrash2,
  FiShoppingBag,
  FiShield,
  FiTruck,
  FiRefreshCw,
} from "react-icons/fi";

import { useToast } from "@/Context/ToastContext";
import getFromCart from "@/CallApi/getFromCart.action";
import { CartItem } from "@/Types/Cart";
import { UpdateCartAPI } from "@/CallApi/UpdataCart.action";
import { DeleteProductFromCart } from "@/CallApi/DeleteProductFromCart";
import productDetails from "@/Types/ProductDetails";
import { useCartCount } from "@/Context/Cart";

type Props = {
  data: Awaited<ReturnType<typeof getFromCart>>;
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "EGP",
    maximumFractionDigits: 0,
  }).format(price);
}



export default function CartClient({ data }: Props) {
  const router = useRouter();
  const { showSuccess, showError } = useToast();
  const { cartCount, refreshCartCount } = useCartCount();


  const [loading, setLoading] = useState(true);
  const [productDetails, setProductDetails] = useState(null);


  // الـ API response موجود داخل data.data
  // وبيانات الـ Cart موجودة داخل data.data.data
  const cart = productDetails ?? (data.success ? data.data.data : null);


  const products = cart?.products ?? [];
  console.log(cart)
  const cartId = cart?._id ?? "";



  // السعر النهائي موجود بالفعل في الـ API response
  const subtotal = cart?.totalCartPrice ?? 0;

  // Shipping is calculated at checkout
  const total = subtotal;

  useEffect(() => {
    setProductDetails(data.success ? data.data.data : null);

    if (!data.success && data.unauthorized) {
      router.replace("/auth/login?callbackUrl=/cart");

      return;
    }

    setLoading(false);
  }, [data.success, data.unauthorized, router]);


  async function updateCount(
    id: string,
    newCount: number
  ) {
    const response = await UpdateCartAPI(id, newCount);

    if (response.success) {
      showSuccess(response.message);

      setProductDetails(response.data.data);
      await refreshCartCount();
    } else {
      showError(response.message);
    }
  }



  async function deleteProduct(id: string) {
    const response = await DeleteProductFromCart(id);

    if (response.success) {
      showSuccess(response.message);

      setProductDetails(response.data.data);
      await refreshCartCount();
    } else {
      showError(response.message);
    }
  }


  return (

    <main className="min-h-screen bg-kanz-ivory text-kanz-charcoal">

      {/* Hero */}
      <section className="relative overflow-hidden bg-kanz-cream px-5 py-16 md:py-20">
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full border border-kanz-gold/20" />
        <div className="pointer-events-none absolute -right-10 -top-16 h-52 w-52 rounded-full border border-kanz-gold/20" />

        <div className="relative mx-auto max-w-7xl">
          <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-kanz-gray">
            <Link href="/" className="hover:text-kanz-gold">
              Home
            </Link>

            <span>/</span>

            <span className="text-kanz-charcoal">
              Shopping Bag
            </span>
          </div>

          <p className="mb-3 text-xs font-medium uppercase tracking-[0.3em] text-kanz-gold">
            Your treasures await
          </p>

          <h1 className="font-heading text-5xl md:text-7xl">
            Shopping Bag
            <span className="text-kanz-gold">.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-kanz-gray md:text-base">
            A collection of things you love, gathered in one beautiful place.
          </p>

          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-kanz-border bg-kanz-ivory px-5 py-2 text-sm">
            <FiShoppingBag className="text-kanz-gold" />

            {cartCount} {cartCount === 1 ? "item" : "items"}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">

        {/* Error */}
        {!data.success && !data.unauthorized && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">
            {data.message}
          </div>
        )}

        {/* Empty Cart */}
        {products.length === 0 ? (
          <div className="mx-auto max-w-2xl py-16 text-center">
            <div className="mx-auto mb-7 flex h-28 w-28 items-center justify-center rounded-full border border-kanz-gold/30 bg-kanz-cream">
              <FiShoppingBag className="text-4xl text-kanz-gold" />
            </div>

            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-kanz-gold">
              A little space for something special
            </p>

            <h2 className="font-heading text-4xl md:text-5xl">
              Your bag is empty
            </h2>

            <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-kanz-gray">
              You haven't added any treasures yet. Explore our collection
              and discover something you'll love.
            </p>

            <Link
              href="/shop"
              className="mt-8 inline-flex items-center gap-3 bg-kanz-charcoal px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-kanz-gold"
            >
              Explore Collection
              <FiArrowRight />
            </Link>
          </div>
        ) : (
          <div className="grid items-start gap-10 lg:grid-cols-[1fr_380px]">

            {/* Cart Items */}
            <div>
              <div className="mb-7 flex items-center justify-between border-b border-kanz-border pb-5">
                <div>
                  <h2 className="font-heading text-3xl">
                    Your Selection
                  </h2>

                  <p className="mt-1 text-xs text-kanz-gray">
                    Review your selected treasures
                  </p>
                </div>

                <Link
                  href="/shop"
                  className="hidden items-center gap-2 text-xs font-semibold uppercase tracking-wider text-kanz-gold transition hover:text-kanz-charcoal sm:flex"
                >
                  Continue Shopping
                  <FiArrowRight />
                </Link>
              </div>

              <div className="space-y-5">
                {products.map((item: CartItem) => {
                  const product = item.product;
                  console.log(item)

                  // السعر في الـ Cart API موجود في item.price
                  const price = item.price;

                  return (
                    <article
                      key={item._id}
                      className="group grid grid-cols-[112px_1fr] gap-4 rounded-2xl border border-kanz-border bg-white p-4 transition duration-300 hover:border-kanz-gold/60 sm:grid-cols-[150px_1fr] sm:gap-6 sm:p-5"
                    >
                      {/* Image */}
                      <Link
                        href={`/shop/product/${product._id}`}
                        className="relative aspect-[4/5] overflow-hidden rounded-xl bg-kanz-cream"
                      >
                        <Image
                          src={product.imageCover}
                          alt={product.title}
                          fill
                          sizes="(max-width: 640px) 112px, 150px"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />
                      </Link>

                      {/* Details */}
                      <div className="flex min-w-0 flex-col justify-between py-1">
                        <div>
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              {product.category?.name && (
                                <p className="mb-2 text-[10px] uppercase tracking-[0.2em] text-kanz-gold">
                                  {product.category.name}
                                </p>
                              )}

                              <Link
                                href={`/shop/product/${product._id}`}
                                className="line-clamp-2 font-heading text-xl leading-snug transition hover:text-kanz-gold sm:text-2xl"
                              >
                                {product.title}
                              </Link>
                            </div>



                            <button
                              type="button"
                              onClick={() => deleteProduct(product._id)}
                              aria-label="Remove product"
                              title="Remove product"
                              className="shrink-0 rounded-full p-2 text-kanz-gray transition hover:bg-red-50 hover:text-red-500"
                            >
                              <FiTrash2 size={17} />
                            </button>


                          </div>

                          <div className="mt-3 flex items-center gap-2">
                            <span className="text-sm font-semibold">
                              {formatPrice(price)}
                            </span>
                          </div>
                        </div>

                        <div className="mt-5 flex flex-wrap items-end justify-between gap-3">

                          {/* Quantity */}
                          <div>
                            <p className="mb-2 text-[10px] uppercase tracking-wider text-kanz-gray">
                              Quantity
                            </p>

                            <div className="flex h-10 items-center rounded-full border border-kanz-border">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCount(item.product._id, item.count - 1)
                                }
                                disabled={item.count <= 1}
                                className="flex h-10 w-9 items-center justify-center text-kanz-gray hover:text-kanz-gold disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <FiMinus size={13} />
                              </button>

                              <span className="min-w-7 text-center text-sm tabular-nums">
                                {item.count}
                              </span>

                              <button
                                type="button"
                                onClick={() =>
                                  updateCount(item.product._id, item.count + 1)
                                }
                                disabled={item.count >= product.quantity}
                                className="flex h-10 w-9 items-center justify-center text-kanz-gray hover:text-kanz-gold disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                <FiPlus size={13} />
                              </button>
                            </div>
                          </div>

                          {/* Item Total */}
                          <div className="text-right">
                            <p className="mb-1 text-[10px] uppercase tracking-wider text-kanz-gray">
                              Item Total
                            </p>

                            <p className="font-heading text-xl">
                              {formatPrice(price * item.count)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>

              <Link
                href="/shop"
                className="mt-7 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-kanz-gray transition hover:text-kanz-gold sm:hidden"
              >
                <FiArrowLeft />
                Continue Shopping
              </Link>
            </div>

            {/* Order Summary */}
            <aside className="lg:sticky lg:top-8">
              <div className="overflow-hidden rounded-2xl border border-kanz-border bg-white">
                <div className="bg-kanz-charcoal px-7 py-7 text-white">
                  <p className="mb-2 text-[10px] uppercase tracking-[0.3em] text-kanz-gold">
                    Almost yours
                  </p>

                  <h2 className="font-heading text-3xl">
                    Order Summary
                  </h2>
                </div>

                <div className="space-y-5 p-7">
                  <div className="flex justify-between text-sm">
                    <span className="text-kanz-gray">
                      Subtotal ({cartCount} items)
                    </span>

                    <span className="font-medium">
                      {formatPrice(subtotal)}
                    </span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-kanz-gray">
                      Shipping
                    </span>

                    <span className="text-xs text-kanz-gold">
                      Calculated at checkout
                    </span>
                  </div>

                  <div className="border-t border-kanz-border pt-5">
                    <div className="flex items-center justify-between">
                      <span className="font-heading text-2xl">
                        Estimated Total
                      </span>

                      <span className="text-xl font-semibold">
                        {formatPrice(total)}
                      </span>
                    </div>

                    <p className="mt-2 text-[11px] text-kanz-gray">
                      Shipping and any applicable fees are calculated at checkout.
                    </p>
                  </div>

                  <Link
                    href={`/checkout/${cartId}`}
                    className="flex w-full items-center justify-center gap-3 bg-kanz-gold px-5 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-white transition hover:bg-kanz-gold-hover"
                  >
                    Proceed to Checkout
                    <FiArrowRight />
                  </Link>

                  <div className="space-y-4 border-t border-kanz-border pt-5">
                    <div className="flex items-center gap-3 text-xs text-kanz-gray">
                      <FiTruck className="shrink-0 text-kanz-gold" size={17} />
                      Complimentary shipping on orders over $100
                    </div>

                    <div className="flex items-center gap-3 text-xs text-kanz-gray">
                      <FiShield className="shrink-0 text-kanz-gold" size={17} />
                      Secure shopping experience
                    </div>

                    <div className="flex items-center gap-3 text-xs text-kanz-gray">
                      <FiRefreshCw className="shrink-0 text-kanz-gold" size={17} />
                      Easy returns
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-5 text-center text-[11px] leading-6 text-kanz-gray">
                A world of treasures, delivered with care.
              </p>
            </aside>
          </div>
        )}
      </section>
    </main>
  );
}
