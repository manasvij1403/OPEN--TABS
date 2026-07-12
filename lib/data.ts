import { CompetitionEvent } from "./types";

// Parsed directly from the source spreadsheet (Open_Tabs_-_Sheet3).
// This acts as the offline fallback so the calendar is always populated —
// getEvents() in sheets.ts prefers the LIVE Google Sheet and only falls
// back to this list if that fetch fails or returns zero rows.
const raw: Omit<CompetitionEvent, "id" | "mode">[] & { modeRaw: string }[] = [] as any;

interface RawRow {
  name: string;
  organisation: string;
  modeRaw: string;
  timeline: string;
  link: string;
  note?: string;
}

const rows: RawRow[] = [
  { name: "HSBC/HKU Asia Pacific Business Case Competition", organisation: "HSBC / HKU", modeRaw: "Offline", timeline: "August", link: "https://competition.acrc.hku.hk/", note: "Travel & stay sponsored" },
  { name: "Shaastra Smart City Challenge", organisation: "IIT Madras — Shaastra", modeRaw: "Online", timeline: "Dec – Jan", link: "https://unstop.com/competitions/shaastra-smart-city-challenge-s2c2-2026-shaastra-2026-iit-madras-1581681" },
  { name: "Elan & nVision", organisation: "IIT Hyderabad — Elan & nVision Fest", modeRaw: "Offline", timeline: "Dec – Jan", link: "https://unstop.com/competitions/nvisionx26-case-study-elan-nvision-2026-elan-nvision-1596030" },
  { name: "Yukti", organisation: "IIM Tiruchirappalli — Dhruva Fest", modeRaw: "Offline", timeline: "Dec – Jan", link: "https://unstop.com/competitions/yukti-a-case-study-competition-by-the-social-responsibility-club-elixir-of-iim-trichy-dhruva-iim-trichy-indian-institu-72577" },
  { name: "Business Game", organisation: "E-Cell IIT Kharagpur — Global Entrepreneurship Summit", modeRaw: "Offline", timeline: "Jan", link: "https://unstop.com/competitions/business-game-iit-kharagpur-1627404" },
  { name: "Udbhav", organisation: "IIM Lucknow — Manfest", modeRaw: "Online", timeline: "Jan – Feb", link: "https://unstop.com/competitions/udbhav26-annual-flagship-hr-case-competition-manfest-varchasva-2025-26-iim-lucknow-1628386" },
  { name: "B2C Marketing Case Comp", organisation: "IIM Indore — IRIS Fest", modeRaw: "Online", timeline: "Dec – Jan", link: "https://unstop.com/competitions/b2c-marketing-case-competition-iris-2026-iim-indores-flagship-fest-iim-indore-1596897" },
  { name: "Decrypt", organisation: "IIT Kanpur — E-Summit", modeRaw: "Online", timeline: "Jan", link: "https://unstop.com/competitions/decrypt-e-summit25-26-iit-kanpur-1609760" },
  { name: "Vanguard", organisation: "IIM Kozhikode — Backwaters", modeRaw: "Online", timeline: "Dec – Jan", link: "https://unstop.com/competitions/vanguard-2026-the-flagship-strategy-case-competition-indian-institute-of-management-iim-kozhikode-1605548" },
  { name: "Kotler Sutra", organisation: "IIM Kozhikode — Backwaters", modeRaw: "Offline", timeline: "Dec – Jan", link: "https://unstop.com/competitions/kotler-sutra-backwaters-2026-iim-kozhikodes-management-festival-indian-institute-of-management-iim-kozhikod-1586053" },
  { name: "Kasepreneurs", organisation: "E-Cell IIM Kozhikode — Start-O-Sphere Summit", modeRaw: "Online", timeline: "Jan – Feb", link: "https://unstop.com/competitions/kasepreneurs-national-casestudy-competition-indian-institute-of-management-iim-kozhikode-1369803" },
  { name: "Mantravat", organisation: "IIM Udaipur — Solaris Fest", modeRaw: "Online", timeline: "Oct", link: "https://unstop.com/competitions/mantravat-the-flagship-case-competition-solaris-2025-indian-institute-of-management-iim-udaipur-1568897" },
  { name: "ConsultQuest", organisation: "IIM Udaipur — Solaris Fest", modeRaw: "Online", timeline: "Oct", link: "https://unstop.com/quiz/consultquest-solaris-2025-indian-institute-of-management-iim-udaipur-1569048" },
  { name: "Advitiya Case Study Competition", organisation: "IIT Ropar — Advitiya Fest", modeRaw: "Online", timeline: "Jan – Feb", link: "https://unstop.com/competitions/advitiya-case-study-competition-advitiya26-indian-institute-of-technology-iit-ropar-1621641" },
  { name: "Anwesha", organisation: "IIT Patna", modeRaw: "Online", timeline: "Feb", link: "https://unstop.com/competitions/robo-iot-nexus-anwesha25-indian-institute-of-technology-iit-patna-1385670" },
  { name: "Caselympics 2.0", organisation: "Ramjas College, DU — Arbitrage Fest", modeRaw: "Offline", timeline: "Jan – Feb", link: "https://unstop.com/competitions/caselympics-20-the-case-competition-ramjas-college-university-of-delhi-1622947" },
  { name: "L'economiste", organisation: "Hindu College, DU", modeRaw: "Offline", timeline: "Feb – March", link: "https://unstop.com/college-fests/leconomiste-2025-hindu-college-university-of-delhi-du-new-delhi-325080" },
  { name: "Episteme", organisation: "SRCC, DU", modeRaw: "Offline", timeline: "Feb", link: "https://unstop.com/college-fests/episteme-2026-shri-ram-college-of-commerce-university-of-delhi-442006" },
  { name: "Samarpan", organisation: "SRCC, DU", modeRaw: "Offline", timeline: "March", link: "https://unstop.com/college-fests/samarpan-2026-shri-ram-college-of-commerce-university-of-delhi-439523" },
  { name: "SRCC Business Conclave", organisation: "SRCC, DU", modeRaw: "Offline", timeline: "Feb", link: "https://unstop.com/competitions/shri-ram-case-competition-srcc-business-conclave-2026-srcc-du-1625954" },
  { name: "SHARE IITK Global Case Competition", organisation: "IIT Kanpur — Techkriti", modeRaw: "Online", timeline: "March", link: "https://unstop.com/competitions/share-iitk-global-case-competition-iit-kanpur-1655606" },
  { name: "Product Challenge", organisation: "IIT Kanpur — Techkriti", modeRaw: "Online", timeline: "March", link: "https://unstop.com/competitions/product-challenge-techkriti25-iit-kanpur-1382052" },
  { name: "Casecation", organisation: "IIT Delhi — Tryst", modeRaw: "Offline", timeline: "Feb", link: "https://unstop.com/competitions/casecation-tryst26-iit-delhi-1640339" },
  { name: "Case & Capital", organisation: "Lady Shri Ram College for Women, DU — Comquest", modeRaw: "Online", timeline: "Sep", link: "https://unstop.com/competitions/case-capital-compete-conquer-capitalize-comquest-2025-26-lady-shri-ram-college-for-women-lsr-du-new-delhi-1554103" },
  { name: "Touchstone — A Marketing Competition", organisation: "IIM Shillong — Khlurthma 13.0", modeRaw: "Online", timeline: "Feb", link: "https://unstop.com/competitions/touchstone-a-marketing-competition-khlurthma-130-iim-shillong-1385683" },
  { name: "i5 Summit", organisation: "IIM Indore", modeRaw: "Offline + Online", timeline: "August", link: "https://unstop.com/college-fests/i5-summit-2026-indian-institute-of-management-iim-indore-484258/amp" },
  { name: "Ignite 180", organisation: "Kirori Mal College, DU — 180 Degrees Consulting", modeRaw: "Offline + Online", timeline: "Oct", link: "https://unstop.com/college-fests/ignite-180-40-180-degrees-consulting-kirori-mal-college-263583" },
  { name: "The Red Brick Summit", organisation: "IIM Ahmedabad", modeRaw: "Offline + Online", timeline: "Oct", link: "https://unstop.com/college-fests/the-red-brick-summit-trbs-2025-indian-institute-of-management-iim-ahmedabad-381686" },
  { name: "Bona Consilia Challenge (BCC)", organisation: "IIT Bombay — SJMSOM Avenues", modeRaw: "Online", timeline: "Oct", link: "https://unstop.com/competitions/bona-consilia-challengebcc-the-consulting-case-competition-avenues-2025-sjmsom-1570616" },
  { name: "BrAINWARS", organisation: "Bain & Co.", modeRaw: "Offline + Online", timeline: "Feb", link: "", note: "Invite-only for 2nd & 3rd years of select colleges" },
  { name: "EY Cafta Case Championship", organisation: "EY", modeRaw: "Online", timeline: "March", link: "https://www.ey.com/en_in/services/consulting/cafta-case-championship-2025" },
  { name: "ProdExpo", organisation: "IIM Calcutta", modeRaw: "Online", timeline: "Dec – Jan", link: "https://unstop.com/competitions/prod-a-thon-prodexpo-50-prodexpo-50-iim-calcutta-1608628" },
  { name: "Hult Prize", organisation: "Hult International Business School", modeRaw: "Offline", timeline: "Sep", link: "https://www.hultprize.org/competition" },
  { name: "180DC Global Case Competition", organisation: "180 Degrees Consulting", modeRaw: "Offline + Online", timeline: "Sep", link: "https://180dc.org/programs/global-case-competition" },
  { name: "The Ken Case Competition", organisation: "The Ken", modeRaw: "Offline + Online", timeline: "Sep", link: "https://the-ken.com/case-competition-2025/" },
  { name: "Nation Building Case Competition", organisation: "Nation Building", modeRaw: "Offline + Online", timeline: "Dec – Jan", link: "", note: "Invite-only for 2nd & 3rd years of select colleges" },
  { name: "Ace The Case", organisation: "IMA Student Case Competition", modeRaw: "Online", timeline: "April", link: "https://imasccapac.secure-platform.com/a/organizations/main/home" },
  { name: "Econundrum Fest", organisation: "St. Xavier's College, Mumbai", modeRaw: "Offline", timeline: "Jan", link: "https://www.instagram.com/econundrum_fest/" },
  { name: "Enventure Fest (CaseQuest)", organisation: "E-Cell, St. Xavier's College, Mumbai", modeRaw: "Offline", timeline: "Jan", link: "https://unstop.com/competitions/casequest-business-case-competition-enventure26-st-xaviers-college-sxc-mumbai-1615656" },
  { name: "Zephyrus Fest", organisation: "BMS Dept, St. Xavier's College, Mumbai", modeRaw: "Offline", timeline: "Jan", link: "https://www.instagram.com/zephyrusfest/?hl=en" },
  { name: "Decipher", organisation: "Atlas SkillTech University", modeRaw: "Offline", timeline: "Feb", link: "https://unstop.com/competitions/case-zero-decipher-2026-atlas-skilltech-university-1641791" },
  { name: "Paragana Fest", organisation: "NMIMS School of Business Management", modeRaw: "Offline", timeline: "Oct", link: "https://unstop.com/college-fests/paragana-25-school-of-business-management-nmims-mumbai-399532" },
  { name: "Umang Fest", organisation: "Narsee Monjee College, Mumbai", modeRaw: "Offline", timeline: "Sep", link: "https://www.instagram.com/nmumang" },
  { name: "Insight Fest", organisation: "Narsee Monjee College, Mumbai", modeRaw: "Offline", timeline: "Feb", link: "https://www.instagram.com/nminsight" },
  { name: "Arthashastra", organisation: "Narsee Monjee College of Commerce & Economics, Mumbai", modeRaw: "Offline", timeline: "Jan – Feb", link: "https://unstop.com/college-fests/arthashastra-25-narsee-monjee-college-of-commerce-and-economics-autonomous-307247" },
  { name: "iPreneur", organisation: "TISS, Mumbai", modeRaw: "Offline", timeline: "Jan", link: "https://unstop.com/college-fests/ipreneur26-tata-institute-of-social-sciences-tiss-mumbai-421401" },
  { name: "Manthan", organisation: "TISS, Mumbai", modeRaw: "Offline", timeline: "Jan", link: "https://unstop.com/college-fests/manthan-2026-tata-institute-of-social-sciences-tiss-mumbai-434640" },
  { name: "Arthanomics", organisation: "Jai Hind College", modeRaw: "Offline", timeline: "August", link: "https://arthanomicsjhc.com/events.php" },
  { name: "Entourage", organisation: "Jai Hind College", modeRaw: "Offline", timeline: "Jan", link: "https://unstop.com/college-fests/elysium-of-power-entourage-432585" },
  { name: "Avartan", organisation: "IIM Mumbai", modeRaw: "Offline", timeline: "Dec", link: "https://unstop.com/college-fests/avartan-2025-indian-institute-of-management-iim-mumbai-418028" },
  { name: "Finanza", organisation: "Mithibai College", modeRaw: "Offline", timeline: "Jan", link: "https://unstop.com/college-fests/finanza-mithibai-college-of-arts-chauhan-institute-of-science-amrutben-jivanlal-college-of-commerce-and-economics-mca-cisajcce-mumbai-185266" },
  { name: "Kshitij", organisation: "Mithibai College", modeRaw: "Offline", timeline: "Jan", link: "https://www.instagram.com/mithibaikshitij/?hl=en" },
  { name: "Managma", organisation: "KC College", modeRaw: "Offline", timeline: "Dec", link: "https://kccollege.edu.in/managma-6-0/" },
];

export function getSeedEvents(): CompetitionEvent[] {
  return rows.map((r, i) => ({
    id: `${r.name}-${i}`.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
    name: r.name,
    organisation: r.organisation,
    timeline: r.timeline,
    mode: (["Online", "Offline", "Offline + Online"].includes(r.modeRaw) ? r.modeRaw : "TBA") as CompetitionEvent["mode"],
    link: r.link,
    note: r.note,
  }));
}
