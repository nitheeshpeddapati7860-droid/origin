import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { HeroStackedCards } from "@/components/features/HeroStackedCards";
import { Waitlist } from "@/components/features/Waitlist";
import InteractiveSelector from "@/components/ui/interactive-selector";
import { getProducts, getCollections } from "@/lib/shopify";
import { ArrowRight } from "lucide-react";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";

import { AiHeroBackground } from "@/components/ui/ai-hero-background";

export default async function Home() {
  const products = await getProducts();
  const collections = await getCollections();

  return (
    <main className="min-h-screen bg-[#121212] overflow-x-hidden">
      <Navbar />

      {/* Cinematic Museum Hero */}
      <section className="relative min-h-[100svh] flex flex-col items-center justify-center pt-20 px-6">
        {/* Advanced 3D AI Background */}
        <AiHeroBackground />

        <div className="z-10 text-center w-full max-w-6xl mx-auto mt-12 md:mt-0 mb-8">
          <HandWrittenTitle title="The Culture Archive" subtitle="MUSEUM GRADE ARCHIVES. HYPE CULTURE DECOR." />
        </div>

        {/* Stacked Hero Carousel (Top 3 Products) */}
        {products.length > 0 && <HeroStackedCards products={products} />}
      </section>

      {/* Collections Section */}
      <section className="py-32 px-6 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="flex justify-between items-end border-b border-[#f4f1ea]/20 pb-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl tracking-tighter uppercase">The Archives</h2>
            <Link href="/archive" className="text-xs uppercase tracking-widest text-[#b5a642] hover:text-[#fffff0] transition-colors">View All</Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-8">
            {collections.map((collection: any, idx: number) => (
              <Link key={collection.id} href={`/collections/${collection.handle}`} className="group block border-t border-[#f4f1ea]/10 pt-6 hover:border-[#b5a642] transition-colors">
                <h3 className="text-xl font-[family-name:var(--font-space-grotesk)] uppercase mb-2 text-[#f4f1ea] group-hover:text-[#b5a642] transition-colors">
                  0{idx + 1} / {collection.title}
                </h3>
                <p className="text-[#f4f1ea]/40 text-xs uppercase tracking-widest group-hover:text-[#f4f1ea]/80 transition-colors">Explore Collection &rarr;</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Manifesto */}
      <section className="py-32 px-6 border-t border-[#f4f1ea]/5 relative">
        <div className="max-w-4xl mx-auto text-center space-y-12">
          <h2 className="text-sm uppercase tracking-[0.3em] text-[#c23a22] font-semibold">The Manifesto</h2>
          <p className="font-[family-name:var(--font-space-grotesk)] text-4xl md:text-6xl font-bold leading-none tracking-tighter text-[#fffff0] uppercase">
            ARCHIVE.<br/>
            COLLECT.<br/>
            <span className="text-[#c23a22]">OBSESS.</span>
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left mt-16 pt-16 border-t border-[#f4f1ea]/10">
            <div>
              <h3 className="text-2xl font-[family-name:var(--font-space-grotesk)] font-bold uppercase mb-4 text-[#b5a642]">01 / Motorsport & Comics</h3>
              <p className="text-[#f4f1ea]/60 text-sm leading-relaxed uppercase tracking-widest font-mono">From motorsport liveries to comic books. The visual language that shaped a generation, preserved in the archive.</p>
            </div>
            <div>
              <h3 className="text-2xl font-[family-name:var(--font-space-grotesk)] font-bold uppercase mb-4 text-[#b5a642]">02 / Games & Cinema</h3>
              <p className="text-[#f4f1ea]/60 text-sm leading-relaxed uppercase tracking-widest font-mono">From playing cards to cinema posters. We locate original artifacts, document their history, and reinterpret them.</p>
            </div>
            <div>
              <h3 className="text-2xl font-[family-name:var(--font-space-grotesk)] font-bold uppercase mb-4 text-[#b5a642]">03 / The Objects</h3>
              <p className="text-[#f4f1ea]/60 text-sm leading-relaxed uppercase tracking-widest font-mono">Origins Originals transforms these cultural artifacts into premium, collectible design objects for modern spaces.</p>
            </div>
          </div>
          <div className="pt-8 flex justify-center">
             <Link href="/design-philosophy" className="inline-flex items-center gap-3 uppercase tracking-widest text-xs font-semibold hover:text-[#b5a642] transition-colors pb-1 border-b border-transparent hover:border-[#b5a642]">
               Read the Full Story <ArrowRight size={16} />
             </Link>
          </div>
        </div>
      </section>

      {/* Instagram Feed / Interactive Selector */}
      <InteractiveSelector />

      {/* Coming Soon Archives */}
      <section className="py-32 px-6 border-t border-[#f4f1ea]/5">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="flex justify-between items-end border-b border-[#f4f1ea]/20 pb-6">
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-4xl tracking-tighter uppercase">Future Archives</h2>
            <span className="text-xs uppercase tracking-widest text-[#f4f1ea]/50">Coming Soon</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {[
              { title: "Motorsport Archive", desc: "Liveries & Racing History" },
              { title: "Comic Archive", desc: "Golden Age Art & Typography" },
              { title: "Cinema Archive", desc: "Posters & Celluloid Memories" },
              { title: "Heritage Archive", desc: "Global Visual Culture" }
            ].map((col, i) => (
              <div key={i} className="group cursor-not-allowed opacity-50 hover:opacity-100 transition-opacity">
                <div className="aspect-[4/5] bg-[#1a1a1a] mb-6 overflow-hidden relative border border-[#f4f1ea]/5">
                   <div className="absolute inset-0 bg-[#121212]/40 z-10 group-hover:bg-[#121212]/80 transition-colors duration-500"/>
                   <div className="w-full h-full flex items-center justify-center text-[#f4f1ea]/20 uppercase tracking-widest text-xs font-mono text-center px-4">
                      {col.title}<br/><span className="text-[#c23a22] mt-2 block">Coming Soon</span>
                   </div>
                </div>
                <h3 className="font-[family-name:var(--font-space-grotesk)] text-xl uppercase mb-2 text-[#f4f1ea]">{col.title}</h3>
                <p className="text-[#f4f1ea]/50 text-xs">{col.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Waitlist */}
      <section className="py-32 px-6 border-t border-[#f4f1ea]/5 bg-[#121212] relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 bg-[url('/noise.png')]" /> {/* Subtle noise texture */}
        <div className="relative z-10">
          <Waitlist />
        </div>
      </section>

      <Footer />
    </main>
  );
}
