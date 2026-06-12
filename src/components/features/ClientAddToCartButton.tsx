"use client";

import React, { useState } from "react";
import { ShoppingBag, Loader2 } from "lucide-react";
import { createCart } from "@/lib/shopify";

interface Props {
  variantId: string;
}

export function ClientAddToCartButton({ variantId }: Props) {
  const [isPending, setIsPending] = useState(false);

  const handleCheckout = async () => {
    setIsPending(true);
    try {
      // In a full app, this would use Context to update a global cart.
      // For this direct flow, we create a cart and immediately redirect to Shopify secure checkout.
      const cart = await createCart(variantId);
      
      if (cart && cart.checkoutUrl) {
        window.location.href = cart.checkoutUrl;
      } else {
        alert("Sorry, there was an issue connecting to the store.");
        setIsPending(false);
      }
    } catch (error) {
      console.error(error);
      setIsPending(false);
    }
  };

  return (
    <button 
      onClick={handleCheckout}
      disabled={isPending}
      className="w-full bg-[#fffff0] text-[#121212] py-4 uppercase tracking-widest text-sm font-semibold hover:bg-[#b5a642] transition-colors flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isPending ? (
        <><Loader2 className="animate-spin" size={18} /> Preparing Secure Checkout...</>
      ) : (
        <><ShoppingBag size={18} /> Direct Checkout</>
      )}
    </button>
  );
}
