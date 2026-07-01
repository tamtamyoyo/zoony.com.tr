// @ts-nocheck
import { createClient } from "jsr:@supabase/supabase-js@2";
import { DOMParser } from "jsr:@b-fuze/deno-dom";

const SUPABASE_URL = Deno.env.get("SUPABASE_URL") ?? "";
const SUPABASE_SERVICE_ROLE_KEY = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY);

const RSS_FEEDS = [
  { source: "SupplyChainNews", url: "https://www.scmr.com/rss" },
  { source: "GlobalLogistics", url: "https://theloadstar.com/feed/" }
];

Deno.serve(async (req: Request) => {
    try {
        if (!SUPABASE_SERVICE_ROLE_KEY) {
            throw new Error("Missing API Keys in Environment");
        }
        await aggregateNews();
        return new Response(JSON.stringify({ message: "News fetched and updated successfully" }), {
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

async function aggregateNews() {
    console.log("🚀 Starting Zoony RSS News Fetcher...");

    for (const feed of RSS_FEEDS) {
        try {
            console.log(`Fetching from ${feed.source}...`);
            const response = await fetch(feed.url);
            if (!response.ok) continue;

            const xml = await response.text();
            
            // Basic parsing, assuming standard RSS <item> tags
            const matches = [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 3); // Get top 3 items
            
            for (const match of matches) {
                const itemXml = match[1];
                
                const titleMatch = itemXml.match(/<title><!\[CDATA\[(.*?)\]\]><\/title>|<title>(.*?)<\/title>/);
                const descMatch = itemXml.match(/<description><!\[CDATA\[(.*?)\]\]><\/description>|<description>(.*?)<\/description>/);
                const linkMatch = itemXml.match(/<link>(.*?)<\/link>/);

                const title = titleMatch ? (titleMatch[1] || titleMatch[2]) : "No Title";
                const descriptionRaw = descMatch ? (descMatch[1] || descMatch[2]) : "No Summary";
                const url = linkMatch ? linkMatch[1] : "#";

                // Strip HTML from description
                const cleanedDescription = descriptionRaw.replace(/<[^>]*>?/gm, '').substring(0, 200) + "...";

                // Check if exists to avoid duplicates
                const { data: existing } = await supabase
                    .from('news')
                    .select('id')
                    .eq('title', title)
                    .single();

                if (!existing) {
                    await supabase.from('news').insert({
                        source: feed.source,
                        title: title,
                        summary: cleanedDescription,
                        url: url,
                        published_at: new Date().toISOString()
                    });
                    console.log(`Inserted: ${title}`);
                }
            }
        } catch (err) {
            console.error(`Error parsing feed ${feed.source}:`, err);
        }
    }
}
