import React from "react";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getProductByHandle } from "@/lib/shopify";
import { ProductGallery } from "@/components/features/ProductGallery";
import { ProductDetailsPanel } from "@/components/features/ProductDetailsPanel";

export default async function ProductPage({ params }: { params: Promise<{ handle: string }> }) {
  const { handle } = await params;
  const product = await getProductByHandle(handle);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#121212] overflow-x-hidden">
      <Navbar />

      <div className="pt-32 pb-24 px-6 max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Interactive Gallery Left Side */}
          <ProductGallery images={product.gallery} title={product.title} isPoster={product.title.toLowerCase().includes('poster')} />

          {/* Product Details Right Side */}
          <ProductDetailsPanel product={product} />
        </div>
      </div>
      
      <Footer />
    </main>
  );
}
