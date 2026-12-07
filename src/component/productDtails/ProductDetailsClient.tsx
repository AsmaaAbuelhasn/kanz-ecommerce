import type ProductDetails from "@/Types/ProductDetails";
import ProductDetailsComp from "@/component/productDtails/productDetails";
import type Product from "@/Types/Products";
import BreadCrumb from './BreadCrumb';
import OrangeWave from './OrangeWave';
import  ProductDetailsTabs  from "./ProductDetailsTabs";
import RelatedProducts from "./RelatedProducts";
import Promotional from "./Promotional";

type Props = {
  product: ProductDetails;
  relatedProducts: Product[];
};

export default function ProductDetailsClientt({
  product,
  relatedProducts,
}: Props) {

  return (
    <main className="overflow-hidden bg-kanz-ivory text-kanz-charcoal">

      {/* Breadcrumb */}
       <BreadCrumb product={product} />

      {/* Product Section */}
      <ProductDetailsComp product={product} />

      {/* Organic Wave */}
      <OrangeWave />

      {/* Product Details Tabs */}
      <ProductDetailsTabs
        product={product}
      />

      {/* Related Products */}
     <RelatedProducts relatedProducts={relatedProducts} />

      {/* Promotional Section */}
     <Promotional/>

    </main>
  );
}
