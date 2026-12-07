
import getFromCart  from "@/CallApi/getFromCart.action";
import CartClient from "@/component/cart/CartClient";



export default async function CartPage() {
  const response = await getFromCart();

  return (
    <CartClient
      data={response}
    />
  );
}
