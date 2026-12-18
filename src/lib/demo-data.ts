// ------------------------------------------------------------------
// DEMO DATA — clearly marked placeholder records for development.
// Removed once the real database (Prisma) is wired up in later phases.
// ------------------------------------------------------------------

import {
  Laptop,
  Wrench,
  HeartPulse,
  Megaphone,
  UtensilsCrossed,
  TrendingUp,
  Truck,
  HandCoins,
  FolderKanban,
  GraduationCap,
  Car,
  Building2,
  BedDouble,
  Package,
  Landmark,
  type LucideIcon,
} from "lucide-react";

export interface DemoCategory {
  name: string;
  slug: string;
  icon: LucideIcon;
  jobCount: number;
}

export const DEMO_CATEGORIES: DemoCategory[] = [
  { name: "IT & Digital", slug: "it-digital", icon: Laptop, jobCount: 1245 },
  { name: "Handwerk & Technik", slug: "handwerk-technik", icon: Wrench, jobCount: 982 },
  { name: "Gesundheit & Pflege", slug: "gesundheit-pflege", icon: HeartPulse, jobCount: 764 },
  { name: "Medien & Marketing", slug: "medien-marketing", icon: Megaphone, jobCount: 512 },
  { name: "Gastronomie & Hotel", slug: "gastronomie-hotel", icon: UtensilsCrossed, jobCount: 438 },
  { name: "Finanzen & Controlling", slug: "finanzen-controlling", icon: TrendingUp, jobCount: 623 },
  { name: "Logistik", slug: "logistik", icon: Truck, jobCount: 391 },
  { name: "Vertrieb", slug: "vertrieb", icon: HandCoins, jobCount: 356 },
  { name: "Verwaltung & Büro", slug: "verwaltung-buero", icon: FolderKanban, jobCount: 287 },
  { name: "Bildung & Wissenschaft", slug: "bildung-wissenschaft", icon: GraduationCap, jobCount: 198 },
];

export const QUICK_FILTERS = [
  { label: "Vollzeit", value: "vollzeit" },
  { label: "Teilzeit", value: "teilzeit" },
  { label: "Homeoffice", value: "homeoffice" },
  { label: "Minijob", value: "minijob" },
] as const;

// label = text shown on the chip (as in the mockup)
// category = actual category name used for filtering
export const HERO_CHIPS: { label: string; category: string }[] = [
  { label: "IT & Software", category: "IT & Digital" },
  { label: "Technik", category: "Handwerk & Technik" },
  { label: "Gesundheit", category: "Gesundheit & Pflege" },
  { label: "Vertrieb", category: "Vertrieb" },
  { label: "Logistik", category: "Logistik" },
];

export const RADIUS_OPTIONS = [
  { label: "+ 5 km", value: "5" },
  { label: "+ 10 km", value: "10" },
  { label: "+ 25 km", value: "25" },
  { label: "+ 50 km", value: "50" },
  { label: "+ 100 km", value: "100" },
  { label: "Deutschlandweit", value: "de" },
] as const;

export const EMPLOYMENT_TYPES = ["Vollzeit", "Teilzeit", "Minijob"] as const;

export interface DemoJob {
  slug: string;
  title: string;
  company: string;
  companyIcon: LucideIcon | null;
  companyColor: string;
  companyTextClass: string;
  companyText: [string, string]; // [part1, part2] – joined wordmark
  city: string;
  postalCode: string;
  type: string;
  remote: boolean;
  category: string; // matches DemoCategory.name
  salaryMin?: number;
  salaryMax?: number;
  publishedLabel: string;
  publishedDaysAgo: number; // for demo sorting
  skills: string[];
  description: string[];
  badge?: { label: string; variant: "top" | "beliebt" | "neu" };
}

export const DEMO_JOBS: DemoJob[] = [
  {
    slug: "senior-softwareentwickler-techsolutions-berlin",
    title: "Senior Softwareentwickler (m/w/d)",
    company: "TechSolutions GmbH",
    companyIcon: null,
    companyColor: "bg-blue-600",
    companyTextClass: "text-blue-600",
    companyText: ["Tech", "Solutions"],
    city: "Berlin",
    postalCode: "10115",
    type: "Vollzeit",
    remote: true,
    category: "IT & Digital",
    salaryMin: 70000,
    salaryMax: 90000,
    publishedLabel: "Heute",
    publishedDaysAgo: 0,
    skills: ["TypeScript", "React", "Node.js", "PostgreSQL"],
    description: [
      "Wir suchen eine erfahrene Softwareentwicklerin oder einen erfahrenen Softwareentwickler für unser wachsendes Produktteam in Berlin.",
      "Sie entwickeln skalierbare Web-Anwendungen, gestalten die technische Architektur mit und mentoren Junior-Entwickler:innen.",
      "Wir bieten flexible Arbeitszeiten, Homeoffice-Möglichkeit, Weiterbildungsbudget und ein modernes Tech-Stack.",
    ],
    badge: { label: "Top Job", variant: "top" },
  },
  {
    slug: "pflegefachkraft-gesundplus-muenchen",
    title: "Pflegefachkraft (m/w/d)",
    company: "GesundPlus Pflege",
    companyIcon: HeartPulse,
    companyColor: "bg-emerald-500",
    companyTextClass: "text-emerald-600",
    companyText: ["Gesund", "Plus"],
    city: "München",
    postalCode: "80331",
    type: "Teilzeit",
    remote: false,
    category: "Gesundheit & Pflege",
    salaryMin: 38000,
    salaryMax: 45000,
    publishedLabel: "Gestern",
    publishedDaysAgo: 1,
    skills: ["Altenpflege", "Wundmanagement", "Demenzbetreuung"],
    description: [
      "Für unsere stationäre Pflegeeinrichtung in München suchen wir eine einfühlsame Pflegefachkraft.",
      "Sie übernehmen die fachgerechte Pflege und Betreuung unserer Bewohner:innen sowie die Pflegedokumentation.",
      "Wir bieten geregelte Dienstpläne, Fortbildungen und ein wertschätzendes Team.",
    ],
    badge: { label: "Beliebt", variant: "beliebt" },
  },
  {
    slug: "projektmanager-automobil-stuttgart",
    title: "Projektmanager (m/w/d)",
    company: "AutoMobil AG",
    companyIcon: Car,
    companyColor: "bg-navy",
    companyTextClass: "text-navy",
    companyText: ["Auto", "Mobil"],
    city: "Stuttgart",
    postalCode: "70173",
    type: "Vollzeit",
    remote: false,
    category: "Handwerk & Technik",
    salaryMin: 65000,
    salaryMax: 80000,
    publishedLabel: "vor 2 Tagen",
    publishedDaysAgo: 2,
    skills: ["Projektmanagement", "Agiles Arbeiten", "Automotive"],
    description: [
      "Sie leiten abteilungsübergreifende Projekte im Automotive-Umfeld von der Konzeption bis zum Serienanlauf.",
      "Voraussetzung sind mehrjährige Projekterfahrung, sichere Kommunikation auf Deutsch und Englisch sowie idealerweise eine Zertifizierung (z. B. PMP, Scrum).",
    ],
    badge: { label: "Neu", variant: "neu" },
  },
  {
    slug: "frontend-entwickler-mediawerk-hamburg",
    title: "Frontend-Entwickler React (m/w/d)",
    company: "MediaWerk",
    companyIcon: Megaphone,
    companyColor: "bg-violet-600",
    companyTextClass: "text-violet-600",
    companyText: ["Media", "Werk"],
    city: "Hamburg",
    postalCode: "20354",
    type: "Vollzeit",
    remote: true,
    category: "IT & Digital",
    salaryMin: 55000,
    salaryMax: 70000,
    publishedLabel: "vor 3 Tagen",
    publishedDaysAgo: 3,
    skills: ["React", "Next.js", "CSS", "Designsysteme"],
    description: [
      "Du baust performante, barrierefreie Frontends für unsere Medienportale.",
      "100 % Homeoffice möglich, moderne Codebase, flache Hierarchien.",
    ],
  },
  {
    slug: "elektriker-baumeister-koeln",
    title: "Elektroniker (m/w/d)",
    company: "BauMeister GmbH",
    companyIcon: Wrench,
    companyColor: "bg-amber-600",
    companyTextClass: "text-amber-700",
    companyText: ["Bau", "Meister"],
    city: "Köln",
    postalCode: "50667",
    type: "Vollzeit",
    remote: false,
    category: "Handwerk & Technik",
    publishedLabel: "vor 4 Tagen",
    publishedDaysAgo: 4,
    skills: ["Elektroinstallation", "Smart Home", "E-Check"],
    description: [
      "Abgeschlossene Ausbildung als Elektroniker:in, selbstständige Arbeitsweise und Führerschein Klasse B.",
      "Wir bieten übertarifliche Bezahlung, Firmenwagen und ein Familienunternehmen mit kurzen Wegen.",
    ],
  },
  {
    slug: "lagerhelfer-logistikpro-leipzig",
    title: "Lagerhelfer (m/w/d)",
    company: "LogistikPro",
    companyIcon: Package,
    companyColor: "bg-sky-700",
    companyTextClass: "text-sky-700",
    companyText: ["Logistik", "Pro"],
    city: "Leipzig",
    postalCode: "04109",
    type: "Minijob",
    remote: false,
    category: "Logistik",
    publishedLabel: "vor 5 Tagen",
    publishedDaysAgo: 5,
    skills: ["Kommissionierung", "Staplerschein von Vorteil"],
    description: [
      "Flexible Minijob-Stelle im Lager Leipzig – ideal neben Studium oder anderen Verpflichtungen.",
      "Keine Erfahrung erforderlich, Einarbeitung erfolgt bei uns.",
    ],
  },
  {
    slug: "marketing-manager-mediawerk-remote",
    title: "Marketing Manager (m/w/d)",
    company: "MediaWerk",
    companyIcon: Megaphone,
    companyColor: "bg-violet-600",
    companyTextClass: "text-violet-600",
    companyText: ["Media", "Werk"],
    city: "Hamburg",
    postalCode: "20354",
    type: "Teilzeit",
    remote: true,
    category: "Medien & Marketing",
    salaryMin: 40000,
    salaryMax: 52000,
    publishedLabel: "vor 6 Tagen",
    publishedDaysAgo: 6,
    skills: ["SEO", "Content Marketing", "Social Media"],
    description: [
      "Du verantwortest unsere Online-Marketing-Kanäle in Teilzeit (25–30 h/Woche) – komplett remote.",
    ],
  },
  {
    slug: "controller-bankhaus-frankfurt",
    title: "Controller (m/w/d)",
    company: "BankHaus",
    companyIcon: Landmark,
    companyColor: "bg-emerald-800",
    companyTextClass: "text-emerald-800",
    companyText: ["Bank", "Haus"],
    city: "Frankfurt am Main",
    postalCode: "60311",
    type: "Vollzeit",
    remote: false,
    category: "Finanzen & Controlling",
    salaryMin: 60000,
    salaryMax: 78000,
    publishedLabel: "vor 1 Woche",
    publishedDaysAgo: 7,
    skills: ["Controlling", "SAP", "Budgetplanung", "Excel"],
    description: [
      "Sie erstellen Reports, Forecasts und unterstützen die Geschäftsführung bei strategischen Entscheidungen.",
    ],
  },
  {
    slug: "koch-hotelstern-muenchen",
    title: "Koch / Küchenchef (m/w/d)",
    company: "HotelStern",
    companyIcon: BedDouble,
    companyColor: "bg-rose-700",
    companyTextClass: "text-rose-700",
    companyText: ["Hotel", "Stern"],
    city: "München",
    postalCode: "80331",
    type: "Vollzeit",
    remote: false,
    category: "Gastronomie & Hotel",
    publishedLabel: "vor 1 Woche",
    publishedDaysAgo: 8,
    skills: ["Menüplanung", "HACCP", "Teamführung"],
    description: [
      "Leitung unserer Küche im 4-Sterne-Hotel in München – von der Warenwirtschaft bis zur Menükreation.",
    ],
  },
  {
    slug: "vertriebsmitarbeiter-handelgruppe-duesseldorf",
    title: "Vertriebsmitarbeiter Außendienst (m/w/d)",
    company: "HandelGruppe",
    companyIcon: Building2,
    companyColor: "bg-slate-700",
    companyTextClass: "text-slate-700",
    companyText: ["Handel", "Gruppe"],
    city: "Düsseldorf",
    postalCode: "40213",
    type: "Vollzeit",
    remote: false,
    category: "Vertrieb",
    salaryMin: 45000,
    salaryMax: 65000,
    publishedLabel: "vor 2 Wochen",
    publishedDaysAgo: 14,
    skills: ["B2B-Vertrieb", "Kundenbetreuung", "CRM"],
    description: [
      "Sie betreuen Bestandskunden und gewinnen Neukunden in der Region NRW – Firmenwagen inklusive.",
    ],
  },
];

// ------------------------------------------------------------------
// Talent pool — employers find candidates (reverse marketplace).
// Demo profiles are anonymized like production: first name + initial.
// ------------------------------------------------------------------

export interface DemoTalent {
  id: string;
  initials: string;
  color: string;
  name: string; // anonymized, e.g. "Sara M."
  headline: string;
  city: string;
  remote: boolean;
  experienceYears: number;
  skills: string[];
  certificates: number;
  availability: string;
  desiredType: string;
  verified: boolean;
  pro?: boolean; // Pro plan – boosted ranking + badge
}

export const DEMO_TALENTS: DemoTalent[] = [
  {
    id: "t1",
    initials: "SM",
    color: "bg-blue-600",
    name: "Sara M.",
    headline: "Softwareentwicklerin",
    city: "Berlin",
    remote: true,
    experienceYears: 6,
    skills: ["React", "TypeScript", "Node.js", "AWS"],
    certificates: 3,
    availability: "Ab sofort",
    desiredType: "Vollzeit",
    verified: true,
  },
  {
    id: "t2",
    initials: "MK",
    color: "bg-emerald-600",
    name: "Mehdi K.",
    headline: "Pflegefachkraft",
    city: "München",
    remote: false,
    experienceYears: 8,
    skills: ["Altenpflege", "Demenzbetreuung", "Wundmanagement"],
    certificates: 4,
    availability: "Ab 01.03.",
    desiredType: "Vollzeit",
    verified: true,
  },
  {
    id: "t3",
    initials: "JS",
    color: "bg-amber-600",
    name: "Jonas S.",
    headline: "Elektroniker",
    city: "Köln",
    remote: false,
    experienceYears: 4,
    skills: ["E-Installation", "Smart Home", "KNX"],
    certificates: 2,
    availability: "Ab sofort",
    desiredType: "Vollzeit",
    verified: false,
  },
  {
    id: "t4",
    initials: "LB",
    color: "bg-violet-600",
    name: "Laura B.",
    headline: "Marketing Managerin",
    city: "Hamburg",
    remote: true,
    experienceYears: 5,
    skills: ["SEO", "Content Marketing", "Social Media", "GA4"],
    certificates: 2,
    availability: "Teilzeit möglich",
    desiredType: "Teilzeit",
    verified: true,
  },
  {
    id: "t5",
    initials: "AR",
    color: "bg-sky-700",
    name: "Ali R.",
    headline: "Fachkraft für Lagerlogistik",
    city: "Leipzig",
    remote: false,
    experienceYears: 3,
    skills: ["Kommissionierung", "Staplerschein", "Inventur"],
    certificates: 1,
    availability: "Ab sofort",
    desiredType: "Minijob",
    verified: false,
  },
  {
    id: "t6",
    initials: "PW",
    color: "bg-emerald-800",
    name: "Petra W.",
    headline: "Controllerin",
    city: "Frankfurt am Main",
    remote: true,
    experienceYears: 10,
    skills: ["SAP", "Controlling", "Budgetplanung"],
    certificates: 3,
    availability: "Ab 01.04.",
    desiredType: "Vollzeit",
    verified: true,
  },
];
