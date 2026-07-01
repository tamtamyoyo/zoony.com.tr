// @ts-nocheck
import { createClient } from "jsr:@supabase/supabase-js@2";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const OPENROUTER_API_KEY = Deno.env.get("OPENROUTER_API_KEY") ?? "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const CONTENT_PILLARS = [
    "Turkey Sourcing Guide for Electronics",
    "Quality Control Standards in Turkish Factories",
    "Logistics & Shipping Rates from Istanbul to Middle East",
    "Furniture Manufacturing in Bursa",
    "Navigating Turkish Supply Chains",
    "Textile Export Insights from Turkey"
];

Deno.serve(async (req: Request) => {
    try {
        if (!SUPABASE_SERVICE_ROLE_KEY || !OPENROUTER_API_KEY) {
            throw new Error("Missing API Keys in Environment");
        }
        await generateDailyBlog();
        return new Response(JSON.stringify({ message: "Daily Zoony blog generated successfully" }), {
            headers: { "Content-Type": "application/json" },
            status: 200,
        });
    } catch (err: unknown) {
        const error = err instanceof Error ? err.message : String(err);
        return new Response(JSON.stringify({ error }), {
            headers: { "Content-Type": "application/json" },
            status: 500,
        });
    }
});

async function generateDailyBlog() {
    console.log("🚀 Starting Zoony Daily Blog Generator...");

    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now.getTime() - start.getTime();
    const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));

    const targetPillar = CONTENT_PILLARS[dayOfYear % CONTENT_PILLARS.length];
    console.log(`📝 Selected Content Pillar: ${targetPillar}`);

    try {
        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${OPENROUTER_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                model: "openai/gpt-4o-mini",
                messages: [
                    {
                        role: "system",
                        content: `You are a world-class Turkish supply chain expert and senior copywriter for "Zoony Group", helping Arab and international businesses import from Turkey.
                        
                        CRITICAL COPYWRITING GUIDELINES:
                        1. WRITE LIKE A HUMAN EXPERT. Speak with deep, specific authority regarding Turkish sourcing, specific ports (e.g. Ambarli), specific cities (Bursa, Istanbul), and logistics.
                        2. Hemingway Style & Clarity.
                        3. INFLEXIBLE LANGUAGE SEPARATION: 
                           - 'title_ar', 'excerpt_ar', 'content_ar' MUST BE 100% ARABIC.
                           - 'title_en', 'excerpt_en', 'content_en' MUST BE 100% ENGLISH.
                        4. Output minimum 800 words with <h2>, <ul> tags for formatting.
  
                        Return ONLY valid JSON with this structure:
                        {
                            "slug": "human-friendly-slug-in-english",
                            "title_ar": "عنوان الدليل الشامل",
                            "title_en": "Comprehensive Guide Title",
                            "excerpt_ar": "ملخص تنفيذي",
                            "excerpt_en": "Executive summary",
                            "content_ar": "محتوى المقال باللغة العربية (HTML كامل)",
                            "content_en": "Full English content (HTML)",
                            "tags": ["tag1", "tag2"]
                        }`
                    },
                    { role: "user", content: `Please write today's definitive guide focusing on this core pillar: "${targetPillar}"` }
                ],
                response_format: { type: "json_object" }
            })
        });

        if (!response.ok) throw new Error(`AI API error: ${response.statusText}`);

        const data = await response.json();
        const aiData = JSON.parse(data.choices[0].message.content);

        const finalSlug = aiData.slug + "-" + new Date().toISOString().split('T')[0];

        const { error } = await supabase.from("blog_posts").insert({
            slug: finalSlug,
            title_ar: aiData.title_ar,
            title_en: aiData.title_en,
            excerpt_ar: aiData.excerpt_ar,
            excerpt_en: aiData.excerpt_en,
            content_ar: aiData.content_ar,
            content_en: aiData.content_en,
            published_at: new Date().toISOString(),
            status: "published",
            tags: aiData.tags
        });

        if (error) console.error(`❌ Blog Insert Error: ${error.message}`);
        else console.log(`✅ Blog Successfully Generated and Inserted: ${aiData.title_en}`);

    } catch (err: unknown) {
        console.error("❌ Blog Generation failed:", err instanceof Error ? err.message : String(err));
    }
}
