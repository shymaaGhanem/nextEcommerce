"use server"
import { getMyToken } from "@/app/Utilities/getMyToken"

export async  function getCart(){

const token =await getMyToken();
const tokenStr = token as string;

    const headers = {
        token: tokenStr, 
        "Content-Type": "application/json"
    };


const response =await fetch(`https://ecommerce.routemisr.com/api/v1/cart`,{
    headers:headers
})


const data = await  response.json();

return data
}