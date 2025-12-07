import { GetAllProducts } from "@/app/Api/allProduct.Api"
import { Iproduct } from "@/app/interface/product.interface";
import Link from "next/link";
import Image from 'next/image';
import AddBtn from "@/app/_component/addBtn/page";


export default async function Products() {
  const {data} =await GetAllProducts();


  return (
    <>
    <h2 className='text-3xl py-3'>Pupaler Products....</h2>
 <div className="container w-[90%] mx-auto my-10">
        <div className="flex flex-wrap gap-y-3">
            {data.map((product:Iproduct)=>{
              return <div key={product._id} className="w-[25%]">
                 <div className="border group overflow-hidden border-gray-300 m-3 rounded-md p-4">
                  <Link href={`/product/${product._id}`}>
                   <Image width={1000} height={3000} alt="product" src={product.imageCover}/>
                  <h3 className="text-green-700">{product.category.name}</h3>
                  <h4 className="text-xl font-medium">{product.title}</h4>
                  <div className="flex justify-between items-center">
                  <div>
                    <span>{product.price} EGP</span>
                   </div>
                   <div className="flex items-center">
                    <p>{product.ratingsAverage}</p>
                    <i className="fas fa-star text-amber-300"></i>
                   </div>
                  </div>

                  </Link>
                 
                 <AddBtn  productID={product._id}/>
                 
                 </div>
              </div>
            })}
        </div>
    </div>
    </>
   
  )
}
