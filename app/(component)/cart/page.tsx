"use client"
import { clearAllCart } from "@/app/Api/cartAction/clearAllProduct.api"
import { getCart } from "@/app/Api/cartAction/getLoggedCart.api"
import { removeSpacificItem } from "@/app/Api/cartAction/removeProduct.api"
import { updateProduct } from "@/app/Api/cartAction/updateCart.api"
import { cartItemContext } from "@/app/context/cartContext"
import { IProduct } from "@/app/interface/cart.interface"
import Link from "next/link"
import { useContext, useEffect, useState } from "react"

export default  function Cart() {

     const context = useContext(cartItemContext);
     if(!context) {throw new Error('Not Exist')}
     const {setDetails} = context;
  const [cartId,setCartId]= useState<string>('')
  const [cartList,setList] = useState<IProduct[]>([])
  const [totalPrice,setTotal] = useState(0);

  async function getLoggedData(){
   const data = await getCart();
   setCartId(data.cartId)
   setDetails(data.numOfCartItems)
   setList(data.data.products)
   setTotal(data.data.totalCartPrice)
  }

useEffect(()=>{
getLoggedData()
},[])


async function updateProductCart(id:string,countNumber:number){
    const response =await updateProduct(id,countNumber);
    if(response.status == "success"){
        getLoggedData()
    }
}


async function removeProduct(id:string){
  const response =await  removeSpacificItem(id);
  if(response.status == "success"){
        getLoggedData()
  }
}


async function clearAllProduct(){
   const response = await clearAllCart();
   if(response.status == "success"){
        getLoggedData()
  }
}



  return (
    <div className="container w-[90%] mx-auto my-5">
        {cartList.length > 0 ? 
        
         <div className="flex flex-wrap">
            <div className="w-3/4">
            
<button onClick={()=>clearAllProduct()} className="bg-red-500 text-white px-6 py-3 rounded-md my-3">ClearAll</button>


<div className="relative overflow-x-auto bg-neutral-primary-soft shadow-xs rounded-base border border-default">
    <table className="w-full text-sm text-left rtl:text-right text-body">
        <thead className="text-sm text-body bg-neutral-secondary-medium border-b border-default-medium">
            <tr>
                <th scope="col" className="px-16 py-3">
                    <span className="sr-only">Image</span>
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Product
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Qty
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Price
                </th>
                <th scope="col" className="px-6 py-3 font-medium">
                    Action
                </th>
            </tr>
        </thead>
        <tbody>
          {cartList.map((p,i)=>{
            return   <tr key={i} className="bg-neutral-primary-soft border-b border-default hover:bg-neutral-secondary-medium">
                <td className="p-4">
                    <img src={p.product.imageCover} className="w-16 md:w-24 max-w-full max-h-full" alt="Apple Watch"/>
                </td>
                <td className="px-6 py-4 font-semibold text-heading">
                    {p.product.title}
                </td>
                <td className="px-6 py-4">
                    <form className="max-w-xs mx-auto">
                        <label htmlFor="counter-input-1" className="sr-only">Choose quantity:</label>
                        <div className="relative flex items-center">
                            <button type="button" onClick={()=>updateProductCart(p.product._id,p.count -1)} id="decrement-button-1" data-input-counter-decrement="counter-input-1" className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14"/></svg>
                            </button>
                            <input type="text" id="counter-input-1" data-input-counter className="shrink-0 text-heading border-0 bg-transparent text-sm font-normal focus:outline-none focus:ring-0 max-w-10 text-center" placeholder="" value={p.count} required />
                            <button  onClick={()=>updateProductCart(p.product._id,p.count +1)} type="button" id="increment-button-1" data-input-counter-increment="counter-input-1" className="flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary rounded-full text-sm focus:outline-none h-6 w-6">
                                <svg className="w-3 h-3 text-heading" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h14m-7 7V5"/></svg>
                            </button>
                        </div>
                    </form>
                </td>
                <td className="px-6 py-4 font-semibold text-heading">
                    {p.price}
                </td>
                <td className="px-6 py-4">
                    <a  onClick={()=>removeProduct(p.product._id)} className="font-medium text-red-700 hover:underline">Remove</a>
                </td>
            </tr>
          })}
           
           
        </tbody>
    </table>
</div>

             </div>
            <div className="w-1/4">
                
<div className="w-full m-3 max-w-sm bg-neutral-primary-soft p-6 border border-default rounded-base shadow-xs">
   
    <div>
        
      
        <div className="flex items-center justify-between mt-6">
            <span className="text-3xl font-extrabold text-heading">Total Price : {totalPrice}</span>
            <button  type="button" className="inline-flex items-center  text-white bg-green-800 hover:bg-brand-strong box-border border border-transparent focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none">
               <Link href={`/checkout/${cartId}`}>payNow</Link> 
            </button>
        </div>
    </div>
</div>

            </div>
        </div>

        :
        <p className="text-4xl text-red-800 text-center">There Is No Products In Cart ...</p>
    }
       
    </div>
  )
}
