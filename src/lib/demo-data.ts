// ------------------------------------------------------------------
// DEMO DATA — clearly marked placeholder records for development.
// Remove once the real database (Prisma) is wired up in later phases.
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

export const HERO_CHIPS = [
  "IT & Software",
  "Technik",
  "Gesundheit",
  "Vertrieb",
  "Logistik",
] as const;

export const RADIUS_OPTIONS = [
  { label: "+ 5 km", value: "5" },
  { label: "+ 10 km", value: "10" },
  { label: "+ 25 km", value: "25" },
  { label: "+ 50 km", value: "50" },
  { label: "+ 100 km", value: "100" },
  { label: "Deutschlandweit", value: "de" },
] as const;

export interface DemoJob {
  id: string;
  title: string;
  company: string;
  companyIcon: LucideIcon | null;
  companyColor: string;
  companyTextClass: string;
  companyText: [string, string]; // [part1, part2] – part2 rendered orange
  city: string;
  type: string;
  publishedAt: string;
  badge?: { label: string; variant: "top" | "beliebt" | "neu" };
}

export const DEMO_JOBS: DemoJob[] = [
  {
    id: "demo-1",
    title: "Senior Softwareentwickler (m/w/d)",
    company: "TechSolutions",
    companyIcon: null,
    companyColor: "bg-blue-600",
    companyTextClass: "text-blue-600",
    companyText: ["Tech", "Solutions"],
    city: "Berlin",
    type: "Vollzeit",
    publishedAt: "Heute",
    badge: { label: "Top Job", variant: "top" },
  },
  {
    id: "demo-2",
    title: "Pflegefachkraft (m/w/d)",
    company: "GesundPlus",
    companyIcon: HeartPulse,
    companyColor: "bg-emerald-500",
    companyTextClass: "text-emerald-600",
    companyText: ["Gesund", "Plus"],
    city: "München",
    type: "Teilzeit",
    publishedAt: "Gestern",
    badge: { label: "Beliebt", variant: "beliebt" },
  },
  {
    id: "demo-3",
    title: "Projektmanager (m/w/d)",
    company: "AutoMobil",
    companyIcon: Car,
    companyColor: "bg-navy",
    companyTextClass: "text-navy",
    companyText: ["Auto", "Mobil"],
    city: "Stuttgart",
    type: "Vollzeit",
    publishedAt: "vor 2 Tagen",
    badge: { label: "Neu", variant: "neu" },
  },
];
