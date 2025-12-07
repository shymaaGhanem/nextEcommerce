export interface Ilogin{
    email:string,
    password:string
}


export interface Register extends Ilogin{
  phone: string,
      password: string,
      rePassword: string,
}