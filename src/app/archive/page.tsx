import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function ArchivePage() {
  return (
    <main className="min-h-screen bg-[#121212] overflow-x-hidden">
      <Navbar />

      <section className="pt-40 pb-24 px-6 max-w-4xl mx-auto text-center">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-7xl tracking-tighter uppercase mb-8">
          The Archive
        </h1>
        <p className="text-xl text-[#f4f1ea]/70 font-light leading-relaxed max-w-2xl mx-auto">
          Objects. Symbols. Stories. Reimagined.
        </p>
      </section>

      {/* Featured Artifact */}
      <section className="py-24 px-6 max-w-5xl mx-auto border-t border-[#f4f1ea]/10">
        <div className="text-center mb-16">
          <h2 className="text-sm uppercase tracking-[0.3em] text-[#c23a22] font-semibold mb-2">Featured Artifact</h2>
          <h3 className="font-[family-name:var(--font-space-grotesk)] text-4xl uppercase text-[#fffff0]">The Ace of Spades</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="aspect-[3/4] bg-[#1a1a1a] border border-[#f4f1ea]/10 p-8 flex flex-col justify-center items-center text-center relative overflow-hidden group">
             <div className="absolute inset-0 bg-[#b026ff]/10 blur-xl group-hover:bg-[#b026ff]/20 transition-colors duration-700 z-0" />
             <div className="relative z-10">
               <p className="text-[#f4f1ea]/30 uppercase tracking-widest text-xs mb-2">Visual Artifact</p>
               <h3 className="font-[family-name:var(--font-space-grotesk)] text-2xl uppercase mt-2 text-[#b5a642]">Crushed Ace Card</h3>
             </div>
          </div>
          
          <div className="space-y-8">
            <div>
              <h4 className="text-xs uppercase tracking-widest text-[#c23a22] mb-3">The Symbol</h4>
              <p className="text-[#f4f1ea]/80 leading-relaxed text-sm">
                Historically known as the highest and most valued card in the deck of playing cards. It is a symbol of luck, death, and fortune. The visual motif of the Ace of Spades has permeated global pop culture, from military insignia to heavy metal icons.
              </p>
            </div>
            
            <div className="pt-6 border-t border-[#f4f1ea]/10">
              <h4 className="text-xs uppercase tracking-widest text-[#f4f1ea]/40 mb-2">Available As</h4>
              <p className="text-[#b5a642] mb-4 text-sm">AOP Tote Bag</p>
              
              <Link href="/products" className="inline-block mt-2 border border-[#f4f1ea]/20 px-6 py-3 uppercase tracking-widest text-xs font-semibold hover:bg-[#fffff0] hover:text-[#121212] transition-colors">
                View Collection
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Future Archives */}
      <section className="py-32 px-6 border-t border-[#f4f1ea]/5 bg-[#121212]/50">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center">
            <h2 className="text-sm uppercase tracking-[0.3em] text-[#c23a22] font-semibold mb-2">Future Expansion</h2>
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-3xl uppercase text-[#f4f1ea]">Coming Soon</h3>
            <p className="text-[#f4f1ea]/50 text-xs mt-4 uppercase tracking-widest">No copyrighted assets. Placeholder concepts only.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: "Motorsport Archive" },
              { title: "Comic Archive" },
              { title: "Cinema Archive" },
              { title: "Heritage Archive" }
            ].map((archive, i) => (
              <div key={i} className="aspect-square bg-[#1a1a1a] border border-[#f4f1ea]/5 flex flex-col justify-center items-center text-center p-6 opacity-60">
                 <h4 className="font-[family-name:var(--font-space-grotesk)] text-lg uppercase mb-2 text-[#fffff0]">{archive.title}</h4>
                 <span className="text-xs uppercase tracking-widest text-[#c23a22]">Coming Soon</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
