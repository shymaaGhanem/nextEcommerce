"use client"

import { AddToCart } from "@/app/Api/cartAction/addProductCart.api";
import { cartItemContext } from "@/app/context/cartContext";
import { useContext } from "react";
import { toast } from "sonner";

export default function AddBtn({productID}:{productID:string}) {


   const context = useContext(cartItemContext);
       if(!context) {throw new Error('Not Exist')}
       const {setDetails} = context;


    async function addProductToCart(){
    const response  =  await AddToCart(productID);
     setDetails(response.numOfCartItems)
     if(response.status=="success"){
      toast.success('product added succefully...!',{position:'top-center',duration:3000})
     }
  }




  return (
    <>
    <button

    onClick={()=>addProductToCart()}
                   className="
                   text-slate-50
                   w-full 
                   py-2
                   rounded-md
                   bg-green-700
                    hover:bg-green-900
                    group-hover:translate-y-[0%]
                    translate-y-[140%]
                    transition-all duration-200
                   "
                  >Add To Cart</button>
    </>
  )
}
