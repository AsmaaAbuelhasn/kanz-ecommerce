import React from 'react'
import type product from '@/Types/Products';

import Link from 'next/link';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';
export default function RelatedProducts({relatedProducts}:{relatedProducts:product[]}) {
    const safeRelatedProducts = Array.isArray(relatedProducts)
    ? relatedProducts
    : [];
  return <>
   <section className="bg-kanz-ivory px-5 py-20 md:px-12">
          <div className="mx-auto max-w-[1440px]">
  
            <div className="mb-10 flex items-center gap-5">
              <h2 className="shrink-0 font-heading text-3xl md:text-4xl">
                You May Also Like
              </h2>
  
              <span className="h-px flex-1 bg-kanz-border" />
            </div>
  
            {safeRelatedProducts.length > 0 ? (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
  
                {safeRelatedProducts.map((item) => {
                  const itemPrice = Number(item.price) || 0;
                  const itemDiscountPrice =
                    Number(item.priceAfterDiscount) || 0;
  
                  const hasDiscount =
                    itemDiscountPrice > 0 &&
                    itemDiscountPrice < itemPrice;
  
                  const finalPrice = hasDiscount
                    ? itemDiscountPrice
                    : itemPrice;
  
                  return (
                    <div
                      key={item._id}
                      className="group overflow-hidden rounded-[25px] bg-kanz-cream p-2 transition duration-300 hover:-translate-y-2"
                    >
                      {/* Product Image */}
                      <div className="relative overflow-hidden rounded-[20px]">
  
                        <Link href={`/shop/product/${item._id}`}>
                          {item.imageCover ? (
                            <img
                              src={item.imageCover}
                              alt={item.title}
                              className="aspect-square w-full object-cover transition duration-500 group-hover:scale-105"
                            />
                          ) : (
                            <div className="flex aspect-square items-center justify-center text-kanz-gray">
                              Image not available
                            </div>
                          )}
                        </Link>
  
                        {hasDiscount && (
                          <span className="absolute left-3 top-3 rounded-full bg-kanz-gold px-3 py-1 text-xs font-semibold text-white">
                            {Math.round(
                              ((itemPrice - itemDiscountPrice) /
                                itemPrice) *
                              100
                            )}
                            % OFF
                          </span>
                        )}
  
                        <button
                          aria-label={`Add ${item.title} to wishlist`}
                          className="absolute right-3 top-3 rounded-full bg-kanz-ivory p-2 transition hover:bg-kanz-gold hover:text-white"
                        >
                          <FiHeart />
                        </button>
  
                      </div>
  
                      {/* Product Info */}
                      <div className="p-3">
  
                        <p className="mb-2 text-xs text-kanz-gray">
                          {item.brand?.name}
                        </p>
  
                        <Link href={`/shop/product/${item._id}`}>
                          <h3 className="mb-3 line-clamp-2 min-h-10 font-medium transition hover:text-kanz-gold">
                            {item.title}
                          </h3>
                        </Link>
  
                        {/* Price */}
                        <div className="mb-4 flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-kanz-gold">
                            EGP {finalPrice.toFixed(2)}
                          </span>
  
                          {hasDiscount && (
                            <span className="text-xs text-kanz-gray line-through">
                              EGP {itemPrice.toFixed(2)}
                            </span>
                          )}
                        </div>
  
                        {/* Add To Cart */}
                        <button
                          //onClick={() => handleAddToCart(item.title)}
                          className="flex w-full items-center justify-center gap-2 rounded-full border border-kanz-gold py-2 text-xs transition hover:bg-kanz-gold hover:text-white"
                        >
                          <FiShoppingBag />
                          Add to Cart
                        </button>
  
                      </div>
                    </div>
                  );
                })}
  
              </div>
            ) : (
              <p className="py-10 text-center text-kanz-gray">
                No related products available right now.
              </p>
            )}
  
          </div>
        </section>
  
  </>
}
