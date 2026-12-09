
"use server";

import { getMyToken } from "@/utilites";

export async function addToCartAPI(productId: string) {
  const token = await getMyToken();

  if (!token) {
    return {
      success: false,
      message: "Sorry, You must login first.",
      unauthorized: true,
    };
  }

  const res = await fetch(
    "https://ecommerce.routemisr.com/api/v2/cart",
    {
      method: "POST",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    return {
      success: false,
      message: data.message || "Failed to add product to cart.",
      unauthorized: false,
    };
  }

  return {
    success: true,
    message: "Product added to cart successfully.",
    data,
  };
}
