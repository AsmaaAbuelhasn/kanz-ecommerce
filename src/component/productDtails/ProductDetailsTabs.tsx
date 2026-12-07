
"use client";
import  {useState} from 'react'
import type ProductDetails  from '@/Types/ProductDetails';
import { FiCheck, FiChevronRight, FiStar } from 'react-icons/fi';

export default function ProductDetailsTabs({ product}: { product: ProductDetails }) {
  const tabs = [
  "Description",
  "Specifications",
  "Shipping & Returns",
  "Reviews",
];
  const reviews = product.reviews ?? [];  
  const averageRating =
    reviews.length > 0
      ? reviews.reduce((total, item) => total + item.rating, 0) /
      reviews.length
      : 0;

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: reviews.filter((item) => item.rating === rating).length,
  }));
    const [showAllReviews, setShowAllReviews] = useState(false);
      const [activeTab, setActiveTab] = useState("Description");



  return<>
  <section className="bg-kanz-cream px-5 py-14 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1440px]">

          {/* Tabs Navigation */}
          <div className="mb-10 flex flex-wrap justify-center gap-5 border-b border-kanz-border md:gap-10">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative pb-4 text-sm font-medium transition ${activeTab === tab
                    ? "text-kanz-charcoal after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-kanz-gold"
                    : "text-kanz-gray hover:text-kanz-gold"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="grid items-start gap-8 lg:grid-cols-3">

            {/* Product Image */}
            <div className="overflow-hidden rounded-[40px] lg:col-span-1">
              <img
                src={product.imageCover}
                alt={product.title}
                className="h-[350px] w-full object-cover"
              />
            </div>

            {/* Dynamic Content */}
            <div className="lg:col-span-1">

              {activeTab === "Description" && (
                <>
                  <p className="mb-3 text-xs uppercase tracking-[3px] text-kanz-gold">
                    Product Details
                  </p>

                  <h2 className="mb-5 font-heading text-3xl">
                    About This Product
                  </h2>

                  <p className="leading-8 text-kanz-gray">
                    {product.description || "No description available for this product."}
                  </p>
                </>
              )}

              {activeTab === "Specifications" && (
                <>
                  <h2 className="mb-5 font-heading text-3xl">
                    Product Specifications
                  </h2>

                  <div className="space-y-4 text-sm">

                    {[
                      ["Product Name", product.title],
                      ["Category", product.category?.name || "Not specified"],
                      ["Brand", product.brand?.name || "Not specified"],
                      ["Available Quantity", String(product.quantity ?? "Not specified")],
                      ["Rating", `${product.ratingsAverage ?? 0} / 5`],
                    ].map(([key, value]) => (
                      <div
                        key={key}
                        className="flex justify-between gap-3 border-b border-kanz-border pb-3"
                      >
                        <span className="text-kanz-gray">{key}</span>
                        <span className="text-right font-medium">{value}</span>
                      </div>
                    ))}

                  </div>
                </>
              )}

              {activeTab === "Shipping & Returns" && (
                <>
                  <h2 className="mb-5 font-heading text-3xl">
                    Shipping & Returns
                  </h2>

                  <p className="leading-8 text-kanz-gray">
                    Enjoy complimentary shipping on selected orders.
                    We offer easy returns according to our store policy.
                    Your shopping experience matters to us.
                  </p>
                </>
              )}

              {activeTab === "Reviews" && (
                <div>
                  <h2 className="mb-7 font-heading text-3xl">
                    Customer Reviews
                  </h2>

                  {/* Rating Overview */}
                  <div className="mb-10 grid gap-8 md:grid-cols-2">

                    {/* Average Rating */}
                    <div className="flex flex-col items-center justify-center rounded-3xl bg-kanz-cream p-7 text-center">
                      <span className="font-heading text-6xl text-kanz-gold">
                        {averageRating.toFixed(1)}
                      </span>

                      <div className="my-3 flex gap-1 text-kanz-gold">
                        {Array.from({ length: 5 }).map((_, index) => (
                          <FiStar
                            key={index}
                            className={
                              index < Math.round(averageRating)
                                ? "fill-current"
                                : ""
                            }
                          />
                        ))}
                      </div>

                      <p className="text-sm text-kanz-gray">
                        Based on {reviews.length} customer reviews
                      </p>
                    </div>

                    {/* Rating Distribution */}
                    <div className="flex flex-col justify-center gap-3">
                      {ratingCounts.map(({ rating, count }) => (
                        <div key={rating} className="flex items-center gap-3">
                          <span className="w-12 text-sm text-kanz-gray">
                            {rating} stars
                          </span>

                          <div className="h-2 flex-1 overflow-hidden rounded-full bg-kanz-border">
                            <div
                              className="h-full rounded-full bg-kanz-gold transition-all"
                              style={{
                                width: reviews.length
                                  ? `${(count / reviews.length) * 100}%`
                                  : "0%",
                              }}
                            />
                          </div>

                          <span className="w-6 text-right text-xs text-kanz-gray">
                            {count}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Reviews List */}
                  <div>
                    <h3 className="mb-5 font-heading text-2xl">
                      What Our Customers Say
                    </h3>

                    {reviews.length > 0 ? (
                      <>
                        <div className="space-y-4">
                          {(showAllReviews ? reviews : reviews.slice(0, 3)).map((item) => (
                            <div
                              key={item._id}
                              className="rounded-2xl border border-kanz-border bg-kanz-cream p-5"
                            >
                              <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-kanz-gold/20 font-semibold text-kanz-charcoal">
                                    {item.user?.name?.charAt(0).toUpperCase() || "C"}
                                  </div>

                                  <div>
                                    <h4 className="font-medium text-kanz-charcoal">
                                      {item.user?.name || "Customer"}
                                    </h4>

                                    <p className="text-xs text-kanz-gray">
                                      {new Date(item.createdAt).toLocaleDateString("en-US", {
                                        month: "short",
                                        day: "numeric",
                                        year: "numeric",
                                      })}
                                    </p>
                                  </div>
                                </div>

                                <div className="flex gap-1 text-kanz-gold">
                                  {Array.from({ length: 5 }).map((_, index) => (
                                    <FiStar
                                      key={index}
                                      className={index < item.rating ? "fill-current" : ""}
                                    />
                                  ))}
                                </div>
                              </div>

                              <p className="whitespace-pre-line break-words text-sm leading-7 text-kanz-gray">
                                {item.review}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* See More / Show Less */}
                        {reviews.length > 3 && (
                          <button
                            onClick={() => setShowAllReviews((prev) => !prev)}
                            className="mt-6 flex items-center gap-2 text-sm font-semibold text-kanz-charcoal transition hover:text-kanz-gold"
                          >
                            {showAllReviews ? "Show Less" : "See More Reviews"}

                            <FiChevronRight
                              className={`transition-transform ${showAllReviews ? "-rotate-90" : "rotate-90"
                                }`}
                            />
                          </button>
                        )}
                      </>
                    ) : (
                      <div className="rounded-2xl border border-kanz-border bg-kanz-cream px-5 py-12 text-center">
                        <FiStar className="mx-auto mb-3 text-3xl text-kanz-gold" />

                        <h4 className="mb-2 font-heading text-2xl">
                          No Reviews Yet
                        </h4>

                        <p className="text-sm text-kanz-gray">
                          Be the first to share your experience with this product.
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              )}

            </div>

            {/* Product Information */}
            <div className="rounded-[40px] bg-kanz-ivory p-7 md:p-10">
              <h3 className="mb-7 font-heading text-3xl">
                Product Information
              </h3>

              <ul className="space-y-5 text-sm">

                <li className="flex items-center gap-3">
                  <FiCheck className="shrink-0 text-lg text-kanz-gold" />
                  Authentic product details
                </li>

                <li className="flex items-center gap-3">
                  <FiCheck className="shrink-0 text-lg text-kanz-gold" />
                  {product.brand?.name || "Quality selection"}
                </li>

                <li className="flex items-center gap-3">
                  <FiCheck className="shrink-0 text-lg text-kanz-gold" />
                  {product.category?.name || "Various categories"}
                </li>

                <li className="flex items-center gap-3">
                  <FiCheck className="shrink-0 text-lg text-kanz-gold" />
                  {product.quantity > 0 ? "Available in stock" : "Currently unavailable"}
                </li>

              </ul>
            </div>

          </div>
        </div>
      </section>
  </>
}
