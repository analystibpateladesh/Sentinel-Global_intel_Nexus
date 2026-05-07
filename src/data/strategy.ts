import type { ResourceCategory } from "@/components/ResourceGrid";

export const strategyCategories: ResourceCategory[] = [
  {
    title: "Foundational Texts (Free / Public Domain)",
    items: [
      { name: "Sun Tzu — The Art of War", url: "https://www.gutenberg.org/ebooks/132", desc: "Giles translation, public domain.", tag: "CLASSIC" },
      { name: "Clausewitz — On War", url: "https://www.clausewitzstudies.org/readings/OnWar1873/TOC.htm", desc: "Graham translation, full text." },
      { name: "Thucydides — Peloponnesian War", url: "https://www.gutenberg.org/ebooks/7142", desc: "Crawley translation." },
      { name: "Machiavelli — The Prince", url: "https://www.gutenberg.org/ebooks/1232", desc: "Marriott translation." },
      { name: "Mahan — Influence of Sea Power", url: "https://www.gutenberg.org/ebooks/13529", desc: "Foundational naval strategy." },
      { name: "Jomini — Art of War", url: "https://www.gutenberg.org/ebooks/13549", desc: "Napoleonic-era strategy." },
      { name: "Mao — On Guerrilla Warfare", url: "https://www.marxists.org/reference/archive/mao/works/1937/guerrilla-warfare/", desc: "Foundational asymmetric warfare." },
      { name: "Boyd — Discourse on W&L", url: "https://www.colonelboyd.com/boydswork", desc: "John Boyd's collected briefs (OODA)." },
    ],
  },
  {
    title: "Modern Strategy & IR Think Tanks",
    items: [
      { name: "RAND Corporation", url: "https://www.rand.org", desc: "Massive open research library.", tag: "RESEARCH" },
      { name: "CSIS", url: "https://www.csis.org", desc: "Center for Strategic and International Studies." },
      { name: "CNAS", url: "https://www.cnas.org", desc: "Center for a New American Security." },
      { name: "Brookings", url: "https://www.brookings.edu", desc: "Foreign policy program." },
      { name: "Carnegie Endowment", url: "https://carnegieendowment.org", desc: "Global policy research." },
      { name: "IISS", url: "https://www.iiss.org", desc: "International Institute for Strategic Studies." },
      { name: "Chatham House (RIIA)", url: "https://www.chathamhouse.org", desc: "UK foreign affairs institute." },
      { name: "RUSI", url: "https://rusi.org", desc: "Royal United Services Institute." },
      { name: "SIPRI", url: "https://www.sipri.org", desc: "Stockholm International Peace Research." },
      { name: "ISW", url: "https://www.understandingwar.org", desc: "Institute for the Study of War." },
      { name: "Atlantic Council", url: "https://www.atlanticcouncil.org", desc: "Includes DFRLab for digital forensics." },
      { name: "Hoover Institution", url: "https://www.hoover.org", desc: "Stanford-based policy think tank." },
    ],
  },
  {
    title: "Cyber, Info & Hybrid Warfare",
    items: [
      { name: "MITRE ATT&CK", url: "https://attack.mitre.org", desc: "Adversary tactics & techniques matrix.", tag: "FRAMEWORK" },
      { name: "DFRLab", url: "https://dfrlab.org", desc: "Digital Forensic Research Lab — disinfo." },
      { name: "Stanford Internet Observatory", url: "https://cyber.fsi.stanford.edu", desc: "Influence operations research." },
      { name: "EU DisinfoLab", url: "https://www.disinfo.eu", desc: "European disinformation research." },
      { name: "CCDCOE (NATO)", url: "https://ccdcoe.org", desc: "NATO Cooperative Cyber Defence CoE." },
      { name: "Tallinn Manual", url: "https://ccdcoe.org/research/tallinn-manual/", desc: "International law on cyber operations." },
      { name: "Recorded Future", url: "https://www.recordedfuture.com/research", desc: "Threat intelligence reports (free tier)." },
      { name: "Mandiant Threat Intel", url: "https://www.mandiant.com/resources", desc: "APT reports & whitepapers." },
    ],
  },
];
