"use client";

import React from "react";
import { Product } from "@/lib/shopify/mockData";
import { StoryResult } from "@/app/actions/generateStory";
import { Sparkles } from "lucide-react";

export function ProductStory({ 
  story, 
  title, 
  imageUrl,
  preloadedAiStory,
  loading
}: { 
  story: Product["story"], 
  title?: string, 
  imageUrl?: string,
  preloadedAiStory?: StoryResult | null,
  loading?: boolean
}) {
  const displayStory = preloadedAiStory || story;

  if (loading) {
    return (
      <div className="space-y-12 max-w-3xl animate-pulse">
        <div className="flex items-center gap-2 mb-4 text-[#b5a642]">
          <Sparkles size={16} className="animate-spin-slow" />
          <span className="text-xs uppercase tracking-widest">AI Vision analyzing design...</span>
        </div>
        <div className="border-l border-[#f4f1ea]/10 pl-6 py-2 space-y-3">
          <div className="h-3 w-32 bg-[#f4f1ea]/10 rounded" />
          <div className="h-4 w-full bg-[#f4f1ea]/5 rounded" />
          <div className="h-4 w-3/4 bg-[#f4f1ea]/5 rounded" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-[#f4f1ea]/10">
          {[1, 2, 3].map((i) => (
            <div key={i} className={i === 3 ? "md:col-span-2 space-y-3" : "space-y-3"}>
              <div className="h-3 w-24 bg-[#f4f1ea]/10 rounded mb-4" />
              <div className="h-3 w-full bg-[#f4f1ea]/5 rounded" />
              <div className="h-3 w-full bg-[#f4f1ea]/5 rounded" />
              <div className="h-3 w-5/6 bg-[#f4f1ea]/5 rounded" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-12 max-w-3xl relative">
      {!!preloadedAiStory && (
        <div className="absolute -top-10 left-0 flex items-center gap-2 text-[#b5a642]/70">
          <Sparkles size={14} />
          <span className="text-[10px] uppercase tracking-widest">AI Vision Curated Story</span>
        </div>
      )}

      <div className="border-l border-[#b5a642] pl-6 py-2">
        <h3 className="text-xs uppercase tracking-[0.2em] text-[#f4f1ea]/50 mb-2">Designer Notes</h3>
        <p className="text-lg font-[family-name:var(--font-space-grotesk)] text-[#b5a642] leading-relaxed">
          &quot;{displayStory.designerNotes}&quot;
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8 border-t border-[#f4f1ea]/10">
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#f4f1ea]/50 mb-4">Inspiration</h3>
          <p className="text-[#f4f1ea]/80 leading-relaxed text-sm">
            {displayStory.inspiration}
          </p>
        </div>
        
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#f4f1ea]/50 mb-4">Design Process</h3>
          <p className="text-[#f4f1ea]/80 leading-relaxed text-sm">
            {displayStory.designProcess}
          </p>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-xs uppercase tracking-[0.2em] text-[#f4f1ea]/50 mb-4">Cultural Context</h3>
          <p className="text-[#f4f1ea]/80 leading-relaxed text-sm">
            {displayStory.culturalContext}
          </p>
        </div>
      </div>
    </div>
  );
}
