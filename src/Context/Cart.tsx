
"use client";

import getFromCart from "@/CallApi/getFromCart.action";
import { CartItem } from "@/Types/Cart";
import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

type CartCountContextType = {
  cartCount: number;
  setCartCount: React.Dispatch<React.SetStateAction<number>>;
  refreshCartCount: () => Promise<void>;
};

const CartCountContext = createContext<CartCountContextType | undefined>(
  undefined
);

export default function CartCountProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [cartCount, setCartCount] = useState(0);

  async function refreshCartCount() {
    try {
      const cart = await getFromCart();

      if (cart.success) {
        const products: CartItem[] = cart.data.data.products ?? [];

        const countItems = products.reduce(
          (total, item) => total + item.count,
          0
        );

        setCartCount(countItems);
      }
    } catch (error) {
      console.error("Failed to fetch cart:", error);
    }
  }

  useEffect(() => {
    refreshCartCount();
  }, []);

  return (
    <CartCountContext.Provider
      value={{ cartCount, setCartCount, refreshCartCount }}
    >
      {children}
    </CartCountContext.Provider>
  );
}

export function useCartCount() {
  const context = useContext(CartCountContext);

  if (!context) {
    throw new Error("useCartCount must be used inside CartCountProvider");
  }

  return context;
}
