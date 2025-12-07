"use server"
import { getMyToken } from "@/app/Utilities/getMyToken"

export async function clearAllCart() {

const token = await getMyToken();

const tokenStr = token as string;

    const headers = {
        token: tokenStr
    };

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart`, {
        method: 'DELETE',
        headers: headers
    });

    const data = await response.json();
    return data;


}
