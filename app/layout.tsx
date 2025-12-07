import "./globals.css";
import '../node_modules/@fortawesome/fontawesome-free/css/all.min.css';
import Navbar from "./_component/navbar/page";
import { Toaster } from "@/components/ui/sonner"
import MySessionProvider from "./(component)/mysessionprovider/page";
import { CartContextProvider } from "./context/cartContext";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <MySessionProvider>
          <CartContextProvider>
            <Navbar/>
            {children}
          </CartContextProvider>

       
        <Toaster/>
        </MySessionProvider>
      </body>
    </html>
  );
}
