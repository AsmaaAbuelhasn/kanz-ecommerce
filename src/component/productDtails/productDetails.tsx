"use client";
import { useState } from "react";
import {
  FiHeart,
  FiShoppingBag,
  FiZap,
  FiMinus,
  FiPlus,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiStar,
} from "react-icons/fi";
import type productDetails from '@/Types/ProductDetails';
import AddToCart from "../AddToCartButton/AddToCart";
 type Props = {
   product: productDetails;
 };


export default function ProductDetailsComp({ product }:Props) {
  const [activeImage, setActiveImage] = useState(0);
  const [isFavorite, setIsFavorite] = useState(false);
  const [activeColor, setActiveColor] = useState("Beige");
    const [quantity, setQuantity] = useState(1);



  const productImages =
    product.images?.length > 0
      ? product.images
      : product.imageCover
        ? [product.imageCover]
        : [];

  // Safe product prices
  const productPrice = Number(product.price) || 0;
  const productDiscountPrice =
    Number(product.priceAfterDiscount) || 0;

  const productHasDiscount =
    productDiscountPrice > 0 &&
    productDiscountPrice < productPrice;
  const currentImage = productImages[activeImage] || "";


  const handleAddToCart = (itemTitle: string = product.title) => {
    alert(`${quantity} × ${itemTitle} added to your cart!`);
  };

  return <>
    <section className="relative mx-auto grid max-w-[1440px] items-center gap-12 px-5 py-12 md:grid-cols-2 md:px-12 md:py-16">
  
          {/* Product Gallery */}
          <div className="flex gap-4">
  
            {/* Thumbnails */}
            <div className="flex w-[70px] shrink-0 flex-col gap-3 md:w-[90px]">
              {productImages.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`overflow-hidden rounded-2xl border-2 transition ${activeImage === index
                      ? "border-kanz-gold"
                      : "border-transparent"
                    }`}
                >
                  <img
                    src={image}
                    alt={`Product view ${index + 1}`}
                    className="aspect-square w-full object-cover"
                  />
                </button>
              ))}
            </div>
  
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-t-[110px] rounded-b-[55px] bg-kanz-cream">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt={product.title}
                  className="aspect-[4/5] w-full object-cover transition duration-500"
                />
              ) : (
                <div className="flex aspect-[4/5] items-center justify-center text-kanz-gray">
                  Image not available
                </div>
              )}
            </div>
          </div>
  
          {/* Product Information */}
          <div className="py-5">
  
            <p className="mb-4 flex items-center gap-3 text-sm font-medium tracking-widest text-kanz-gold">
              {product.category.name}
              <span className="h-px w-10 bg-kanz-gold" />
            </p>
  
            <h1 className="mb-4 font-heading text-4xl font-semibold leading-tight md:text-5xl">
              {product.title}
            </h1>
  
            {/* Rating */}
            <div className="mb-7 flex flex-wrap items-center gap-3">
              <div className="flex text-lg text-kanz-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <FiStar key={index} className="fill-current" />
                ))}
              </div>
  
              <span className="text-sm text-kanz-gray">
                {product.ratingsAverage} ({product.ratingsQuantity} Reviews)
              </span>
            </div>
  
  
            {/* Price */}
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <span className="font-heading text-4xl font-semibold text-kanz-gold">
                ${productPrice.toFixed(2)}
              </span>
  
              {productHasDiscount && (
                <>
                  <span className="text-lg text-kanz-gray line-through">
                    ${productPrice.toFixed(2)}
                  </span>
  
                  <span className="rounded-full bg-kanz-gold px-4 py-2 text-xs font-semibold text-white">
                    {Math.round(
                      ((productPrice - productDiscountPrice) / productPrice) * 100
                    )}
                    % OFF
                  </span>
                </>
              )}
            </div>
  
  
            <p className="mb-8 max-w-lg leading-7 text-kanz-gray">
              {product.description}
            </p>
  
            {/* Colors */}
            <div className="mb-7">
              <h3 className="mb-4 font-semibold">Color: {activeColor}</h3>
  
              {/* <div className="flex gap-4">
                {colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setActiveColor(color.name)}
                    aria-label={`Select ${color.name}`}
                    className={`h-9 w-9 rounded-full border-[3px] transition ${
                      activeColor === color.name
                        ? "border-kanz-gold p-1"
                        : "border-transparent"
                    }`}
                  >
                    <span
                      className="block h-full w-full rounded-full border border-black/10"
                      style={{ backgroundColor: color.value }}
                    />
                  </button>
                ))}
              </div>*/}
            </div>
  
            {/* Quantity */}
            <div className="mb-8 flex items-center gap-6">
              <h3 className="font-semibold">Quantity:</h3>
  
              <div className="flex items-center overflow-hidden rounded-full border border-kanz-border">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="px-4 py-3 transition hover:bg-kanz-cream"
                >
                  <FiMinus />
                </button>
  
                <span className="min-w-12 text-center">{quantity}</span>
  
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                  className="px-4 py-3 transition hover:bg-kanz-cream"
                >
                  <FiPlus />
                </button>
              </div>
            </div>
  
            {/* Actions */}
            <div className="space-y-3">
              <AddToCart
               classes="flex w-full items-center justify-center gap-3 rounded-full bg-kanz-gold py-4 font-semibold text-kanz-charcoal transition hover:bg-kanz-gold-hover hover:text-white"
               title="ADD TO CART"
               id={product._id}
              />

                <AddToCart
                 classes="flex w-full items-center justify-center gap-3 rounded-full border border-kanz-charcoal py-4 font-semibold transition hover:bg-kanz-charcoal hover:text-kanz-ivory"
                 title="BUY NOW"
                id={product._id}
            
              />
  
              <button
                onClick={() => setIsFavorite(!isFavorite)}
                className="flex w-full items-center justify-center gap-2 py-3 text-sm transition hover:text-kanz-gold"
              >
                <FiHeart className={isFavorite ? "fill-current text-red-500" : ""} />
                {isFavorite ? "Added to Wishlist" : "Add to Wishlist"}
              </button>
            </div>
  
            {/* Benefits */}
            <div className="mt-9 grid grid-cols-3 gap-3 border-t border-kanz-border pt-7">
              <div className="text-center">
                <FiTruck className="mx-auto mb-2 text-2xl text-kanz-gold" />
                <p className="text-xs">Free Shipping</p>
              </div>
  
              <div className="text-center">
                <FiShield className="mx-auto mb-2 text-2xl text-kanz-gold" />
                <p className="text-xs">Secure Payment</p>
              </div>
  
              <div className="text-center">
                <FiRefreshCw className="mx-auto mb-2 text-2xl text-kanz-gold" />
                <p className="text-xs">Easy Returns</p>
              </div>
            </div>
          </div>
        </section>
  
  
  </>
}
