"use server";

import { GoogleGenAI } from "@google/genai";
import fs from 'fs';
import path from 'path';

// Ensure the structure matches the Product Story UI
export type StoryResult = {
  productName: string;
  inspiration: string;
  designProcess: string;
  culturalContext: string;
  designerNotes: string;
};

// ============================================================================
// SERVER-SIDE CACHING
// This ensures that if ANY user visits the site, the AI isn't triggered again
// and the story remains consistent globally across all devices!
// ============================================================================
const CACHE_FILE = path.join(process.cwd(), 'src', 'data', 'ai-cache.json');

function readCache(): Record<string, StoryResult> {
  try {
    if (fs.existsSync(CACHE_FILE)) {
      const data = fs.readFileSync(CACHE_FILE, 'utf-8');
      return JSON.parse(data);
    }
  } catch (e) {}
  return {};
}

function writeCache(cache: Record<string, StoryResult>) {
  try {
    const dir = path.dirname(CACHE_FILE);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(CACHE_FILE, JSON.stringify(cache, null, 2));
  } catch (e) {
    console.warn("Could not write to server cache (expected in Vercel prod)", e);
  }
}

export async function generateProductStory(title: string, imageUrl: string): Promise<StoryResult | null> {
  try {
    // 1. Check the GLOBAL Server Cache first
    const cacheKey = title + "-" + imageUrl; // Unique key for the product
    const globalCache = readCache();
    if (globalCache[cacheKey]) {
      console.log("Loaded AI Story from Server Cache for:", title);
      return globalCache[cacheKey];
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY is not set.");
      return null;
    }

    const ai = new GoogleGenAI({ apiKey });

    // Fetch the image from the URL to send it to Gemini
    let base64Image = "";
    let mimeType = "image/jpeg";
    
    try {
      // If it's a relative path (like placeholder), we can't easily fetch it from server action without absolute URL.
      // We will handle external URLs (Shopify CDN).
      if (imageUrl.startsWith("http")) {
        const imageRes = await fetch(imageUrl);
        const arrayBuffer = await imageRes.arrayBuffer();
        base64Image = Buffer.from(arrayBuffer).toString("base64");
        mimeType = imageRes.headers.get("content-type") || "image/jpeg";
      } else {
        console.warn("Local image provided. AI generation works best with absolute URLs.");
        return null;
      }
    } catch (err) {
      console.error("Failed to fetch image for AI analysis:", err);
      return null;
    }

    const prompt = `
      You are a master curator and designer for "Origins Originals", a premium cultural archive brand.
      Analyze this product picture and its current generic title: "${title}".
      
      First, invent a highly curated, premium, and specific product name based on exactly what you see in the image (e.g. "The Ye Legacy Edition", "Raw Canvas Utility Bag", etc.).
      
      Then, write a compelling, premium "Story Behind Design" for this exact product. 
      It must feel artistic, sophisticated, and deeply rooted in cultural history or design. 
      If it is a poster of a specific person (like Kanye, Senna, etc.), speak directly about their legacy and the visual aesthetic of the artwork shown.
      If it is an object (like a tote bag or apparel), speak about its utility, texture, and minimalist design.

      Return ONLY a raw JSON object with the following exactly matching keys (no markdown formatting, no \`\`\`json block):
      {
        "productName": "The premium, curated name you invented based on the image.",
        "inspiration": "1-2 sentences about the cultural or design inspiration.",
        "designProcess": "1-2 sentences about the creation, materials, or visual style.",
        "culturalContext": "1-2 sentences about its place in culture or history.",
        "designerNotes": "1-2 sentences of personal reflection on the piece."
      }
    `;

    const response = await ai.models.generateContent({
      model: "gemini-1.5-flash",
      contents: [
        {
          role: "user",
          parts: [
            { text: prompt },
            {
              inlineData: {
                mimeType,
                data: base64Image,
              },
            },
          ],
        },
      ],
      config: {
        responseMimeType: "application/json",
      }
    });

    if (response.text) {
      // Parse the JSON (clean it up just in case)
      const cleanedText = response.text.replace(/```json/g, "").replace(/```/g, "").trim();
      const parsed = JSON.parse(cleanedText) as StoryResult;
      
      // 2. Save it to the GLOBAL Server Cache so other users get it instantly!
      globalCache[cacheKey] = parsed;
      writeCache(globalCache);
      
      return parsed;
    }

    return null;
  } catch (error) {
    console.error("AI Generation Error:", error);
    return null;
  }
}
