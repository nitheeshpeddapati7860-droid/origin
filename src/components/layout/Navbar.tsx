"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Search, Menu, X } from "lucide-react";

export function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [collections, setCollections] = useState<{ id: string; title: string; handle: string }[]>([]);

  React.useEffect(() => {
    async function fetchCollections() {
      try {
        const res = await fetch("/api/collections");
        if (res.ok) {
          const data = await res.json();
          setCollections(data);
        }
      } catch (err) {
        console.error("Failed to fetch collections for menu", err);
      }
    }
    fetchCollections();
  }, []);

  return (
    <>
      {/* Scrolling Announcement Bar */}
      <div className="fixed top-0 w-full z-[60] bg-[#c23a22] text-[#fffff0] text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] py-2 overflow-hidden whitespace-nowrap border-b border-[#fffff0]/10">
        <div className="inline-block animate-[marquee_20s_linear_infinite]">
          <span className="mx-4">ARCHIVE SALE: BUY 2 POSTERS GET 1 FREE</span>
          <span className="mx-4">✦</span>
          <span className="mx-4">FREE SHIPPING ON ALL ORDERS</span>
          <span className="mx-4">✦</span>
          <span className="mx-4">ARCHIVE SALE: BUY 2 POSTERS GET 1 FREE</span>
          <span className="mx-4">✦</span>
          <span className="mx-4">FREE SHIPPING ON ALL ORDERS</span>
          <span className="mx-4">✦</span>
          <span className="mx-4">ARCHIVE SALE: BUY 2 POSTERS GET 1 FREE</span>
          <span className="mx-4">✦</span>
          <span className="mx-4">FREE SHIPPING ON ALL ORDERS</span>
          <span className="mx-4">✦</span>
          <span className="mx-4">ARCHIVE SALE: BUY 2 POSTERS GET 1 FREE</span>
          <span className="mx-4">✦</span>
          <span className="mx-4">FREE SHIPPING ON ALL ORDERS</span>
          <span className="mx-4">✦</span>
        </div>
      </div>

      <nav className="fixed top-8 w-full z-50 mix-blend-difference text-[#fffff0] px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-6">
          <button onClick={() => setIsMenuOpen(true)} className="hover:text-[#b5a642] transition-colors">
            <Menu size={24} strokeWidth={1.5} />
          </button>
          <button className="hover:text-[#b5a642] transition-colors hidden md:block">
            <Search size={20} strokeWidth={1.5} />
          </button>
        </div>

        <Link href="/" className="absolute left-1/2 -translate-x-1/2 font-[family-name:var(--font-space-grotesk)] text-2xl md:text-3xl tracking-tighter uppercase font-medium">
          Origins Originals
        </Link>

        <div className="flex items-center gap-6">
          <Link href="/archive" className="hidden md:block uppercase tracking-widest text-xs font-semibold hover:text-[#b5a642] transition-colors">
            The Archive
          </Link>
          <button className="hover:text-[#b5a642] transition-colors flex items-center gap-2">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="text-xs font-medium">0</span>
          </button>
        </div>
      </nav>

      {/* Full Screen Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
            className="fixed inset-0 z-[60] bg-[#121212] text-[#fffff0] p-6 md:p-12 flex flex-col"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="font-[family-name:var(--font-space-grotesk)] text-xl tracking-tighter uppercase">Menu</span>
              <button onClick={() => setIsMenuOpen(false)} className="hover:text-[#b5a642] transition-colors">
                <X size={32} strokeWidth={1} />
              </button>
            </div>

            <div className="flex flex-col md:flex-row gap-12 md:gap-24 flex-1">
              <div className="flex flex-col gap-6 text-4xl md:text-6xl font-[family-name:var(--font-space-grotesk)] tracking-tighter uppercase">
                <Link href="/products" className="hover:text-[#b5a642] transition-colors" onClick={() => setIsMenuOpen(false)}>Shop All</Link>
                {collections.map((col) => (
                  <Link key={col.id} href={`/collections/${col.handle}`} className="hover:text-[#b5a642] transition-colors" onClick={() => setIsMenuOpen(false)}>
                    {col.title}
                  </Link>
                ))}
              </div>

              {/* Secondary Navigation */}
              <div className="flex flex-col gap-4 text-lg text-[#f4f1ea]/70 mt-4 md:mt-0">
                <p className="text-xs uppercase tracking-[0.2em] text-[#b5a642] mb-2">Explore</p>
                <Link href="/archive" className="hover:text-[#fffff0] transition-colors" onClick={() => setIsMenuOpen(false)}>The Archive</Link>
                <Link href="/design-philosophy" className="hover:text-[#fffff0] transition-colors" onClick={() => setIsMenuOpen(false)}>Design Philosophy</Link>
                <Link href="/about" className="hover:text-[#fffff0] transition-colors" onClick={() => setIsMenuOpen(false)}>About Us</Link>
                <Link href="/journal" className="hover:text-[#fffff0] transition-colors" onClick={() => setIsMenuOpen(false)}>Design Journal</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
