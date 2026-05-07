export interface HistoryEvent {
  year: string;
  title: string;
  blurb: string;
  link?: string;
}

export const historyEvents: HistoryEvent[] = [
  { year: "1909", title: "Birth of MI5 & MI6", blurb: "UK's Secret Service Bureau splits into Home (MI5) and Foreign (MI6) sections under Vernon Kell and Mansfield Cumming." },
  { year: "1917", title: "Zimmermann Telegram", blurb: "British Room 40 cryptanalysts intercept Germany's offer to Mexico — pulls the U.S. into WWI.", link: "https://www.archives.gov/education/lessons/zimmermann" },
  { year: "1942", title: "OSS Founded", blurb: "Office of Strategic Services under Wild Bill Donovan — direct ancestor of the CIA." },
  { year: "1945", title: "VENONA Begins", blurb: "U.S. Army SIS launches the project that will eventually decrypt Soviet cables." },
  { year: "1947", title: "National Security Act", blurb: "Creates the CIA, the NSC, and the modern U.S. defense establishment." },
  { year: "1952", title: "NSA Founded", blurb: "Truman quietly establishes the National Security Agency by classified directive." },
  { year: "1956", title: "U-2 First Flight Over USSR", blurb: "CIA's overhead reconnaissance program transforms strategic intelligence." },
  { year: "1960", title: "U-2 Shot Down — Powers", blurb: "Francis Gary Powers downed over Sverdlovsk; political crisis follows." },
  { year: "1961", title: "Bay of Pigs", blurb: "CIA-led Cuban exile invasion fails — a defining IC failure." },
  { year: "1962", title: "Cuban Missile Crisis", blurb: "U-2 imagery of Soviet MRBMs in Cuba triggers 13 days that bring the world to nuclear war." },
  { year: "1972", title: "ABM & SALT I", blurb: "National Technical Means (satellite recon) make verifiable arms control possible." },
  { year: "1985", title: "Year of the Spy", blurb: "Walker, Pollard, Howard, Ames investigations expose deep U.S. penetrations." },
  { year: "1991", title: "Collapse of the USSR", blurb: "IC fails to predict timing — sparks decades of reform debate." },
  { year: "2001", title: "9/11 Attacks", blurb: "Largest IC restructuring in 50 years; ODNI created in 2004." },
  { year: "2013", title: "Snowden Disclosures", blurb: "NSA contractor leaks reveal global SIGINT collection programs." },
  { year: "2014", title: "Little Green Men in Crimea", blurb: "Hybrid warfare doctrine demonstrated; OSINT communities mobilize." },
  { year: "2022", title: "Ukraine — OSINT War", blurb: "Real-time crowd-sourced OSINT (Bellingcat, Oryx, NASA FIRMS) reshapes wartime reporting." },
];
