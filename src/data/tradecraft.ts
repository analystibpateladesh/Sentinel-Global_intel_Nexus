import type { ResourceCategory } from "@/components/ResourceGrid";

export const tradecraftCategories: ResourceCategory[] = [
  {
    title: "Analytic Tradecraft",
    blurb: "Frameworks intelligence analysts use to reduce bias and structure judgment.",
    items: [
      { name: "ICD 203 — Analytic Standards", url: "https://www.dni.gov/files/documents/ICD/ICD%20203%20Analytic%20Standards.pdf", desc: "ODNI's binding standard for IC analysis.", tag: "STANDARD" },
      { name: "A Tradecraft Primer (CIA)", url: "https://www.cia.gov/static/955180a45afe3f5013772c313b16face/Tradecraft-Primer-apr09.pdf", desc: "Structured Analytic Techniques primer.", tag: "PRIMER" },
      { name: "Psychology of Intelligence Analysis", url: "https://www.cia.gov/resources/csi/books-monographs/psychology-of-intelligence-analysis/", desc: "Richards Heuer's classic — required reading." },
      { name: "Structured Analytic Techniques (Heuer & Pherson)", url: "https://us.sagepub.com/en-us/nam/structured-analytic-techniques-for-intelligence-analysis/book258234", desc: "ACH, Key Assumptions Check, Red Team, etc." },
      { name: "Words of Estimative Probability (Kent)", url: "https://www.cia.gov/resources/csi/static/Words-of-Estimative-Probability.pdf", desc: "Sherman Kent's foundational essay." },
    ],
  },
  {
    title: "Collection Disciplines (INTs)",
    items: [
      { name: "HUMINT — Human Intelligence", url: "https://irp.fas.org/doddir/army/fm2-22-3.pdf", desc: "FM 2-22.3 Human Intelligence Collector Operations." },
      { name: "SIGINT — Signals Intelligence", url: "https://www.nsa.gov/Signals-Intelligence/", desc: "NSA overview of SIGINT mission." },
      { name: "GEOINT — Geospatial", url: "https://www.nga.mil/about/What_is_GEOINT.html", desc: "NGA primer on GEOINT." },
      { name: "MASINT — Measurement & Signature", url: "https://irp.fas.org/agency/dod/masint/", desc: "FAS overview of MASINT." },
      { name: "OSINT — Open-Source", url: "https://www.dni.gov/index.php/what-we-do/what-is-intelligence", desc: "Definition within the IC framework." },
      { name: "FININT, CYBINT, TECHINT", url: "https://en.wikipedia.org/wiki/List_of_intelligence_gathering_disciplines", desc: "Survey of all collection INTs." },
    ],
  },
  {
    title: "Operations Security (OPSEC) & Counterintelligence",
    items: [
      { name: "OPSEC Process (NCSC)", url: "https://www.dni.gov/index.php/ncsc-how-we-work/ncsc-nittf/ncsc-nittf-resource-library", desc: "Five-step OPSEC process resources." },
      { name: "EFF Surveillance Self-Defense", url: "https://ssd.eff.org", desc: "Practical OPSEC for sources & reporters.", tag: "PRACTICAL" },
      { name: "Privacy Guides", url: "https://www.privacyguides.org", desc: "Tooling: messengers, OS, browsers." },
      { name: "Threat Modeling Manifesto", url: "https://www.threatmodelingmanifesto.org", desc: "How to model adversaries methodically." },
      { name: "Tor Project", url: "https://www.torproject.org", desc: "Anonymity network." },
      { name: "Tails", url: "https://tails.net", desc: "Amnesic live OS." },
      { name: "Qubes OS", url: "https://www.qubes-os.org", desc: "Compartmentalized desktop OS." },
    ],
  },
  {
    title: "OSINT Methodology",
    items: [
      { name: "OSINT Curious", url: "https://osintcurio.us", desc: "Articles, podcasts, 10-Minute Tips." },
      { name: "SANS OSINT Summit talks", url: "https://www.sans.org/cyber-security-summit/archives/", desc: "Free recorded talks." },
      { name: "Bellingcat Online Investigation Toolkit", url: "https://bellingcat.gitbook.io/toolkit/", desc: "End-to-end methodology." },
      { name: "GIJN OSINT Resources", url: "https://gijn.org/resource/the-global-investigative-journalism-network-osint-toolkit/", desc: "Global Investigative Journalism Network." },
      { name: "Trace Labs", url: "https://www.tracelabs.org", desc: "Crowdsourced OSINT for missing persons.", tag: "CTF" },
    ],
  },
];
