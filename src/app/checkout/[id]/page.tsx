
"use client";

import { useState , useEffect} from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  FiMapPin,
  FiPhone,
  FiFileText,
  FiArrowRight,
  FiShoppingBag,
  FiTruck,
  FiShield,
} from "react-icons/fi";

import checkoutSchema from "@/Schema/CheckoutSchema";
import type CheckoutValues from "@/Types/Checkout";
import InputComponent from "@/component/Auth/InputComponent";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/Context/ToastContext";
import { useCartCount } from "@/Context/Cart";
import { useRouter , useParams } from "next/navigation";
import checkoutAPI from "@/CallApi/Checkout.action";
import getFromCart  from "@/CallApi/getFromCart.action";




export default function CheckoutForm() {
  const { showSuccess,showError } = useToast();
  const { cartCount } = useCartCount();
  const router = useRouter();
  const {id}:{id:string} = useParams()
  console.log(id)
  const [loading, setLoading] = useState(false);
  const [cartData, setCartData] = useState<any>(null);
const [cartLoading, setCartLoading] = useState(true);
useEffect(() => {
  async function fetchCart() {
    try {
      const response = await getFromCart();

      if (response.success) {
        setCartData(response.data.data);
      } else {
        showError(response.message);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setCartLoading(false);
    }
  }


  fetchCart();
}, []);

const subtotal = cartData?.totalCartPrice ?? 0;


  const {
    handleSubmit,
    control,
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },
    mode: "onChange",
  });
 
  async function onSave(values: CheckoutValues) {
    try {
      setLoading(true);

      console.log(values);

      // هنربط Checkout API هنا
       
    
     const data=await checkoutAPI( id, "" , values)
     console.log(data);
     if(data.status==="success"){

      showSuccess("Delivery information submitted successfully.");
      window.location.href=data.session.url
     }
     else{
      showError("sorry, something wrong")
     }

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-kanz-ivory text-kanz-charcoal">

      {/* Header */}
      <section className="bg-kanz-cream px-5 py-14 md:py-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-4 flex items-center gap-2 text-xs uppercase tracking-widest text-kanz-gray">
            <span>Home</span>
            <span>/</span>
            <span>Shopping Bag</span>
            <span>/</span>
            <span className="text-kanz-charcoal">Checkout</span>
          </div>

          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-kanz-gold">
            One step closer to yours
          </p>

          <h1 className="font-heading text-5xl md:text-7xl">
            Checkout<span className="text-kanz-gold">.</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-kanz-gray">
            Complete your delivery details and get your treasures delivered
            with care.
          </p>
        </div>
      </section>

      {/* Checkout Content */}
      <section className="mx-auto max-w-7xl px-5 py-12 md:py-16">

        <div className="grid items-start gap-10 lg:grid-cols-[1fr_400px]">

          {/* Delivery Form */}
          <div>

            <div className="mb-8">
              <p className="mb-2 text-xs uppercase tracking-[0.25em] text-kanz-gold">
                Delivery Information
              </p>

              <h2 className="font-heading text-3xl md:text-4xl">
                Where should we send it?
              </h2>

              <p className="mt-2 text-sm text-kanz-gray">
                Please provide your delivery information.
              </p>
            </div>

            <Card className="rounded-2xl border-kanz-border bg-white shadow-none">

              <CardContent className="p-6 md:p-8">

                <form
                  onSubmit={handleSubmit(onSave)}
                  className="space-y-7"
                >

                  {/* Details */}
                  <InputComponent
                    name="details"
                    control={control}
                    label="Delivery Address"
                    placeholder="Street, building, apartment..."
                    type="text"
                    autoComplete="street-address"
                    icon={FiFileText}
                  />

                  {/* Phone */}
                  <InputComponent
                    name="phone"
                    control={control}
                    label="Phone Number"
                    placeholder="01010700999"
                    type="tel"
                    autoComplete="tel"
                    icon={FiPhone}
                  />

                  {/* City */}
                  <InputComponent
                    name="city"
                    control={control}
                    label="City"
                    placeholder="e.g. Cairo"
                    type="text"
                    autoComplete="address-level2"
                    icon={FiMapPin}
                  />

                  <Separator className="bg-kanz-border" />

                  <div className="flex flex-col gap-4 sm:flex-row">

                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => router.push("/cart")}
                      className="h-12 flex-1 border-kanz-border text-kanz-charcoal hover:bg-kanz-cream"
                    >
                      Back to Bag
                    </Button>

                    <Button
                      type="submit"
                      disabled={loading}
                      className="h-12 flex-1 bg-kanz-gold text-white hover:bg-kanz-gold-hover"
                    >
                      {loading ? "Processing..." : "Place Order"}
                      {!loading && <FiArrowRight className="ml-2" />}
                    </Button>

                  </div>

                </form>

              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <aside className="lg:sticky lg:top-8">

            <Card className="overflow-hidden rounded-2xl border-kanz-border bg-white shadow-none">

              <CardHeader className="bg-kanz-charcoal p-7 text-white">

                <p className="text-xs uppercase tracking-[0.25em] text-kanz-gold">
                  Your Selection
                </p>

                <CardTitle className="font-heading text-3xl font-normal">
                  Order Summary
                </CardTitle>

              </CardHeader>

              <CardContent className="space-y-6 p-7">

                <div className="flex items-center justify-between text-sm">
                  <span className="text-kanz-gray">
                    Items
                  </span>

                  <span className="font-medium">
                    {cartCount}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-kanz-gray">
                    Shipping
                  </span>

                  <span className="text-kanz-gold">
                    EG100
                  </span>
                </div>

                <Separator className="bg-kanz-border" />

                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl">
                    Total
                  </span>

                  <span className="text-xl font-semibold">
                    {subtotal+100}
                  </span>
                </div>

                <div className="space-y-4 border-t border-kanz-border pt-5">

                  <div className="flex items-center gap-3 text-xs text-kanz-gray">
                    <FiTruck className="text-kanz-gold" size={18} />
                    Complimentary shipping on orders over EG10000
                  </div>

                  <div className="flex items-center gap-3 text-xs text-kanz-gray">
                    <FiShield className="text-kanz-gold" size={18} />
                    Secure shopping experience
                  </div>

                  <div className="flex items-center gap-3 text-xs text-kanz-gray">
                    <FiShoppingBag className="text-kanz-gold" size={18} />
                    Carefully packed treasures
                  </div>

                </div>

              </CardContent>
            </Card>

            <p className="mt-5 text-center text-[11px] leading-6 text-kanz-gray">
              A world of treasures, delivered with care.
            </p>

          </aside>

        </div>
      </section>
    </main>
  );
}
