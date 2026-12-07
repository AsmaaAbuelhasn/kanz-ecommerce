"use server";

import { getMyToken } from "@/utilites";

export async function DeleteProductFromCart(productId: string) {
  const token = await getMyToken();

  if (!token) {
    return {
      success: false,
      message: "Sorry, You must login first.",
      unauthorized: true,
    };
  }

  const res = await fetch(
    `https://ecommerce.routemisr.com/api/v2/cart/${productId}`,
    {
      method: "DELETE",
      headers: {
        token,
      },
     
    }
  );

  const data = await res.json();

  if (!res.ok) {
    return {
      success: false,
      message: data.message || "Failed to delete product.",
      unauthorized: false,
    };
  }

  return {
    success: true,
    message: "Product deleted from cart successfully.",
    data,
  };
}