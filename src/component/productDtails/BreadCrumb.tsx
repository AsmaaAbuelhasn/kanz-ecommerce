import type ProductDetails from '@/Types/ProductDetails';
type Props = {
  product: ProductDetails;
};

export default function BreadCrumb({product}:Props) {
  return<>
  <div className="mx-auto max-w-[1440px] px-5 pt-8 md:px-12">
        <p className="flex flex-wrap items-center gap-2 text-sm text-kanz-gray">
          Home <span>/</span> Shop <span>/</span> {product.category.name}{" "}
          <span>/</span>
          <span className="text-kanz-charcoal">{product.title}</span>
        </p>
      </div>
  </>
        
}
