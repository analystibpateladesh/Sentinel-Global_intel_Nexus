import type { ResourceCategory } from "@/components/ResourceGrid";

export const resourceCategories: ResourceCategory[] = [
  {
    title: "Free Declassified Archives",
    items: [
      { name: "CIA CREST / Reading Room", url: "https://www.cia.gov/readingroom/", desc: "Searchable declassified CIA documents.", tag: "ARCHIVE" },
      { name: "National Security Archive (GWU)", url: "https://nsarchive.gwu.edu", desc: "FOIA-released US gov documents." },
      { name: "FBI Vault", url: "https://vault.fbi.gov", desc: "FBI declassified records." },
      { name: "NSA Declassification", url: "https://www.nsa.gov/news-features/declassified-documents/", desc: "NSA-released materials." },
      { name: "DNI IC on the Record", url: "https://www.intel.gov", desc: "Aggregated declassified IC docs." },
      { name: "Wilson Center Digital Archive", url: "https://digitalarchive.wilsoncenter.org", desc: "Cold War & global affairs primary sources." },
      { name: "UK National Archives", url: "https://www.nationalarchives.gov.uk", desc: "British government records." },
      { name: "JFK Assassination Records", url: "https://www.archives.gov/research/jfk", desc: "Released JFK files at NARA." },
      { name: "BlackVault", url: "https://www.theblackvault.com", desc: "Independent FOIA repository." },
      { name: "GovernmentAttic", url: "https://www.governmentattic.org", desc: "FOIA documents released to the public." },
    ],
  },
  {
    title: "Books, Journals & Magazines",
    items: [
      { name: "CIA Studies in Intelligence", url: "https://www.cia.gov/resources/csi/studies-in-intelligence/", desc: "CIA's professional journal (open issues).", tag: "JOURNAL" },
      { name: "International Journal of Intelligence", url: "https://www.tandfonline.com/journals/ujic20", desc: "Peer-reviewed IC research." },
      { name: "Intelligence and National Security", url: "https://www.tandfonline.com/journals/fint20", desc: "Leading academic journal." },
      { name: "War on the Rocks", url: "https://warontherocks.com", desc: "Daily defense & national-security commentary." },
      { name: "Lawfare", url: "https://www.lawfaremedia.org", desc: "National security law & policy." },
      { name: "Foreign Affairs", url: "https://www.foreignaffairs.com", desc: "CFR's flagship journal." },
      { name: "Foreign Policy", url: "https://foreignpolicy.com", desc: "Daily international affairs." },
      { name: "The Cipher Brief", url: "https://www.thecipherbrief.com", desc: "Former IC officers' commentary." },
      { name: "SpyTalk", url: "https://www.spytalk.co", desc: "Investigative intel reporting (Substack)." },
      { name: "The Grayzone / Declassified UK / Drop Site", url: "https://www.declassifieduk.org", desc: "Adversarial investigative outlets." },
    ],
  },
  {
    title: "Free Courses & Training",
    items: [
      { name: "SANS Cyber Aces", url: "https://www.cyberaces.org", desc: "Free intro to cybersecurity foundations.", tag: "FREE" },
      { name: "Open University — Intelligence (OpenLearn)", url: "https://www.open.edu/openlearn/", desc: "Free modules on intelligence & security." },
      { name: "edX — Terrorism & Counterterrorism (Leiden)", url: "https://www.edx.org/course/terrorism-and-counterterrorism", desc: "Audit free." },
      { name: "FutureLearn — Cyber Security", url: "https://www.futurelearn.com/subjects/it-and-computer-science-courses/cyber-security", desc: "Multiple intro courses." },
      { name: "MIT OCW — Political Science", url: "https://ocw.mit.edu/courses/political-science/", desc: "Strategy, IR, security courses (free)." },
      { name: "Bellingcat Online Workshops", url: "https://www.bellingcat.com/category/resources/workshops/", desc: "Hands-on OSINT training." },
      { name: "OSINT Dojo", url: "https://www.osintdojo.com", desc: "Free OSINT learning paths." },
      { name: "MyOSINT.training", url: "https://www.myosint.training", desc: "Curated training (some paid)." },
    ],
  },
  {
    title: "Podcasts & YouTube",
    items: [
      { name: "SpyCast (Spy Museum)", url: "https://www.spymuseum.org/multimedia/spycast/", desc: "Long-running intelligence podcast." },
      { name: "Intelligence Matters (Morell)", url: "https://www.cbsnews.com/podcasts/intelligence-matters/", desc: "Former CIA acting director." },
      { name: "The Lawfare Podcast", url: "https://www.lawfaremedia.org/podcasts", desc: "National security audio." },
      { name: "War on the Rocks Podcast", url: "https://warontherocks.com/category/podcasts/", desc: "Audio companion to the site." },
      { name: "Darknet Diaries", url: "https://darknetdiaries.com", desc: "Cyber & espionage stories." },
      { name: "Real Life Spies (Mick West)", url: "https://www.youtube.com/@RealLifeSpies", desc: "Documentary-style YouTube." },
      { name: "Bellingcat YouTube", url: "https://www.youtube.com/@bellingcat", desc: "Investigations & tutorials." },
      { name: "Task & Purpose", url: "https://www.youtube.com/@TaskandPurpose", desc: "Modern military analysis." },
      { name: "Perun", url: "https://www.youtube.com/@PerunAU", desc: "Defense economics & strategy." },
    ],
  },
  {
    title: "Communities & Forums",
    items: [
      { name: "r/IntelligenceNews", url: "https://www.reddit.com/r/IntelligenceNews/", desc: "Daily IC news aggregator." },
      { name: "r/geopolitics", url: "https://www.reddit.com/r/geopolitics/", desc: "Geopolitical analysis & debate." },
      { name: "r/CredibleDefense", url: "https://www.reddit.com/r/CredibleDefense/", desc: "Moderated, source-cited defense discussion." },
      { name: "r/OSINT", url: "https://www.reddit.com/r/OSINT/", desc: "OSINT subreddit." },
      { name: "OSINT Curious Discord", url: "https://discord.com/invite/osintcurious", desc: "Active community." },
      { name: "TraceLabs Slack", url: "https://www.tracelabs.org/get-involved", desc: "OSINT for missing persons." },
    ],
  },
];
