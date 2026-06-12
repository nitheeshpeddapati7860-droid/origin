"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// ============================================================================
// MOCKUP TEMPLATE CONFIGURATION
// Since the AI generated 4 unique rooms, the walls might be at different angles.
// You can TWEAK THESE NUMBERS to perfectly align the poster with the wall in the image!
// ============================================================================
const ROOM_TEMPLATES = {
  living: {
    id: "living",
    name: "Living Room",
    config: {
      width: "33%",          
      height: "34%",
      top: "38%",            
      left: "62%",           
      transform: "translate(-50%, -50%) perspective(1000px) rotateY(0deg)", 
      lightingOverlay: "bg-gradient-to-tr from-white/10 via-transparent to-black/5"
    }
  },
  bedroom: {
    id: "bedroom",
    name: "Bedroom",
    config: {
      width: "45%",
      height: "32%",
      top: "34%",
      left: "50%",
      transform: "translate(-50%, -50%) perspective(1000px) rotateY(0deg)", 
      lightingOverlay: "bg-gradient-to-br from-white/10 via-transparent to-black/10"
    }
  },
  office: {
    id: "office",
    name: "Office",
    config: {
      width: "36%",
      height: "48%",
      top: "37%",
      left: "50%",
      transform: "translate(-50%, -50%) perspective(1000px) rotateY(0deg)",
      lightingOverlay: "bg-gradient-to-tr from-white/5 via-transparent to-black/10"
    }
  },
  gaming: {
    id: "gaming",
    name: "Gaming Setup",
    config: {
      width: "48%",
      height: "32%",
      top: "32%",
      left: "50%",
      transform: "translate(-50%, -50%) perspective(1000px) rotateY(0deg)",
      lightingOverlay: "bg-gradient-to-t from-[#8b5cf6]/10 via-transparent to-transparent"
    }
  }
};

const ROOM_OPTIONS = Object.values(ROOM_TEMPLATES);

interface RoomPreviewProps {
  productImage: string;
}

export function RoomPreview({ productImage }: RoomPreviewProps) {
  const [activeRoomId, setActiveRoomId] = useState<keyof typeof ROOM_TEMPLATES>("living");
  
  const activeTemplate = ROOM_TEMPLATES[activeRoomId];

  return (
    <div className="w-full space-y-6">
      {/* Navigation Tabs */}
      <div className="flex gap-4 border-b border-[#f4f1ea]/10 pb-4 overflow-x-auto no-scrollbar">
        {ROOM_OPTIONS.map((room) => (
          <button
            key={room.id}
            onClick={() => setActiveRoomId(room.id as keyof typeof ROOM_TEMPLATES)}
            className={`whitespace-nowrap uppercase tracking-widest text-xs font-semibold transition-colors ${
              activeRoomId === room.id ? "text-[#fffff0]" : "text-[#f4f1ea]/40 hover:text-[#f4f1ea]"
            }`}
          >
            {room.name}
          </button>
        ))}
      </div>

      {/* 3D Mockup Renderer */}
      <div className="relative aspect-[4/3] w-full bg-[#121212] border border-[#f4f1ea]/10 overflow-hidden rounded-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeRoomId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            className="absolute inset-0"
          >
            {/* Background Image containing the Physical Frame */}
            <div 
              className="absolute inset-0 bg-cover bg-center" 
              style={{ backgroundImage: `url('/rooms/${activeRoomId}.png')` }} 
            />
            
            {/* Template Container for the Poster (Maps exactly to the white canvas inside the frame) */}
            <div className="absolute inset-0 overflow-hidden" style={{ perspective: "1000px" }}>
              
              <motion.div 
                className="absolute z-10"
                style={{
                  width: activeTemplate.config.width,
                  height: activeTemplate.config.height,
                  top: activeTemplate.config.top,
                  left: activeTemplate.config.left,
                  transform: activeTemplate.config.transform,
                }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8, ease: "easeOut" }}
              >
                {/* Actual Product Image filling the canvas perfectly */}
                <div className="relative w-full h-full overflow-hidden mix-blend-multiply">
                  <img src={productImage} alt="Preview in room" className="w-full h-full object-cover" />
                  
                  {/* Subtle Lighting Overlay to match room ambient light */}
                  <div className={`absolute inset-0 ${activeTemplate.config.lightingOverlay} mix-blend-overlay pointer-events-none`} />
                </div>
              </motion.div>
              
            </div>
            
            <p className="absolute bottom-4 left-4 text-white/70 drop-shadow-md text-[10px] tracking-widest uppercase z-20">
              Photorealistic Template Engine
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
