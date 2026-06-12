import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function DesignPhilosophyPage() {
  return (
    <main className="min-h-screen bg-[#121212] overflow-x-hidden">
      <Navbar />

      <section className="pt-40 pb-24 px-6 max-w-3xl mx-auto">
        <h1 className="font-[family-name:var(--font-space-grotesk)] text-5xl md:text-7xl tracking-tighter uppercase mb-12 border-b border-[#f4f1ea]/10 pb-8">
          Design<br />
          <span className="text-[#b5a642]">Philosophy</span>
        </h1>

        <div className="space-y-16 text-[#f4f1ea]/80 leading-relaxed text-lg">
          
          <div>
            <h2 className="text-xs uppercase tracking-widest text-[#c23a22] mb-4">I. Why the Archive?</h2>
            <p className="mb-6">
              Nostalgia is often dismissed as a cheap emotional trick. A yearning for a past that never really existed. But we see it differently. Nostalgia is cultural memory. It is the connective tissue between generations and passions.
            </p>
            <p>
              When you look at a vintage comic book cover, an iconic motorsport livery, or the typography on an old cinema poster, you aren&apos;t just looking at an image; you are looking at the foundational design language of our pop culture.
            </p>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-widest text-[#c23a22] mb-4">II. Why Global Pop Culture?</h2>
            <p className="mb-6">
              For decades, "premium" design meant minimalist Scandinavian furniture, Swiss typography, or Brutalist architecture. Pop culture—comic books, trading cards, racing aesthetics—was often dismissed as "fan merch" or "kitsch."
            </p>
            <p className="mb-6">
              But these are the symbols that actually define us. The Ace of Spades. The vibrant chaos of a pit lane. The golden age of comic illustration. 
            </p>
            <p>
              Origins Originals was founded to elevate this visual culture. We believe the artifacts of our fandoms are just as worthy of a museum—and your living room—as anything from the Bauhaus movement.
            </p>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-widest text-[#c23a22] mb-4">III. Why Modern Materials?</h2>
            <p className="mb-6">
              A memory is fragile, but an object should last. We don&apos;t sell fragile, dusty antiques or cheap, disposable merch. We create modern reinterpretations.
            </p>
            <p>
              By taking a classic symbol like the Ace of Spades and reimagining it as an all-over-print on a premium tote bag, or transferring a comic book panel onto edge-to-edge acrylic, we bridge the gap between heritage and the future. The design belongs to the archive; the object belongs to today.
            </p>
          </div>

          <div>
            <h2 className="text-xs uppercase tracking-widest text-[#c23a22] mb-4">IV. Why Archives Matter</h2>
            <p className="mb-6">
              The internet is a terrible archivist. Every day, the physical objects that defined 20th and 21st-century pop culture are thrown away, decaying, or lost entirely in an endless digital scroll.
            </p>
            <p>
              Our mission goes beyond commerce. Every product begins as a rescue mission. We locate, document, and reinterpret these artifacts in The Archive before they disappear forever. When you buy an object from Origins Originals, you are collecting a piece of cultural history.
            </p>
          </div>

        </div>
      </section>

      <Footer />
    </main>
  );
}
