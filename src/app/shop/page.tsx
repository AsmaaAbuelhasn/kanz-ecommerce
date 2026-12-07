
import { connection } from "next/server";
import getCats from "@/CallApi/GetCats.action";
import getProducts from "@/CallApi/GetProducts.action";
import ShopClient from "./ShopClient";

export default async function ShopPage() {
  await connection();

  try {
    const [categories, products] = await Promise.all([
      getCats(),
      getProducts(),
    ]);

    return (
      <ShopClient
        categories={categories}
        products={products}
      />
    );
  } catch (error) {
    console.error("Shop Page Error:", error);

    return (
      <main className="min-h-screen bg-kanz-ivory flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-heading text-3xl text-kanz-charcoal">
            Something went wrong
          </h1>
          <p className="mt-3 text-kanz-gray">
            We couldn't load the collection. Please try again.
          </p>
        </div>
      </main>
    );
  }
}
