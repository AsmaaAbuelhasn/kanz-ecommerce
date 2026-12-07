"use server";

import CheckoutValues from "@/Types/Checkout";
import { getMyToken } from "@/utilites";


export default async function checkoutAPI(productId: string,
     url: string = process.env.NEXTAUTH_URL!,
     formValues:CheckoutValues
) {
    const  token = await getMyToken();

    if (!token) {
        throw new Error("Sorry, You must login first.");
    }



    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${productId}?url=${url}`
        ,{
            method:"POST",
            headers:{
                token:token,
                "content-type":"application/json"
            },
            body:JSON.stringify(
                {shippingAddress:formValues}
            )
        }
    )
    const data = await response.json();

    if(!response.ok){
        throw new Error(data.message || "Failed to create checkout session.");
    }
    return data;
}