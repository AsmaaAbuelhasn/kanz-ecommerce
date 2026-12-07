"use server"
import Categories from "../Types/Categories";

export default async function getCats():Promise<Categories[]> {
    const response = await fetch('https://ecommerce.routemisr.com/api/v1/categories',
        {
            cache: 'force-cache',
            next: {
                 revalidate: 60*60,
                 tags: ['cats'],},
        }
    );
    const data = await response.json();
    return data.data;

}