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
import { registerSchema } from "@/app/schema/register.schema";
import axios, { AxiosError } from 'axios';
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Register } from "@/app/interface/login.interface";

export default function Signup() {

  const router = useRouter();

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
    resolver:zodResolver(registerSchema)
  });


  async function handleRegister(values: Register) {
   
    try{
       const response  = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`,values)
      
       if(response.data.message == 'success'){
        //toastr
        toast.success('data send successfully....!',{position:"top-center",duration:2000})
        // login
        router.push('/login')
       }
    }catch(err:unknown){
       if(err instanceof AxiosError){
        toast.error(err?.response?.data?.message || 'there is an error',{position:"top-center",duration:2000})
       }else{
        toast.error('there is an error',{position:"top-center",duration:2000})

       }
        //toastr to show error
    }
  }


  return (
    <div className="bg-gray-100 w-[50%] my-4 mx-auto p-3 rounded-md">
      <h1 className="text-4xl text-green-700 text-center">Register Now..</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleRegister)}>
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name :</FormLabel>
                <FormControl>
                  <Input type="text" className="mb-2" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email :</FormLabel>
                <FormControl>
                  <Input type="email" className="mb-2" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password :</FormLabel>
                <FormControl>
                  <Input type="password" className="mb-2" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="rePassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password :</FormLabel>
                <FormControl>
                  <Input type="password" className="mb-2" {...field} />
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
                  <Input type="tel" className="mb-2" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
            <Button type="submit">Submit</Button>
        </form>
      </Form>
    </div>
  );
}
