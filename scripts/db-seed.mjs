// Seeds the embedded dev database with the demo categories,
// companies, jobs and talent profiles.
//   node scripts/db-seed.mjs

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const CATEGORIES = [
  { name: "IT & Digital", slug: "it-digital", icon: "laptop", sortOrder: 1 },
  { name: "Handwerk & Technik", slug: "handwerk-technik", icon: "wrench", sortOrder: 2 },
  { name: "Gesundheit & Pflege", slug: "gesundheit-pflege", icon: "heart-pulse", sortOrder: 3 },
  { name: "Medien & Marketing", slug: "medien-marketing", icon: "megaphone", sortOrder: 4 },
  { name: "Gastronomie & Hotel", slug: "gastronomie-hotel", icon: "utensils", sortOrder: 5 },
  { name: "Finanzen & Controlling", slug: "finanzen-controlling", icon: "trending-up", sortOrder: 6 },
  { name: "Logistik", slug: "logistik", icon: "truck", sortOrder: 7 },
  { name: "Vertrieb", slug: "vertrieb", icon: "hand-coins", sortOrder: 8 },
  { name: "Verwaltung & Büro", slug: "verwaltung-buero", icon: "folder-kanban", sortOrder: 9 },
  { name: "Bildung & Wissenschaft", slug: "bildung-wissenschaft", icon: "graduation-cap", sortOrder: 10 },
];

const COMPANIES = {
  "TechSolutions GmbH": { slug: "techsolutions", city: "Berlin" },
  "GesundPlus Pflege": { slug: "gesundplus", city: "München" },
  "AutoMobil AG": { slug: "automobil", city: "Stuttgart" },
  MediaWerk: { slug: "mediawerk", city: "Hamburg" },
  "BauMeister GmbH": { slug: "baumeister", city: "Köln" },
  LogistikPro: { slug: "logistikpro", city: "Leipzig" },
  BankHaus: { slug: "bankhaus", city: "Frankfurt am Main" },
  HotelStern: { slug: "hotelstern", city: "München" },
  HandelGruppe: { slug: "handelgruppe", city: "Düsseldorf" },
};

const JOBS = [
  { slug: "senior-softwareentwickler-techsolutions-berlin", title: "Senior Softwareentwickler (m/w/d)", company: "TechSolutions GmbH", city: "Berlin", postalCode: "10115", type: "VOLLZEIT", remote: true, category: "IT & Digital", salaryMin: 70000, salaryMax: 90000, daysAgo: 0, skills: ["TypeScript", "React", "Node.js", "PostgreSQL"], featured: true, description: "Wir suchen eine erfahrene Softwareentwicklerin oder einen erfahrenen Softwareentwickler für unser wachsendes Produktteam in Berlin.\n\nSie entwickeln skalierbare Web-Anwendungen, gestalten die technische Architektur mit und mentoren Junior-Entwickler:innen.\n\nWir bieten flexible Arbeitszeiten, Homeoffice-Möglichkeit, Weiterbildungsbudget und ein modernes Tech-Stack." },
  { slug: "pflegefachkraft-gesundplus-muenchen", title: "Pflegefachkraft (m/w/d)", company: "GesundPlus Pflege", city: "München", postalCode: "80331", type: "TEILZEIT", remote: false, category: "Gesundheit & Pflege", salaryMin: 38000, salaryMax: 45000, daysAgo: 1, skills: ["Altenpflege", "Wundmanagement", "Demenzbetreuung"], featured: true, description: "Für unsere stationäre Pflegeeinrichtung in München suchen wir eine einfühlsame Pflegefachkraft.\n\nSie übernehmen die fachgerechte Pflege und Betreuung unserer Bewohner:innen sowie die Pflegedokumentation.\n\nWir bieten geregelte Dienstpläne, Fortbildungen und ein wertschätzendes Team." },
  { slug: "projektmanager-automobil-stuttgart", title: "Projektmanager (m/w/d)", company: "AutoMobil AG", city: "Stuttgart", postalCode: "70173", type: "VOLLZEIT", remote: false, category: "Handwerk & Technik", salaryMin: 65000, salaryMax: 80000, daysAgo: 2, skills: ["Projektmanagement", "Agiles Arbeiten", "Automotive"], featured: true, description: "Sie leiten abteilungsübergreifende Projekte im Automotive-Umfeld von der Konzeption bis zum Serienanlauf.\n\nVoraussetzung sind mehrjährige Projekterfahrung, sichere Kommunikation auf Deutsch und Englisch sowie idealerweise eine Zertifizierung (z. B. PMP, Scrum)." },
  { slug: "frontend-entwickler-mediawerk-hamburg", title: "Frontend-Entwickler React (m/w/d)", company: "MediaWerk", city: "Hamburg", postalCode: "20354", type: "VOLLZEIT", remote: true, category: "IT & Digital", salaryMin: 55000, salaryMax: 70000, daysAgo: 3, skills: ["React", "Next.js", "CSS", "Designsysteme"], description: "Du baust performante, barrierefreie Frontends für unsere Medienportale.\n\n100 % Homeoffice möglich, moderne Codebase, flache Hierarchien." },
  { slug: "elektriker-baumeister-koeln", title: "Elektroniker (m/w/d)", company: "BauMeister GmbH", city: "Köln", postalCode: "50667", type: "VOLLZEIT", remote: false, category: "Handwerk & Technik", daysAgo: 4, skills: ["Elektroinstallation", "Smart Home", "E-Check"], description: "Abgeschlossene Ausbildung als Elektroniker:in, selbstständige Arbeitsweise und Führerschein Klasse B.\n\nWir bieten übertarifliche Bezahlung, Firmenwagen und ein Familienunternehmen mit kurzen Wegen." },
  { slug: "lagerhelfer-logistikpro-leipzig", title: "Lagerhelfer (m/w/d)", company: "LogistikPro", city: "Leipzig", postalCode: "04109", type: "MINIJOB", remote: false, category: "Logistik", daysAgo: 5, skills: ["Kommissionierung", "Staplerschein von Vorteil"], description: "Flexible Minijob-Stelle im Lager Leipzig – ideal neben Studium oder anderen Verpflichtungen.\n\nKeine Erfahrung erforderlich, Einarbeitung erfolgt bei uns." },
  { slug: "marketing-manager-mediawerk-remote", title: "Marketing Manager (m/w/d)", company: "MediaWerk", city: "Hamburg", postalCode: "20354", type: "TEILZEIT", remote: true, category: "Medien & Marketing", salaryMin: 40000, salaryMax: 52000, daysAgo: 6, skills: ["SEO", "Content Marketing", "Social Media"], description: "Du verantwortest unsere Online-Marketing-Kanäle in Teilzeit (25–30 h/Woche) – komplett remote." },
  { slug: "controller-bankhaus-frankfurt", title: "Controller (m/w/d)", company: "BankHaus", city: "Frankfurt am Main", postalCode: "60311", type: "VOLLZEIT", remote: false, category: "Finanzen & Controlling", salaryMin: 60000, salaryMax: 78000, daysAgo: 7, skills: ["Controlling", "SAP", "Budgetplanung", "Excel"], description: "Sie erstellen Reports, Forecasts und unterstützen die Geschäftsführung bei strategischen Entscheidungen." },
  { slug: "koch-hotelstern-muenchen", title: "Koch / Küchenchef (m/w/d)", company: "HotelStern", city: "München", postalCode: "80331", type: "VOLLZEIT", remote: false, category: "Gastronomie & Hotel", daysAgo: 8, skills: ["Menüplanung", "HACCP", "Teamführung"], description: "Leitung unserer Küche im 4-Sterne-Hotel in München – von der Warenwirtschaft bis zur Menükreation." },
  { slug: "vertriebsmitarbeiter-handelgruppe-duesseldorf", title: "Vertriebsmitarbeiter Außendienst (m/w/d)", company: "HandelGruppe", city: "Düsseldorf", postalCode: "40213", type: "VOLLZEIT", remote: false, category: "Vertrieb", salaryMin: 45000, salaryMax: 65000, daysAgo: 14, skills: ["B2B-Vertrieb", "Kundenbetreuung", "CRM"], description: "Sie betreuen Bestandskunden und gewinnen Neukunden in der Region NRW – Firmenwagen inklusive." },
];

const TALENTS = [
  { email: "sara.m@demo.bingowork", firstName: "Sara", lastName: "Muster", name: "Sara M.", headline: "Softwareentwicklerin", city: "Berlin", remote: true, experienceYears: 6, skills: ["React", "TypeScript", "Node.js", "AWS"], certs: 3, availability: "Ab sofort", desired: ["VOLLZEIT"], pro: true },
  { email: "mehdi.k@demo.bingowork", firstName: "Mehdi", lastName: "Karimi", name: "Mehdi K.", headline: "Pflegefachkraft", city: "München", remote: false, experienceYears: 8, skills: ["Altenpflege", "Demenzbetreuung", "Wundmanagement"], certs: 4, availability: "Ab 01.03.", desired: ["VOLLZEIT"] },
  { email: "jonas.s@demo.bingowork", firstName: "Jonas", lastName: "Schmidt", name: "Jonas S.", headline: "Elektroniker", city: "Köln", remote: false, experienceYears: 4, skills: ["E-Installation", "Smart Home", "KNX"], certs: 2, availability: "Ab sofort", desired: ["VOLLZEIT"] },
  { email: "laura.b@demo.bingowork", firstName: "Laura", lastName: "Becker", name: "Laura B.", headline: "Marketing Managerin", city: "Hamburg", remote: true, experienceYears: 5, skills: ["SEO", "Content Marketing", "Social Media", "GA4"], certs: 2, availability: "Teilzeit möglich", desired: ["TEILZEIT"] },
  { email: "ali.r@demo.bingowork", firstName: "Ali", lastName: "Reza", name: "Ali R.", headline: "Fachkraft für Lagerlogistik", city: "Leipzig", remote: false, experienceYears: 3, skills: ["Kommissionierung", "Staplerschein", "Inventur"], certs: 1, availability: "Ab sofort", desired: ["MINIJOB"] },
  { email: "petra.w@demo.bingowork", firstName: "Petra", lastName: "Weber", name: "Petra W.", headline: "Controllerin", city: "Frankfurt am Main", remote: true, experienceYears: 10, skills: ["SAP", "Controlling", "Budgetplanung"], certs: 3, availability: "Ab 01.04.", desired: ["VOLLZEIT"] },
];

async function main() {
  console.log("Seeding categories…");
  for (const c of CATEGORIES) {
    await prisma.category.upsert({ where: { slug: c.slug }, update: c, create: c });
  }
  const cats = Object.fromEntries(
    (await prisma.category.findMany()).map((c) => [c.name, c.id])
  );

  console.log("Seeding companies…");
  const companyIds = {};
  for (const [name, info] of Object.entries(COMPANIES)) {
    const co = await prisma.company.upsert({
      where: { slug: info.slug },
      update: {},
      create: { name, slug: info.slug, city: info.city, verificationStatus: "VERIFIED", verifiedAt: new Date() },
    });
    companyIds[name] = co.id;
  }

  console.log("Seeding jobs…");
  for (const j of JOBS) {
    const data = {
      title: j.title,
      slug: j.slug,
      description: j.description,
      companyId: companyIds[j.company],
      categoryId: cats[j.category] ?? null,
      city: j.city,
      postalCode: j.postalCode,
      employmentType: j.type,
      remote: j.remote,
      salaryMin: j.salaryMin,
      salaryMax: j.salaryMax,
      salaryVisible: Boolean(j.salaryMin),
      skills: j.skills,
      featured: Boolean(j.featured),
      status: "PUBLISHED",
      publishedAt: new Date(Date.now() - j.daysAgo * 864e5),
    };
    await prisma.job.upsert({ where: { slug: j.slug }, update: data, create: data });
  }

  console.log("Seeding talents…");
  for (const t of TALENTS) {
    const user = await prisma.user.upsert({
      where: { email: t.email },
      update: {},
      create: {
        email: t.email,
        name: t.name,
        role: "JOB_SEEKER",
        emailVerified: new Date(),
        status: "APPROVED",
        approvedAt: new Date(),
        seekerProfile: {
          create: {
            firstName: t.firstName,
            lastName: t.lastName,
            headline: t.headline,
            city: t.city,
            remotePreferred: t.remote,
            skills: t.skills,
            desiredJobTypes: t.desired,
            visibility: "ANONYMOUS",
            experienceYears: t.experienceYears,
            about: `${t.experienceYears} Jahre Erfahrung • ${t.availability}`,
            planTier: t.pro ? "PRO" : "FREE",
          },
        },
      },
      include: { seekerProfile: true },
    });
    // keep profile fields fresh on re-seed
    const pid = user.seekerProfile.id;
    await prisma.jobSeekerProfile.update({
      where: { id: pid },
      data: {
        experienceYears: t.experienceYears,
        planTier: t.pro ? "PRO" : "FREE",
        skills: t.skills,
        headline: t.headline,
        city: t.city,
        remotePreferred: t.remote,
        desiredJobTypes: t.desired,
        about: `${t.experienceYears} Jahre Erfahrung • ${t.availability}`,
      },
    });
    const existing = await prisma.credential.count({ where: { profileId: pid } });
    for (let i = existing; i < t.certs; i++) {
      await prisma.credential.create({
        data: { profileId: pid, name: `Nachweis ${i + 1}` },
      });
    }
  }

  console.log("✓ Seed done:",
    await prisma.job.count(), "jobs,",
    await prisma.user.count(), "users,",
    await prisma.category.count(), "categories");
}

main().finally(() => prisma.$disconnect());
