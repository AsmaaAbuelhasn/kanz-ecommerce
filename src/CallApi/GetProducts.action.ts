"use server"
import Product from "../Types/Products";


export default async function getProducts():Promise<Product[]> {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/products');
    const data = await response.json();
    return data.data;

}