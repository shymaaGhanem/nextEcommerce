"use client";
import { createContext, useEffect, useState } from "react";
import { getCart } from "../Api/cartAction/getLoggedCart.api";

interface CartContextType {
  dataDetails: number | null;
  setDetails: React.Dispatch<React.SetStateAction<number | null>>;
}

export const cartItemContext = createContext<CartContextType | null>(null);

export function CartContextProvider({ children }: { children: React.ReactNode }) {
  const [dataDetails, setDetails] = useState<number | null>(null);

  async function getDetails() {
    const resp = await getCart();
    setDetails(resp.numOfCartItems);
  }

  useEffect(() => {
    getDetails();
  }, []);

  return (
    <cartItemContext.Provider value={{ dataDetails, setDetails }}>
      {children}
    </cartItemContext.Provider>
  );
}
