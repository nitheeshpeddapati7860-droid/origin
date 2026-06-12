"use client";

import React, { useState, useEffect } from "react";
import { Product } from "@/lib/shopify/mockData";
import { generateProductStory, StoryResult } from "@/app/actions/generateStory";
import { Sparkles } from "lucide-react";
import { ClientAddToCartButton } from "@/components/features/ClientAddToCartButton";
import { RoomPreview } from "@/components/features/RoomPreview";
import { ProductStory } from "@/components/features/ProductStory";

export function ProductDetailsPanel({ product }: { product: Product }) {
  const [activeStory, setActiveStory] = useState<StoryResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [isAiGenerated, setIsAiGenerated] = useState(false);

  useEffect(() => {
    async function fetchAiStory() {
      if (!product.title || !product.featuredImage) return;
      
      // 1. Check local storage first so we don't regenerate every single time
      const cacheKey = `origins-ai-story-${product.id}`;
      const cachedStory = localStorage.getItem(cacheKey);
      
      if (cachedStory) {
        try {
          const parsed = JSON.parse(cachedStory);
          setActiveStory(parsed);
          setIsAiGenerated(true);
          return; // Exit early!
        } catch (e) {
          console.error("Cache parse error", e);
        }
      }

      // 2. If no cache, generate it
      setLoading(true);
      const result = await generateProductStory(product.title, product.featuredImage);
      if (result) {
        // Save it to cache so it stays forever!
        localStorage.setItem(cacheKey, JSON.stringify(result));
        setActiveStory(result);
        setIsAiGenerated(true);
      }
      setLoading(false);
    }
    fetchAiStory();
  }, [product.title, product.featuredImage, product.id]);

  const displayTitle = activeStory?.productName || product.title;

  return (
    <div className="flex flex-col pt-8 relative">
      <div className="border-b border-[#f4f1ea]/10 pb-8 mb-8">
        <p className="text-xs uppercase tracking-widest text-[#f4f1ea]/50 mb-4">{product.productNumber}</p>
        
        {loading ? (
          <div className="space-y-3 mb-4">
            <div className="h-10 w-3/4 bg-[#f4f1ea]/10 rounded animate-pulse" />
            <div className="flex items-center gap-2 text-[#b5a642]/70">
              <Sparkles size={14} className="animate-spin-slow" />
              <span className="text-[10px] uppercase tracking-widest">AI Vision renaming product...</span>
            </div>
          </div>
        ) : (
          <div className="relative">
             {isAiGenerated && (
              <div className="absolute -top-6 left-0 flex items-center gap-2 text-[#b5a642]">
                <Sparkles size={12} />
                <span className="text-[9px] uppercase tracking-widest">AI Curated Title</span>
              </div>
            )}
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-4xl md:text-5xl uppercase tracking-tighter text-[#fffff0] mb-4 transition-all duration-1000">
              {displayTitle}
            </h1>
          </div>
        )}
        
        <p className="font-mono text-2xl text-[#b5a642]">₹{product.price}</p>
      </div>

      <div className="space-y-8 mb-12">
        <div className="space-y-4">
            <h3 className="text-xs uppercase tracking-widest text-[#f4f1ea]/50">Specifications</h3>
            <ul className="text-sm text-[#f4f1ea]/80 space-y-2 border-l border-[#f4f1ea]/10 pl-4">
              <li><span className="text-[#f4f1ea]/50 w-24 inline-block">Material:</span> {product.materials}</li>
              <li><span className="text-[#f4f1ea]/50 w-24 inline-block">Size:</span> {product.size}</li>
              <li><span className="text-[#f4f1ea]/50 w-24 inline-block">Care:</span> {product.careInstructions}</li>
            </ul>
        </div>

        {/* Add to Cart Actions */}
        <div className="pt-6">
          <ClientAddToCartButton variantId={product.variantId || ""} />
          <p className="text-center text-xs text-[#f4f1ea]/40 mt-4 uppercase tracking-widest">
            {product.shippingInformation}
          </p>
        </div>
      </div>

      {/* Room Preview */}
      <div className="py-12 border-t border-[#f4f1ea]/10">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl uppercase tracking-tighter mb-8">Room Preview</h2>
        <RoomPreview productImage={product.featuredImage} />
      </div>

      {/* Story Behind Design */}
      <div className="py-12 border-t border-[#f4f1ea]/10">
        <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl uppercase tracking-tighter mb-8">Story Behind Design</h2>
        {/* We pass the activeStory down so ProductStory doesn't need to fetch again! */}
        <ProductStory 
          story={product.story} 
          title={product.title} 
          imageUrl={product.featuredImage} 
          preloadedAiStory={activeStory}
          loading={loading}
        />
      </div>

    </div>
  );
}
