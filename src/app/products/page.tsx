import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getProducts } from "@/lib/shopify";

export default async function ShopAllPage() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-[#121212] overflow-x-hidden">
      <Navbar />

      <section className="pt-40 pb-20 px-6 border-b border-[#f4f1ea]/10">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-7xl tracking-tighter uppercase text-[#fffff0]">
            The Archive Collection
          </h1>
          <p className="text-xl text-[#f4f1ea]/70 font-light max-w-2xl mx-auto">
            All preserved artifacts, available for your space.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        {products.length === 0 ? (
          <div className="text-center text-[#f4f1ea]/50 py-24 uppercase tracking-widest text-sm">
            No objects currently available.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map((product) => (
              <Link href={`/products/${product.handle}`} key={product.id} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-[#1a1a1a] mb-6 overflow-hidden border border-[#f4f1ea]/10 relative">
                   <div className="absolute inset-0 bg-[#121212]/20 z-10 group-hover:bg-transparent transition-colors duration-500"/>
                   {product.featuredImage && !product.featuredImage.startsWith("/placeholder") ? (
                      <img src={product.featuredImage} alt={product.title} className="w-full h-full object-cover relative z-0" />
                   ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center text-[#f4f1ea]/20 uppercase tracking-widest text-xs font-mono gap-2 p-6 text-center">
                         <span>Editorial Image Pending</span>
                         <span className="text-[#b5a642]">{product.productNumber}</span>
                      </div>
                   )}
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm uppercase mb-1 group-hover:text-[#b5a642] transition-colors pr-2">{product.title}</h3>
                    <p className="text-[#f4f1ea]/50 text-[10px] uppercase tracking-widest">{product.productNumber}</p>
                  </div>
                  <p className="font-mono text-[#b5a642] text-sm">₹{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
