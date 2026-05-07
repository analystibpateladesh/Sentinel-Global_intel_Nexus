import type { ResourceCategory } from "@/components/ResourceGrid";

export const navyCategories: ResourceCategory[] = [
  {
    title: "Navies & Doctrine",
    items: [
      { name: "U.S. Naval Institute", url: "https://www.usni.org", desc: "Proceedings, Naval History magazine, news.", tag: "DOCTRINE" },
      { name: "Navy.mil", url: "https://www.navy.mil", desc: "U.S. Navy official portal." },
      { name: "Royal Navy", url: "https://www.royalnavy.mod.uk", desc: "United Kingdom." },
      { name: "Indian Navy", url: "https://www.indiannavy.nic.in", desc: "Indian Navy." },
      { name: "PLAN (China)", url: "http://eng.mod.gov.cn/xb/Navy/", desc: "People's Liberation Army Navy via MoD." },
      { name: "Marine Nationale (France)", url: "https://www.defense.gouv.fr/marine", desc: "French Navy." },
      { name: "JMSDF (Japan)", url: "https://www.mod.go.jp/msdf/en/", desc: "Japan Maritime Self-Defense Force." },
      { name: "CNA China Maritime Studies", url: "https://www.usnwc.edu/Research-and-Wargaming/Research-Centers/China-Maritime-Studies-Institute", desc: "USNWC's CMSI publications." },
    ],
  },
  {
    title: "Maritime Tracking & Intelligence",
    items: [
      { name: "MarineTraffic", url: "https://www.marinetraffic.com", desc: "Global AIS vessel positions.", tag: "AIS" },
      { name: "VesselFinder", url: "https://www.vesselfinder.com", desc: "Alternative AIS with extended free history." },
      { name: "FleetMon", url: "https://www.fleetmon.com", desc: "AIS + port arrivals + alerts." },
      { name: "Equasis", url: "https://www.equasis.org", desc: "Free vessel ownership / inspection database." },
      { name: "Lloyd's List Intelligence", url: "https://www.lloydslistintelligence.com", desc: "Maritime intel (paid)." },
      { name: "USNI News Fleet Tracker", url: "https://news.usni.org/category/fleet-tracker", desc: "Weekly U.S. fleet & deployments map." },
      { name: "Naval News", url: "https://www.navalnews.com", desc: "Daily reporting on naval programs." },
      { name: "Covert Shores", url: "http://www.hisutton.com/index.html", desc: "H.I. Sutton — submarines, sea drones, naval OSINT.", tag: "OSINT" },
    ],
  },
  {
    title: "Submarines, ASW & Naval Air",
    items: [
      { name: "Submarine Matters", url: "https://gentleseas.blogspot.com", desc: "Open-source submarine analysis." },
      { name: "GlobalSecurity Naval", url: "https://www.globalsecurity.org/military/world/", desc: "Per-nation naval inventory." },
      { name: "SeaWaves", url: "https://seawaves.com", desc: "Naval magazine archive." },
      { name: "WarshipsIFR", url: "https://www.warshipsifr.com", desc: "International naval reporting." },
    ],
  },
];
