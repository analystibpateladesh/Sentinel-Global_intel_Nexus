import { createServerFn } from "@tanstack/react-start";
import { XMLParser } from "fast-xml-parser";
import { NEWS_SOURCES } from "@/data/news-sources";

export interface NewsItem {
  title: string;
  link: string;
  source: string;
  category: string;
  pubDate: string;
  summary: string;
}

const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });

function stripHtml(s: string): string {
  return s.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim().slice(0, 280);
}

async function fetchFeed(src: typeof NEWS_SOURCES[number]): Promise<NewsItem[]> {
  try {
    const res = await fetch(src.url, {
      headers: { "User-Agent": "SENTINEL-INTEL/1.0", Accept: "application/rss+xml, application/xml, text/xml" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const parsed = parser.parse(xml);
    const channel = parsed?.rss?.channel ?? parsed?.feed;
    if (!channel) return [];
    const rawItems = channel.item ?? channel.entry ?? [];
    const items = Array.isArray(rawItems) ? rawItems : [rawItems];
    return items.slice(0, 8).map((it: any): NewsItem => ({
      title: stripHtml(String(it.title?.["#text"] ?? it.title ?? "")),
      link: String(it.link?.["@_href"] ?? it.link ?? it.guid ?? ""),
      source: src.name,
      category: src.category,
      pubDate: String(it.pubDate ?? it.published ?? it.updated ?? new Date().toISOString()),
      summary: stripHtml(String(it.description ?? it.summary?.["#text"] ?? it.summary ?? it["content:encoded"] ?? "")),
    })).filter((x: NewsItem) => x.title && x.link);
  } catch {
    return [];
  }
}

export const getIntelNews = createServerFn({ method: "GET" }).handler(async (): Promise<NewsItem[]> => {
  const all = await Promise.all(NEWS_SOURCES.map(fetchFeed));
  const flat = all.flat();
  flat.sort((a, b) => new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime());
  return flat.slice(0, 100);
});
