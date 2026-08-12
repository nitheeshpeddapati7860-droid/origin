"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CometCard } from "@/components/ui/comet-card";

export function HeroStackedCards({ products }: { products: any[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayProducts, setDisplayProducts] = useState<any[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    if (products && products.length > 0) {
      // Shuffle the array randomly and take 3
      const shuffled = [...products].sort(() => 0.5 - Math.random());
      setDisplayProducts(shuffled.slice(0, 3));
    }
    setMounted(true);
  }, [products]);

  if (!mounted || displayProducts.length === 0) {
    return <div className="relative w-full max-w-2xl mx-auto h-[500px] md:h-[600px] flex items-center justify-center perspective-[1200px]" />;
  }

  const getVariant = (index: number) => {
    if (index === activeIndex) return "front";
    if (index === (activeIndex + 1) % displayProducts.length) return "right";
    return "left";
  };

  const variants = {
    front: {
      x: "0%",
      scale: 1,
      zIndex: 30,
      opacity: 1,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    right: {
      x: "30%",
      scale: 0.85,
      zIndex: 20,
      opacity: 0.5,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    },
    left: {
      x: "-30%",
      scale: 0.85,
      zIndex: 10,
      opacity: 0.5,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    }
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % displayProducts.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + displayProducts.length) % displayProducts.length);
  };

  return (
    <div className="relative w-full max-w-2xl mx-auto h-[500px] md:h-[600px] flex items-center justify-center perspective-[1200px]">
      <AnimatePresence>
        {displayProducts.map((product, index) => {
          const variant = getVariant(index);
          const isFront = variant === "front";

          return (
            <motion.div
              key={product.id}
              className="absolute w-[280px] md:w-[350px] h-[350px] md:h-[450px]"
              variants={variants as any}
              initial={false}
              animate={variant}
              drag={isFront ? "x" : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(e, { offset, velocity }) => {
                const swipe = offset.x;
                if (swipe < -50) {
                  handleNext();
                } else if (swipe > 50) {
                  handlePrev();
                }
              }}
              onClick={() => {
                if (!isFront) {
                  if (variant === "right") handleNext();
                  if (variant === "left") handlePrev();
                }
              }}
              style={{
                cursor: isFront ? "grab" : "pointer"
              }}
              whileTap={isFront ? { cursor: "grabbing" } : {}}
            >
              <CometCard className={`w-full h-full ${!isFront ? 'pointer-events-none' : ''}`}>
                <div className={`relative h-full border border-[#f4f1ea]/15 rounded-2xl bg-[#121212] flex flex-col overflow-hidden shadow-2xl`}>
                  
                  {isFront && (
                    <Link href={`/products/${product.handle}`} className="absolute inset-0 z-20" aria-label={`View ${product.title}`} />
                  )}

                  <div className="absolute inset-0 bg-[#b026ff]/10 blur-[40px] opacity-0 transition-opacity duration-700" />
                  
                  {product.featuredImage && !product.featuredImage.startsWith("/placeholder") ? (
                    <div className="absolute inset-0">
                       <img src={product.featuredImage} alt={product.title} className="w-full h-full object-cover" />
                       <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-[#1a1a1a] flex items-center justify-center p-6">
                       <div className="text-center">
                          <p className="text-[#f4f1ea]/30 uppercase tracking-widest text-[10px] mb-2">Editorial Image Pending</p>
                          <p className="font-[family-name:var(--font-space-grotesk)] text-[#b5a642] text-sm">{product.productNumber}</p>
                       </div>
                       <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/40 to-transparent" />
                    </div>
                  )}
                  
                  {/* Sleek Overlay Details */}
                  <div className="mt-auto p-5 md:p-6 flex flex-col justify-end relative z-10">
                    <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-[#f4f1ea]/60 mb-1.5 font-semibold">
                      {product.collection.replace(/-/g, ' ')}
                    </p>
                    <div className="flex justify-between items-end">
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg md:text-xl uppercase text-[#fffff0] leading-tight shadow-black/50 drop-shadow-md">
                        {product.title}
                      </h3>
                      <p className="font-mono text-xs text-[#b5a642] bg-[#b5a642]/10 backdrop-blur-md px-2 py-1 rounded-full border border-[#b5a642]/20 shrink-0 ml-3">
                        ₹{product.price}
                      </p>
                    </div>
                  </div>
                </div>
              </CometCard>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
