import type { ResourceCategory } from "@/components/ResourceGrid";

export const agencyCategories: ResourceCategory[] = [
  {
    title: "United States",
    items: [
      { name: "CIA", url: "https://www.cia.gov", desc: "Central Intelligence Agency. HUMINT lead, foreign intel.", tag: "HUMINT" },
      { name: "NSA", url: "https://www.nsa.gov", desc: "National Security Agency. SIGINT & cyber.", tag: "SIGINT" },
      { name: "DIA", url: "https://www.dia.mil", desc: "Defense Intelligence Agency. Military intel for DoD." },
      { name: "FBI", url: "https://www.fbi.gov", desc: "Federal Bureau of Investigation. Domestic CI & LE." },
      { name: "NGA", url: "https://www.nga.mil", desc: "National Geospatial-Intelligence Agency.", tag: "GEOINT" },
      { name: "NRO", url: "https://www.nro.gov", desc: "National Reconnaissance Office. Spy satellites." },
      { name: "ODNI", url: "https://www.dni.gov", desc: "Office of the Director of National Intelligence — IC head." },
      { name: "INR (State Dept.)", url: "https://www.state.gov/bureaus-offices/under-secretary-for-political-affairs/bureau-of-intelligence-and-research/", desc: "Bureau of Intelligence and Research." },
    ],
  },
  {
    title: "United Kingdom & Five Eyes",
    items: [
      { name: "MI6 / SIS", url: "https://www.sis.gov.uk", desc: "UK Secret Intelligence Service.", tag: "HUMINT" },
      { name: "MI5", url: "https://www.mi5.gov.uk", desc: "UK Security Service (domestic)." },
      { name: "GCHQ", url: "https://www.gchq.gov.uk", desc: "UK signals intelligence & cyber.", tag: "SIGINT" },
      { name: "ASIS (Australia)", url: "https://www.asis.gov.au", desc: "Australian Secret Intelligence Service." },
      { name: "ASIO (Australia)", url: "https://www.asio.gov.au", desc: "Australian Security Intelligence Organisation." },
      { name: "CSIS (Canada)", url: "https://www.canada.ca/en/security-intelligence-service.html", desc: "Canadian Security Intelligence Service." },
      { name: "CSE (Canada)", url: "https://www.cse-cst.gc.ca", desc: "Communications Security Establishment." },
      { name: "GCSB (NZ)", url: "https://www.gcsb.govt.nz", desc: "Government Communications Security Bureau." },
    ],
  },
  {
    title: "Europe",
    items: [
      { name: "DGSE (France)", url: "https://www.dgse.gouv.fr", desc: "Direction générale de la sécurité extérieure." },
      { name: "DGSI (France)", url: "https://www.dgsi.interieur.gouv.fr", desc: "Domestic security." },
      { name: "BND (Germany)", url: "https://www.bnd.bund.de", desc: "Bundesnachrichtendienst — foreign intelligence." },
      { name: "BfV (Germany)", url: "https://www.verfassungsschutz.de", desc: "Domestic CI & extremism." },
      { name: "AISE / AISI (Italy)", url: "https://www.sicurezzanazionale.gov.it", desc: "Italian intel community portal." },
      { name: "CNI (Spain)", url: "https://www.cni.es", desc: "Centro Nacional de Inteligencia." },
      { name: "AIVD (Netherlands)", url: "https://english.aivd.nl", desc: "General Intelligence and Security Service." },
      { name: "FSB (Russia)", url: "http://www.fsb.ru", desc: "Federal Security Service — domestic + CI." },
      { name: "SVR (Russia)", url: "http://svr.gov.ru", desc: "Foreign Intelligence Service." },
      { name: "GRU (Russia)", url: "https://eng.mil.ru", desc: "Military intelligence (Main Directorate)." },
    ],
  },
  {
    title: "Middle East & Asia",
    items: [
      { name: "Mossad (Israel)", url: "https://www.mossad.gov.il", desc: "Foreign intelligence.", tag: "HUMINT" },
      { name: "Shin Bet / ISA (Israel)", url: "https://www.shabak.gov.il", desc: "Internal security." },
      { name: "Aman (Israel)", url: "https://www.idf.il/en/", desc: "IDF Military Intelligence Directorate." },
      { name: "GID (Jordan)", url: "https://gid.gov.jo", desc: "General Intelligence Directorate." },
      { name: "ISI (Pakistan)", url: "https://www.issi.org.pk", desc: "Inter-Services Intelligence (institute portal)." },
      { name: "RAW (India)", url: "https://www.cabsec.gov.in", desc: "Research and Analysis Wing under Cabinet Secretariat." },
      { name: "IB (India)", url: "https://www.mha.gov.in/en/about-us/intelligence-bureau", desc: "Intelligence Bureau — domestic." },
      { name: "MSS (China)", url: "https://www.12339.gov.cn", desc: "Ministry of State Security." },
      { name: "PLA SSF / NSD", url: "http://eng.mod.gov.cn", desc: "PLA Strategic Support Force / Network Systems Dept." },
      { name: "MIRS (DPRK)", url: "https://kcna.kp", desc: "Reconnaissance General Bureau (via state media)." },
      { name: "NIS (S. Korea)", url: "https://www.nis.go.kr:4016/eng/main.do", desc: "National Intelligence Service." },
      { name: "PSIA (Japan)", url: "https://www.moj.go.jp/psia/", desc: "Public Security Intelligence Agency." },
    ],
  },
];
