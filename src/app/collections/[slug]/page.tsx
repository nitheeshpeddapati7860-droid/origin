import React from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MOCK_COLLECTIONS } from "@/lib/shopify/mockData";
import { getProducts, getCollections } from "@/lib/shopify";

export default async function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  
  // Fetch live collections from Shopify API
  const collections = await getCollections();
  // Find the live collection or fallback to mock collection for styling
  const liveCollection = collections.find((c: any) => c.handle === slug);
  const mockCollection = MOCK_COLLECTIONS.find((c: any) => c.slug === slug) as any;
  
  const collection = liveCollection ? {
    slug: liveCollection.handle,
    title: liveCollection.title,
    description: mockCollection?.description || "A curated selection of artifacts.",
    year: mockCollection?.year || "Current",
    mood: mockCollection?.mood || "Premium",
    curatorNote: mockCollection?.curatorNote || "Every object here tells a story.",
    featuredImage: mockCollection?.featuredImage || "/placeholder-tote-1.jpg"
  } : mockCollection;

  // Fetch live products from Shopify API
  const allProducts = await getProducts();
  // We check if product is associated. 
  const products = allProducts.filter(p => 
    (p.collectionHandles && p.collectionHandles.includes(slug)) || p.collection === slug
  );

  if (!collection) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#121212] overflow-x-hidden">
      <Navbar />

      <section className="pt-40 pb-20 px-6 border-b border-[#f4f1ea]/10">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#b5a642]">Collection Mood: {collection.mood}</p>
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-7xl tracking-tighter uppercase text-[#fffff0]">
            {collection.title}
          </h1>
          <p className="text-xl text-[#f4f1ea]/70 font-light max-w-2xl mx-auto">
            {collection.description}
          </p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        {products.length === 0 ? (
          <div className="text-center text-[#f4f1ea]/50 py-24 uppercase tracking-widest text-sm">
            Objects for this collection are currently in the archive.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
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
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl uppercase mb-1 group-hover:text-[#b5a642] transition-colors">{product.title}</h3>
                    <p className="text-[#f4f1ea]/50 text-xs uppercase tracking-widest">{product.productNumber}</p>
                  </div>
                  <p className="font-mono text-[#b5a642]">₹{product.price}</p>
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
