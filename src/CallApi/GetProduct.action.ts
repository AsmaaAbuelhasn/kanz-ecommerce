"use server";
import ProductDetails from "../Types/ProductDetails";

export default async function getProductDetails(
  id: string
): Promise<ProductDetails> {
  const response = await fetch(
    `https://ecommerce.routemisr.com/api/v1/products/${id}`
  );

  const data = await response.json();

  return data.data;
}
