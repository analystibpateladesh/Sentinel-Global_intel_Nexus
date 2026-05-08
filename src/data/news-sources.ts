// Curated RSS feeds for intelligence/military/security news.
export interface NewsSource {
  name: string;
  url: string;
  category: "intel" | "military" | "cyber" | "geo" | "osint";
}

export const NEWS_SOURCES: NewsSource[] = [
  { name: "Reuters World", url: "https://feeds.reuters.com/Reuters/worldNews", category: "geo" },
  { name: "BBC World", url: "https://feeds.bbci.co.uk/news/world/rss.xml", category: "geo" },
  { name: "Al Jazeera", url: "https://www.aljazeera.com/xml/rss/all.xml", category: "geo" },
  { name: "Defense News", url: "https://www.defensenews.com/arc/outboundfeeds/rss/?outputType=xml", category: "military" },
  { name: "Breaking Defense", url: "https://breakingdefense.com/feed/", category: "military" },
  { name: "The War Zone", url: "https://www.twz.com/feed", category: "military" },
  { name: "War on the Rocks", url: "https://warontherocks.com/feed/", category: "military" },
  { name: "Bellingcat", url: "https://www.bellingcat.com/feed/", category: "osint" },
  { name: "ISW Updates", url: "https://www.understandingwar.org/rss.xml", category: "intel" },
  { name: "The Cipher Brief", url: "https://www.thecipherbrief.com/feed", category: "intel" },
  { name: "Krebs on Security", url: "https://krebsonsecurity.com/feed/", category: "cyber" },
  { name: "The Record", url: "https://therecord.media/feed/", category: "cyber" },
  { name: "DarkReading", url: "https://www.darkreading.com/rss.xml", category: "cyber" },
  { name: "CISA Advisories", url: "https://www.cisa.gov/cybersecurity-advisories/all.xml", category: "cyber" },
  { name: "RAND Reports", url: "https://www.rand.org/topics/national-security.xml", category: "intel" },
  { name: "RUSI Commentary", url: "https://rusi.org/explore-our-research/publications/commentary/rss.xml", category: "intel" },
];
