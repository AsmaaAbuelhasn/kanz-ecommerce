"use client"
import { addToCartAPI } from '@/CallApi/AddToCart.action'
import { useToast } from "@/Context/ToastContext";
import { useRouter } from "next/navigation";
import { FiShoppingBag,FiZap } from 'react-icons/fi'
type props={
    classes:string,
    title:string,
    id:string,
}

export default function AddToCart({classes,title,id}:props) {
    const { showSuccess, showError } = useToast();
      const router = useRouter();


   
     async function handleAddToCart() {

    try {
      const result = await addToCartAPI(id);
      console.log(result)

      if (result.unauthorized) {
        showError("Sorry, You must login first.");

        setTimeout(() => {
          router.push("/auth/login");
        }, 4000);

        return;
      }

      if (!result.success) {
        showError(result.message);
        return;
      }

      showSuccess(result.message);
    } catch (error) {
      showError("Something went wrong. Please try again.");
    }
  }
  return (
    <button
                   className={classes}
                   onClick={()=>handleAddToCart()}

                 >
                    {title=="BUY NOW"?  <FiZap />:<FiShoppingBag className="text-xl" />}
                   

                   {title}
                 </button>
  )
}
