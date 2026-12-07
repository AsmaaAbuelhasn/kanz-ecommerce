import { Suspense } from "react";
import getProductDetails from "@/CallApi/GetProduct.action";
import ProductDetailsClient from "@/component/productDtails/ProductDetailsClient";
import getProducts from "@/CallApi/GetProducts.action";
import type product from "@/Types/Products"
import type productDetails from "@/Types/ProductDetails"

async function ProductDetailsContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const [product, allProducts]: [
    productDetails,
    product[]
  ] = await Promise.all([
    getProductDetails(id),
    getProducts(),
  ]);

  const relatedProducts: product[] = allProducts
    .filter(
      (item) =>
        item.category?._id === product.category?._id &&
        item._id !== product._id
    )
    .slice(0, 4);

  return (
    <ProductDetailsClient
      product={product}
      relatedProducts={relatedProducts}
    />
  );
}

export default function ProductDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<p>Loading product...</p>}>
      <ProductDetailsContent params={params} />
    </Suspense>
  );
}