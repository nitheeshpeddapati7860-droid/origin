"use client";

import React, { useState, MouseEvent, useRef, useEffect } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";

interface ProductGalleryProps {
  images: string[];
  title: string;
  isPoster?: boolean;
}

export function ProductGallery({ images, title, isPoster = false }: ProductGalleryProps) {
  const [activeImage, setActiveImage] = useState(images[0] || "/placeholder-tote-1.jpg");

  const isFirstImage = activeImage === images[0];
  const shouldApplyTilt = isPoster && isFirstImage;

  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["100%", "0%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["100%", "0%"]);

  useEffect(() => {
    if (!shouldApplyTilt) return;
    
    // Auto-tilt animation for touch devices (Mobile)
    const isMobile = window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    
    if (isMobile) {
      let frame: number;
      let startTime = Date.now();
      
      const animate = () => {
        const elapsed = Date.now() - startTime;
        // Smooth figure-8 slow circular motion
        const newX = Math.sin(elapsed / 2000) * 0.3;
        const newY = Math.cos(elapsed / 1500) * 0.3;
        
        x.set(newX);
        y.set(newY);
        
        frame = requestAnimationFrame(animate);
      };
      
      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
    }
  }, [shouldApplyTilt, x, y]);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!shouldApplyTilt || !ref.current) return;
    // Disable mouse move if on mobile (handled by auto-tilt)
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    if (!shouldApplyTilt) return;
    if (window.matchMedia("(hover: none) and (pointer: coarse)").matches) return;
    x.set(0);
    y.set(0);
  };

  return (
    <div className="space-y-6 lg:sticky top-32 h-fit" style={{ perspective: 1200 }}>
      {/* Main Featured Image */}
      <motion.div 
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={shouldApplyTilt ? {
          rotateX,
          rotateY,
          transformStyle: "preserve-3d"
        } : {}}
        className={`aspect-[3/4] bg-[#1a1a1a] border border-[#f4f1ea]/10 relative overflow-hidden group rounded-sm transition-all duration-300 ${
          shouldApplyTilt ? "cursor-crosshair shadow-2xl hover:shadow-[0_30px_60px_rgba(0,0,0,0.6)]" : ""
        }`}
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeImage}
            src={activeImage}
            alt={title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-contain relative z-0"
            style={shouldApplyTilt ? { transform: "translateZ(40px) scale(1.05)" } : {}}
          />
        </AnimatePresence>

        {/* Glare Effect (Only for Posters on First Image) */}
        {shouldApplyTilt && (
          <>
            <motion.div 
              className="absolute pointer-events-none mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"
              style={{
                background: `radial-gradient(circle at center, rgba(255,255,255,0.6) 0%, rgba(255,255,255,0) 60%)`,
                left: glareX,
                top: glareY,
                width: "250%",
                height: "250%",
                transform: "translate(-50%, -50%) translateZ(60px)"
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-white/10 to-black/40 mix-blend-overlay pointer-events-none z-20" style={{ transform: "translateZ(50px)" }} />
          </>
        )}
      </motion.div>

      {/* Thumbnails */}
      <div className="grid grid-cols-4 gap-4">
        {images.map((url, i) => (
          <button
            key={i}
            onClick={() => setActiveImage(url)}
            className={`aspect-square bg-[#1a1a1a] overflow-hidden relative group cursor-pointer transition-all duration-300 ${
              activeImage === url ? "border-2 border-[#b5a642]" : "border border-[#f4f1ea]/10 hover:border-[#f4f1ea]/50"
            }`}
          >
            <img 
              src={url} 
              alt={`${title} gallery image ${i + 1}`} 
              className={`w-full h-full object-contain transition-opacity duration-300 ${
                activeImage === url ? "opacity-100" : "opacity-50 group-hover:opacity-100"
              }`} 
            />
          </button>
        ))}
      </div>
    </div>
  );
}
