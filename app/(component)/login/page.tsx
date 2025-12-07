"use client";

import { Button } from "@/components/ui/button"
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import {signIn}  from  'next-auth/react'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import  {zodResolver} from '@hookform/resolvers/zod'
import { loginSchema } from "@/app/schema/login.schema";
import { Ilogin } from "@/app/interface/login.interface";

export default function Login() {
  
    // const router = useRouter();
  
    const form = useForm({
      defaultValues: {
        email: "",
        password: "",
      },
      resolver:zodResolver(loginSchema)
    });
  
  
    async function handleLogin(values: Ilogin) {
     
  await signIn("credentials",{
  email:values.email,
  password:values.password,
  redirect:true,
  callbackUrl:"/"
})




      // try{
      //    const response  = await axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`,values)
  
      //    if(response.data.message == 'success'){
      //     //toastr
      //     toast.success('data send successfully....!',{position:"top-center",duration:2000})
      //     // login
      //     router.push('/')
      //    }
      // }catch(err:any){
      //     //toastr to show error
      //     toast.error(err.response.data.message || 'there is an error',{position:"top-center",duration:2000})
      // }
    }
  
  
    return (
      <div className="bg-gray-100 w-[50%] my-4 mx-auto p-3 rounded-md">
        <h1 className="text-4xl text-green-700 text-center">Login Now..</h1>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleLogin)}>
        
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
        
              <Button type="submit">Submit</Button>
          </form>
        </Form>
      </div>
    );
}
