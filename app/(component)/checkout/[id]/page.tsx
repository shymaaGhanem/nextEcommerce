"use client";

import { Button } from "@/components/ui/button"
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import  {zodResolver} from '@hookform/resolvers/zod'
import { checkoutSchema } from "@/app/schema/checkout.schema";
import { Icheckout } from "@/app/interface/checkout.interface";
import { useParams } from "next/navigation";
import { payProducts } from "@/app/Api/payment/checkout.api";

export default function Checkout() {
 
   const {id}:{id:string} = useParams()
  
    const form = useForm({
      defaultValues: {
       details: "",
        phone: "",
        city: ""
      },
      resolver:zodResolver(checkoutSchema)
    });
  
  
    async function handlePayment(values: Icheckout) {
       const data = await payProducts(values,id);
       if(data.status == 'success'){
        window.location.href = data.session.url;
       }
    }
  
  
    return (
      <div className="bg-gray-100 w-[50%] my-4 mx-auto p-3 rounded-md">
        <h1 className="text-4xl text-green-700 text-center">Pay Now..</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handlePayment)}>
        
            <FormField
              control={form.control}
              name="details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Details :</FormLabel>
                  <FormControl>
                    <Input type="text" className="mb-2" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="city"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>City :</FormLabel>
                  <FormControl>
                    <Input type="text" className="mb-2" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone :</FormLabel>
                  <FormControl>
                    <Input type="text" className="mb-2" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
        
              <Button type="submit">Send</Button>
          </form>
        </Form>
      </div>
    );
}


