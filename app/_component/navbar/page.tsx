"use client"
import { cartItemContext } from "@/app/context/cartContext";
import { signOut, useSession } from "next-auth/react";
import Link from "next/link";
import { useContext } from "react";

export default function Navbar() {
  const {data} =useSession();


 const context = useContext(cartItemContext);
 if(!context) {throw new Error('Not Exist')}
 const {dataDetails} = context;

   function logOut(){
      signOut({callbackUrl:'/login'})
   }
  return (
    <div className="bg-gray-200 py-5">
         <div className="w-[90%] mx-auto flex flex-wrap justify-center md:justify-between items-center container">
            <div>
                <ul className="flex items-center gap-4">
                  <li>
                    <i className="fa-solid text-2xl fa-cart-shopping text-green-700"></i>
                    <span className="font-medium text-2xl">FreshCart</span>
                  </li>
                  <li ><Link href="/" className="green-hover">Home</Link></li>
                  <li><Link href="/product" className="green-hover">Products</Link></li>
                  {data ? 
                  <>
                  <li><Link href="/cart" className="green-hover">
                  
<button type="button" className="relative text-white bg-brand box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm p-3 focus:outline-none">
 <i className="fa-solid fa-cart-shopping text-green-800"></i>
  <div className="absolute inline-flex items-center justify-center w-6 h-6 text-xs font-bold text-red-800 bg-danger border-2 border-buffer rounded-full -top-2 -end-2">{dataDetails}</div>
</button>

                  </Link></li>
                  </>
                  :null
                  
                }
                  <li><Link href="/brands" className="green-hover">Brands</Link></li>
                  <li><Link href="/categories" className="green-hover">Categories</Link></li>
                </ul>
            </div>
            <div>
              <ul className="flex flex-wrap items-center gap-4">
                {data ? 
                   <>
                    <li><span className="text-green-600">Hi {data?.user?.name}</span></li>
                   <li><a  onClick={()=>logOut()} className="green-hover">LogOut</a></li>
                   </> :
                   <>
                  <li><Link href="/login" className="green-hover">Login</Link></li>
                   <li><Link href="/signup" className="green-hover">SignUp</Link></li>
                   </>
              }
             
                   <li>
                    <i className="fab green-hover fa-facebook"></i>
                    <i className="fab green-hover fa-twitter"></i>
                    <i className="fab green-hover fa-instagram"></i>
                    <i className="fab green-hover fa-youtube"></i>
                   </li>
                  
                   
              </ul>
            </div>
         </div>
    </div>
  )
}
