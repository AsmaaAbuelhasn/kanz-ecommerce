"use server";

import { getMyToken } from "@/utilites";

export async function UpdateCartAPI(productId: string,count:number) {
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
      method: "PUT",
      headers: {
        token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ count:count }),
    }
  );

  const data = await res.json();

  if (!res.ok) {
    return {
      success: false,
      message: data.message || "Failed to update cart.",
      unauthorized: false,
    };
  }

  return {
    success: true,
    message: "Product updated in cart successfully.",
    data,
  };
}