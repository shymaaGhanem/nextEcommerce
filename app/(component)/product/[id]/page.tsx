import Image from 'next/image';
import {GetProductDetails} from '../../../Api/productDetails.Api';
export default async  function ProductDetails({params}:{params:{id:string}}) {
    const {id} = await params;
  const {data} = await  GetProductDetails(id);
  return (
    <div className='container w-[90%] mx-auto'>
        <div className='flex flex-wrap pt-3'>
        <div className='w-1/4'>
          <Image width={200} height={200} src={data.imageCover} className='w-full' alt='..'/>
        </div>
        <div className='w-3/4  flex flex-col justify-between'>
            <div className='px-5 '>
                 <h1 className='text-3xl font-semibold pb-4'>{data.title}</h1>
                 <p className='text-gray-600'>{data.description}</p>
            </div>
            <div className='px-5'>
 <div>
                <h3 className='text-green-700'>{data.category.name}</h3>
            </div>
              <div className="flex justify-between items-center">
                  <div>
                    <span>{data.price} EGP</span>
                   </div>
                   <div className="flex items-center">
                    <p>{data.ratingsAverage}</p>
                    <i className="fas fa-star text-amber-300"></i>
                   </div>
                  </div>
                  
                    <button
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
            </div>
           
                 
        </div>
        </div>
      
    </div>
  )
}
