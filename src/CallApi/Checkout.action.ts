
"use server";

import CheckoutValues from "@/Types/Checkout";
import { getMyToken } from "@/utilites";

export default async function checkoutAPI(
  productId: string,
  formValues: CheckoutValues
) {
  const token = await getMyToken();

  if (!token) {
    throw new Error("Sorry, You must login first.");
  }

  const baseUrl = process.env.NEXTAUTH_URL;

  if (!baseUrl) {
    throw new Error("NEXTAUTH_URL is missing");
  }

  const checkoutUrl = new URL(
    `https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${productId}`
  );

  checkoutUrl.searchParams.set("url", baseUrl);

  const response = await fetch(checkoutUrl.toString(), {
    method: "POST",
    headers: {
      token,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      shippingAddress: formValues,
    }),
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to create checkout session.");
  }

  return data;
}
