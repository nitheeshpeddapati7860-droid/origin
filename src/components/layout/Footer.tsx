import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-[#121212] text-[#f4f1ea] border-t border-[#f4f1ea]/10 pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-24">
        
        {/* Brand Column */}
        <div className="md:col-span-2 space-y-6">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-3xl md:text-4xl tracking-tighter uppercase">
            Origins Originals
          </h2>
          <p className="text-xl text-[#f4f1ea]/80 font-[family-name:var(--font-space-grotesk)] leading-relaxed max-w-md">
            We preserve cultural artifacts.<br />
            <span className="text-[#b5a642]">Past. Present. Global.</span>
          </p>
          <p className="text-sm text-[#f4f1ea]/50 max-w-md leading-relaxed">
            From motorsport liveries to comic books. Origins Originals transforms cultural artifacts into premium, collectible design objects for modern spaces.
          </p>
        </div>

        {/* Links Column 1 */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#b5a642] mb-6">Collections</h3>
          <ul className="space-y-3 text-sm text-[#f4f1ea]/70">
            <li><Link href="/products" className="hover:text-[#fffff0] transition-colors">Shop All</Link></li>
            <li><span className="opacity-50 cursor-not-allowed">Motorsport Archive</span></li>
            <li><span className="opacity-50 cursor-not-allowed">Comic Archive</span></li>
            <li><Link href="/drops" className="hover:text-[#c23a22] transition-colors">Limited Drops</Link></li>
          </ul>
        </div>

        {/* Links Column 2 */}
        <div className="space-y-4">
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#b5a642] mb-6">Explore</h3>
          <ul className="space-y-3 text-sm text-[#f4f1ea]/70">
            <li><Link href="/archive" className="hover:text-[#fffff0] transition-colors">The Archive</Link></li>
            <li><Link href="/design-philosophy" className="hover:text-[#fffff0] transition-colors">Design Philosophy</Link></li>
            <li><Link href="/about" className="hover:text-[#fffff0] transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-[#fffff0] transition-colors">Contact</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center pt-8 border-t border-[#f4f1ea]/10 text-xs text-[#f4f1ea]/40 uppercase tracking-widest gap-4">
        <p>&copy; {new Date().getFullYear()} Origins Originals. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/privacy" className="hover:text-[#f4f1ea] transition-colors">Privacy</Link>
          <Link href="/terms" className="hover:text-[#f4f1ea] transition-colors">Terms</Link>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-[#f4f1ea] transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
