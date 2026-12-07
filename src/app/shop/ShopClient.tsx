
"use client";

import { useMemo, useState , useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import type Product from "@/Types/Products";
import type { Category } from "@/Types/Products";

import {
  FiSearch,
  FiSliders,
  FiX,
  FiHeart,
  FiShoppingBag,
  FiChevronDown,
  FiGrid,
  FiList,
  FiCheck,
} from "react-icons/fi";

interface ShopClientProps {
  products: Product[];
  categories: Category[];
}

type SortOption = "featured" | "low" | "high" | "newest";

export default function ShopClient({
  products,
  categories,
}: ShopClientProps) {
const searchParams = useSearchParams();
const categoryId = searchParams.get("category");

const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

useEffect(() => {
  setSelectedCategories(categoryId ? [categoryId] : []);
}, [categoryId]); 
 const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [onSale, setOnSale] = useState(false);
  const [inStock, setInStock] = useState(false);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [search, setSearch] = useState("");
  const [mobileFilters, setMobileFilters] = useState(false);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [wishlist, setWishlist] = useState<string[]>([]);

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (selectedCategories.length > 0) {
      result = result.filter((product) =>
        selectedCategories.includes(product.category?._id)
      );
    }

    if (search.trim()) {
      result = result.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (minPrice !== "") {
      result = result.filter(
        (product) => product.price >= Number(minPrice)
      );
    }

    if (maxPrice !== "") {
      result = result.filter(
        (product) => product.price <= Number(maxPrice)
      );
    }

    if (onSale) {
      result = result.filter(
        (product) =>
          Number(product.priceAfterDiscount) > 0 &&
          Number(product.priceAfterDiscount) < product.price
      );
    }

    if (inStock) {
      result = result.filter((product) => product.quantity > 0);
    }

    if (minRating > 0) {
      result = result.filter(
        (product) => product.ratingsAverage >= minRating
      );
    }

    switch (sortBy) {
      case "low":
        result.sort(
          (a, b) =>
            (a.priceAfterDiscount || a.price) -
            (b.priceAfterDiscount || b.price)
        );
        break;

      case "high":
        result.sort(
          (a, b) =>
            (b.priceAfterDiscount || b.price) -
            (a.priceAfterDiscount || a.price)
        );
        break;

      case "newest":
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() -
            new Date(a.createdAt).getTime()
        );
        break;
    }

    return result;
  }, [
    products,
    selectedCategories,
    minPrice,
    maxPrice,
    onSale,
    inStock,
    minRating,
    sortBy,
    search,
  ]);

  function toggleCategory(id: string) {
    setSelectedCategories((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  function toggleWishlist(id: string) {
    setWishlist((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id]
    );
  }

  function resetFilters() {
    setSelectedCategories([]);
    setMinPrice("");
    setMaxPrice("");
    setOnSale(false);
    setInStock(false);
    setMinRating(0);
    setSearch("");
  }

  const FiltersContent = (
    <div className="space-y-7">
      <div className="flex justify-between items-center border-b border-kanz-border pb-4">
        <h3 className="font-semibold text-kanz-charcoal flex items-center gap-2">
          <FiSliders /> FILTERS
        </h3>
        <button
          onClick={resetFilters}
          className="text-xs text-kanz-gold underline underline-offset-4"
        >
          Reset All
        </button>
      </div>

      {/* Categories */}
      <section>
        <h4 className="text-sm font-semibold mb-4 text-kanz-gold">
          CATEGORY
        </h4>

        <div className="space-y-3">
          {categories.map((category) => (
            <label
              key={category._id}
              className="flex items-center gap-3 text-sm text-kanz-gray cursor-pointer"
            >
              <input
                type="checkbox"
                checked={selectedCategories.includes(category._id)}
                onChange={() => toggleCategory(category._id)}
                className="accent-kanz-gold size-4"
              />
              {category.name}
            </label>
          ))}
        </div>
      </section>

      {/* Price */}
      <section>
        <h4 className="text-sm font-semibold mb-4  text-kanz-gold">
          PRICE RANGE
        </h4>

        <div className="flex items-center gap-2">
          <input
            type="number"
            min="0"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => setMinPrice(e.target.value)}
            className="w-full min-w-0 rounded-lg border border-kanz-border bg-white/60 p-2 text-sm outline-none focus:border-kanz-gold"
          />

          <span>-</span>

          <input
            type="number"
            min="0"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
            className="w-full min-w-0 rounded-lg border border-kanz-border   bg-white/60 p-2 text-sm outline-none focus:border-kanz-gold"
          />
        </div>
      </section>

      {/* Offers */}
      <section>
        <h4 className="text-sm font-semibold mb-4  text-kanz-gold">
          SPECIAL OFFERS
        </h4>

        <label className="flex items-center gap-3 text-sm text-kanz-gray cursor-pointer">
          <input
            type="checkbox"
            checked={onSale}
            onChange={(e) => setOnSale(e.target.checked)}
            className="accent-kanz-gold size-4"
          />
          On Sale
        </label>
      </section>

      {/* Rating */}
      <section>
        <h4 className="text-sm font-semibold mb-4  text-kanz-gold">
          CUSTOMER RATING
        </h4>

        <div className="flex gap-1">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button
              key={rating}
              onClick={() =>
                setMinRating(minRating === rating ? 0 : rating)
              }
              className={`text-xl ${
                rating <= minRating
                  ? "text-kanz-gold"
                  : "text-kanz-border"
              }`}
              aria-label={`At least ${rating} stars`}
            >
              ★
            </button>
          ))}
          <span className="text-xs text-kanz-gray self-center ml-1">
            & Up
          </span>
        </div>
      </section>

      {/* Availability */}
      <section>
        <h4 className="text-sm font-semibold mb-4  text-kanz-gold">
          AVAILABILITY
        </h4>

        <label className="flex items-center gap-3 text-sm text-kanz-gray cursor-pointer">
          <input
            type="checkbox"
            checked={inStock}
            onChange={(e) => setInStock(e.target.checked)}
            className="accent-kanz-gold size-4"
          />
          In Stock
        </label>
      </section>
    </div>
  );

  return (
    <main className="bg-kanz-ivory min-h-screen overflow-hidden">

      {/* HERO */}
      <section className="relative px-5 md:px-12 lg:px-20 pt-12 pb-20">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 items-center">

          <div className="relative z-10">
            <p className="text-kanz-gold text-sm tracking-[0.2em] uppercase mb-5">
              The Kanz Collection
            </p>

            <h1 className="font-heading text-5xl md:text-7xl text-kanz-charcoal leading-tight max-w-xl">
              A World of
              <br />
              Treasures
            </h1>

            <p className="text-kanz-gray text-lg mt-6 max-w-md leading-relaxed">
              Discover pieces that make everyday extraordinary.
            </p>

            <a
              href="#collection"
              className="inline-flex items-center gap-3 mt-8 border border-kanz-gold text-kanz-gold px-7 py-3 rounded-full hover:bg-kanz-gold hover:text-white transition-all"
            >
              EXPLORE THE COLLECTION
              <span>→</span>
            </a>
          </div>

          {/* Editorial collage */}
          <div className="grid grid-cols-2 gap-3 h-[390px] md:h-[480px]">
            {categories.slice(0, 3).map((category, index) => (
              <div
                key={category._id}
                className={`relative overflow-hidden ${
                  index === 0
                    ? "row-span-2 rounded-t-full rounded-b-[45%]"
                    : index === 1
                    ? "rounded-tr-[100px] rounded-bl-3xl"
                    : "rounded-br-[100px] rounded-tl-3xl"
                }`}
              >
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 50vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>
            ))}
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-12 bg-kanz-cream rounded-t-[50%]" />
      </section>

      {/* CATEGORIES */}
      <section className="bg-kanz-cream px-5 md:px-12 lg:px-20 py-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-5 justify-center mb-10">
            <span className="hidden md:block h-px bg-kanz-gold flex-1 max-w-48" />
            <h2 className="font-heading text-3xl md:text-4xl text-kanz-charcoal text-center">
              Find Your Something
            </h2>
            <span className="hidden md:block h-px bg-kanz-gold flex-1 max-w-48" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((category) => (
              <button
                key={category._id}
                onClick={() => {
                  toggleCategory(category._id);
                  document.getElementById("collection")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                className={`group relative overflow-hidden rounded-t-[100px] rounded-b-2xl border transition-all duration-300 ${
                  selectedCategories.includes(category._id)
                    ? "border-kanz-gold ring-2 ring-kanz-gold/30"
                    : "border-kanz-border"
                }`}
              >
                <div className="relative h-40 md:h-48 overflow-hidden">
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    sizes="(max-width: 768px) 50vw, 20vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>

                <div className="bg-[#F8EBD9] py-3 px-2 min-h-12 flex items-center justify-center">
                  <span className="text-[10px] sm:text-xs font-medium text-kanz-charcoal uppercase text-center">
                    {category.name}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section
        id="collection"
        className="bg-kanz-ivory px-5 md:px-12 lg:px-20 py-16 scroll-mt-10"
      >
        <div className="max-w-7xl mx-auto">

          <div className="flex items-center gap-5 justify-center mb-2">
            <span className="hidden md:block h-px bg-kanz-gold flex-1 max-w-40" />
            <h2 className="font-heading text-4xl md:text-5xl text-kanz-charcoal">
              The Collection
            </h2>
            <span className="hidden md:block h-px bg-kanz-gold flex-1 max-w-40" />
          </div>

          <p className="text-center font-heading italic text-xl text-kanz-gray mb-10">
            Thoughtfully chosen. Beautifully lived.
          </p>

          <div className="flex gap-3 items-center mb-6">
            <div className="relative flex-1">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-kanz-gray" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search treasures..."
                className="w-full bg-white/60 border border-kanz-border rounded-full py-3 pl-11 pr-4 text-sm outline-none focus:border-kanz-gold"
              />
            </div>

            <button
              onClick={() => setMobileFilters(true)}
              className="lg:hidden flex items-center gap-2 border border-kanz-border rounded-full px-4 py-3 text-sm"
            >
              <FiSliders />
              Filters
            </button>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">

            {/* Desktop Filters */}
            <aside className="hidden lg:block w-64 shrink-0">
              <div className="bg-[#FBF0E1] border border-kanz-border rounded-2xl p-5 sticky top-24">
                {FiltersContent}
              </div>
            </aside>

            <div className="flex-1 min-w-0">

              {/* Toolbar */}
              <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                <p className="text-sm text-kanz-gray">
                  Showing{" "}
                  <strong className="text-kanz-charcoal">
                    {filteredProducts.length}
                  </strong>{" "}
                  treasures
                </p>

                <div className="flex items-center gap-2">
                  <label htmlFor="sort" className="text-sm text-kanz-gray hidden sm:block">
                    Sort by:
                  </label>

                  <select
                    id="sort"
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as SortOption)
                    }
                    className="bg-white/60 border border-kanz-border rounded-full px-4 py-2 text-sm outline-none focus:border-kanz-gold"
                  >
                    <option value="featured">Featured</option>
                    <option value="low">Price: Low to High</option>
                    <option value="high">Price: High to Low</option>
                    <option value="newest">Newest</option>
                  </select>

                  <button
                    onClick={() => setView("grid")}
                    className={`p-2 rounded-lg ${
                      view === "grid"
                        ? "bg-kanz-gold text-white"
                        : "border border-kanz-border text-kanz-gray"
                    }`}
                    aria-label="Grid view"
                  >
                    <FiGrid />
                  </button>

                  <button
                    onClick={() => setView("list")}
                    className={`p-2 rounded-lg ${
                      view === "list"
                        ? "bg-kanz-gold text-white"
                        : "border border-kanz-border text-kanz-gray"
                    }`}
                    aria-label="List view"
                  >
                    <FiList />
                  </button>
                </div>
              </div>

              {/* Products */}
              {filteredProducts.length > 0 ? (
                <div
                  className={
                    view === "grid"
                      ? "grid grid-cols-2 xl:grid-cols-4 gap-4"
                      : "grid grid-cols-1 gap-4"
                  }
                >
                  {filteredProducts.map((product) => {
                    const discounted =
                      Number(product.priceAfterDiscount) > 0 &&
                      Number(product.priceAfterDiscount) < product.price;

                    const finalPrice = discounted
                      ? product.priceAfterDiscount!
                      : product.price;

                    const discount = discounted
                      ? Math.round(
                          ((product.price - finalPrice) / product.price) * 100
                        )
                      : 0;

                    return (
                      <article
                        key={product._id}
                        className={`group bg-[#FBF3E7] border border-kanz-border/70 rounded-xl overflow-hidden hover:shadow-lg hover:shadow-kanz-gold/10 transition-all duration-300 ${
                          view === "list"
                            ? "sm:flex sm:items-center"
                            : ""
                        }`}
                      >
                        <div
                          className={`relative overflow-hidden ${
                            view === "grid"
                              ? "aspect-[4/5]"
                              : "sm:w-56 aspect-[4/5] sm:shrink-0"
                          }`}
                        >
                          <Link href={`/shop/product/${product._id}`}>
                            <Image
                              src={product.imageCover}
                              alt={product.title}
                              fill
                              sizes="(max-width: 768px) 50vw, 25vw"
                              className="object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                          </Link>

                          {discounted && (
                            <span className="absolute top-3 left-3 bg-kanz-gold text-white text-[10px] font-semibold px-2 py-1 rounded-full">
                              {discount}% OFF
                            </span>
                          )}

                          <button
                            onClick={() => toggleWishlist(product._id)}
                            aria-label="Toggle wishlist"
                            className={`absolute top-3 right-3 size-9 rounded-full bg-white/90 flex items-center justify-center transition-colors ${
                              wishlist.includes(product._id)
                                ? "text-red-500"
                                : "text-kanz-charcoal hover:text-kanz-gold"
                            }`}
                          >
                            <FiHeart
                              className={
                                wishlist.includes(product._id)
                                  ? "fill-current"
                                  : ""
                              }
                            />
                          </button>
                        </div>

                        <div className="p-3 sm:p-4 flex-1">
                          <p className="text-[10px] text-kanz-gold mb-2">
                            {product.category?.name}
                          </p>

                          <Link href={`/shop/product/${product._id}`}>
                            <h3 className="font-heading text-lg text-kanz-charcoal line-clamp-2 hover:text-kanz-gold transition-colors">
                              {product.title}
                            </h3>
                          </Link>

                          <div className="flex items-center gap-2 mt-2 flex-wrap">
                            <span className="font-semibold text-kanz-charcoal">
                              EGP {finalPrice.toLocaleString("en-EG")}
                            </span>

                            {discounted && (
                              <span className="text-xs text-kanz-gray line-through">
                                EGP {product.price.toLocaleString("en-EG")}
                              </span>
                            )}
                          </div>

                          <div className="flex justify-between items-center mt-3">
                            <span className="text-xs text-kanz-gray">
                              ★ {product.ratingsAverage}
                            </span>

                            <Link
                              href={`/shop/product/${product._id}`}
                              className="size-9 rounded-full bg-kanz-gold text-white flex items-center justify-center hover:bg-kanz-gold-hover transition-colors"
                              aria-label="View product"
                            >
                              <FiShoppingBag />
                            </Link>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div className="rounded-2xl border border-kanz-border bg-[#FBF3E7] py-20 px-5 text-center">
                  <div className="text-4xl text-kanz-gold mb-4">✧</div>
                  <h3 className="font-heading text-3xl text-kanz-charcoal">
                    No treasures found
                  </h3>
                  <p className="text-kanz-gray mt-3">
                    Try adjusting your filters to discover more treasures.
                  </p>
                  <button
                    onClick={resetFilters}
                    className="mt-6 bg-kanz-gold text-white px-7 py-3 rounded-full hover:bg-kanz-gold-hover transition"
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filters Drawer */}
      {mobileFilters && (
        <div className="fixed inset-0 z-[100] lg:hidden">
          <button
            aria-label="Close filters"
            onClick={() => setMobileFilters(false)}
            className="absolute inset-0 bg-black/40"
          />

          <div className="absolute right-0 top-0 h-full w-[85%] max-w-sm overflow-y-auto bg-kanz-ivory p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-heading text-2xl">
                Refine Your Search
              </h2>
              <button
                onClick={() => setMobileFilters(false)}
                aria-label="Close"
                className="text-xl"
              >
                <FiX />
              </button>
            </div>

            {FiltersContent}

            <button
              onClick={() => setMobileFilters(false)}
              className="w-full mt-8 bg-kanz-charcoal text-white py-3 rounded-full"
            >
              Show {filteredProducts.length} Products
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
