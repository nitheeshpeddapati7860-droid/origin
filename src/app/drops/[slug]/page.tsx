import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MOCK_DROPS, MOCK_PRODUCTS } from "@/lib/shopify/mockData";
import { Waitlist } from "@/components/features/Waitlist";

export default async function DropPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const drop = MOCK_DROPS.find(d => d.slug === slug);
  const products = MOCK_PRODUCTS.filter(p => p.dropSlug === slug);

  if (!drop) {
    notFound();
  }

  const releaseDate = new Date(drop.releaseDate);
  const isReleased = releaseDate < new Date();

  return (
    <main className="min-h-screen bg-[#121212] overflow-x-hidden">
      <Navbar />

      <section className="pt-40 pb-20 px-6 border-b border-[#f4f1ea]/10">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#c23a22]">Limited Drop</p>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-7xl tracking-tighter uppercase text-[#fffff0]">
            {drop.title}
          </h1>
          <p className="text-xl text-[#f4f1ea]/70 font-light max-w-2xl mx-auto">
            {drop.description}
          </p>
          
          {!isReleased && (
            <div className="pt-8">
              <p className="text-[#b5a642] font-mono text-xl mb-8">Releases: {releaseDate.toLocaleDateString()}</p>
              <Waitlist />
            </div>
          )}
        </div>
      </section>

      {isReleased && (
        <section className="py-24 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {products.map((product) => (
              <Link href={`/products/${product.handle}`} key={product.id} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-[#1a1a1a] mb-6 overflow-hidden border border-[#f4f1ea]/10 relative">
                   <div className="absolute inset-0 bg-[#121212]/20 z-10 group-hover:bg-transparent transition-colors duration-500"/>
                   <div className="w-full h-full flex flex-col items-center justify-center text-[#f4f1ea]/20 uppercase tracking-widest text-xs font-mono gap-2 p-6 text-center">
                      <span>Editorial Image Pending</span>
                      <span className="text-[#b5a642]">{product.productNumber}</span>
                   </div>
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl uppercase mb-1 group-hover:text-[#b5a642] transition-colors">{product.title}</h3>
                    <p className="text-[#f4f1ea]/50 text-xs uppercase tracking-widest">{product.productNumber}</p>
                  </div>
                  <p className="font-mono text-[#b5a642]">₹{product.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <Footer />
    </main>
  );
}
