import type { ResourceCategory } from "@/components/ResourceGrid";

export const militaryCategories: ResourceCategory[] = [
  {
    title: "Open Databases & Trackers",
    items: [
      { name: "Military Balance (IISS)", url: "https://www.iiss.org/publications/the-military-balance/", desc: "Annual assessment of every nation's military.", tag: "REFERENCE" },
      { name: "SIPRI", url: "https://www.sipri.org", desc: "Arms transfers, military expenditure databases." },
      { name: "Global Firepower", url: "https://www.globalfirepower.com", desc: "Comparative military strength index." },
      { name: "Janes", url: "https://www.janes.com", desc: "Defense intelligence (subscription, gold standard)." },
      { name: "Oryx", url: "https://www.oryxspioenkop.com", desc: "Photographic equipment-loss tracking (Ukraine, etc.).", tag: "OSINT" },
      { name: "ACLED", url: "https://acleddata.com", desc: "Armed Conflict Location & Event Data Project." },
      { name: "Long War Journal", url: "https://www.longwarjournal.org", desc: "FDD's tracking of jihadist movements." },
      { name: "Critical Threats", url: "https://www.criticalthreats.org", desc: "AEI/ISW project mapping global threats." },
      { name: "Institute for the Study of War", url: "https://www.understandingwar.org", desc: "Daily campaign assessments.", tag: "ANALYSIS" },
      { name: "Bellingcat", url: "https://www.bellingcat.com", desc: "Investigative OSINT on conflict & atrocity." },
    ],
  },
  {
    title: "Doctrine & Field Manuals",
    items: [
      { name: "U.S. Army Publishing Directorate", url: "https://armypubs.army.mil", desc: "Field Manuals (FM), ATPs, ADPs.", tag: "DOCTRINE" },
      { name: "USMC Doctrinal Publications", url: "https://www.marines.mil/News/Publications/MCPEL/", desc: "MCDPs, MCWPs, MCTPs." },
      { name: "Joint Chiefs Doctrine", url: "https://www.jcs.mil/Doctrine/", desc: "Joint Publications (JP)." },
      { name: "Air University Press", url: "https://www.airuniversity.af.edu/AUPress/", desc: "USAF doctrine and strategy texts." },
      { name: "NATO STANAGs (public)", url: "https://nso.nato.int/nso/nsdd/main/list-promulg", desc: "Standardization agreements list." },
      { name: "FAS Military Analysis Network", url: "https://man.fas.org", desc: "Federation of American Scientists' archive." },
      { name: "DTIC", url: "https://www.dtic.mil", desc: "Defense Technical Information Center." },
      { name: "globalsecurity.org", url: "https://www.globalsecurity.org/military/", desc: "Massive open military reference." },
    ],
  },
  {
    title: "Equipment, Weapons & Vehicles",
    items: [
      { name: "Army Recognition", url: "https://armyrecognition.com", desc: "Land systems database with photos & specs." },
      { name: "Military Today", url: "http://www.military-today.com", desc: "Tanks, IFVs, artillery, small arms." },
      { name: "Weaponsystems.net", url: "http://www.weaponsystems.net", desc: "Reference for individual weapon systems." },
      { name: "Modern Firearms", url: "https://modernfirearms.net", desc: "Encyclopedia of small arms.", tag: "FIREARMS" },
      { name: "Forgotten Weapons", url: "https://www.forgottenweapons.com", desc: "Historical & rare firearms (Ian McCollum)." },
      { name: "Missile Threat (CSIS)", url: "https://missilethreat.csis.org", desc: "Missile systems of the world." },
      { name: "Nuclear Notebook (FAS)", url: "https://fas.org/initiative/nuclear-notebook/", desc: "Authoritative nuclear arsenal estimates." },
    ],
  },
  {
    title: "Special Operations & Tactics",
    items: [
      { name: "SOCOM", url: "https://www.socom.mil", desc: "U.S. Special Operations Command." },
      { name: "SOF News", url: "https://sof.news", desc: "Open reporting on global SOF." },
      { name: "Small Wars Journal", url: "https://smallwarsjournal.com", desc: "Counterinsurgency & irregular warfare.", tag: "COIN" },
      { name: "Modern War Institute (West Point)", url: "https://mwi.westpoint.edu", desc: "Contemporary warfare research." },
      { name: "RAND Arroyo / Project AIR FORCE", url: "https://www.rand.org/about/divisions.html", desc: "Service-specific RAND research." },
    ],
  },
];
