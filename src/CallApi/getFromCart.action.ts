
"use server";

import { getMyToken } from "@/utilites";
export default async function getFromCart() {
   
  try {
 const token = await getMyToken();
    if (!token) {
      return {
        success: false,
        unauthorized: true,
        message: "Please login to continue.",
      };
    }

    const response = await fetch(`https://ecommerce.routemisr.com/api/v2/cart`, {
      headers: {
        token
          }
    });

    const data = await response.json();

    if (!response.ok) {
      return {
        success: false,
        unauthorized: response.status === 401,
        message: data.message || "Something went wrong.",
      };
    }

    return {
      success: true,
      unauthorized: false,
      data,
      message: data.message || "Success",
    };
  } catch {
    return {
      success: false,
      unauthorized: false,
      message: "Unable to connect to the server.",
    };
  }
}



