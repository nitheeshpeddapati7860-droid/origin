import React from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MOCK_DROPS } from "@/lib/shopify/mockData";

export default function DropsIndexPage() {
  return (
    <main className="min-h-screen bg-[#121212] overflow-x-hidden">
      <Navbar />

      <section className="pt-40 pb-20 px-6 border-b border-[#f4f1ea]/10">
        <div className="max-w-7xl mx-auto text-center space-y-6">
          <h1 className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-7xl tracking-tighter uppercase text-[#fffff0]">
            Limited Drops
          </h1>
          <p className="text-xl text-[#f4f1ea]/70 font-light max-w-2xl mx-auto">
            Highly limited, collectible releases. Once they are gone, they enter The Archive forever.
          </p>
        </div>
      </section>

      <section className="py-24 px-6 max-w-5xl mx-auto">
        <div className="space-y-12">
          {MOCK_DROPS.map((drop) => {
            const releaseDate = new Date(drop.releaseDate);
            const isReleased = releaseDate < new Date();

            return (
              <Link href={`/drops/${drop.slug}`} key={drop.slug} className="block group border border-[#f4f1ea]/10 p-8 md:p-12 bg-[#1a1a1a] hover:border-[#b5a642] transition-colors">
                 <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div>
                      <p className={`text-xs uppercase tracking-widest mb-3 ${isReleased ? 'text-[#b5a642]' : 'text-[#c23a22]'}`}>
                        {isReleased ? 'Available Now' : 'Upcoming Release'}
                      </p>
                      <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl uppercase text-[#fffff0] group-hover:text-[#b5a642] transition-colors">
                        {drop.title}
                      </h2>
                      <p className="text-[#f4f1ea]/60 mt-2 max-w-xl">
                        {drop.description}
                      </p>
                    </div>
                    <div className="text-left md:text-right">
                       <p className="text-[#f4f1ea]/40 text-sm uppercase tracking-widest mb-1">Release Date</p>
                       <p className="font-mono text-[#fffff0]">{releaseDate.toLocaleDateString()}</p>
                    </div>
                 </div>
              </Link>
            )
          })}
        </div>
      </section>

      <Footer />
    </main>
  );
}
