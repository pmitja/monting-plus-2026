import type { Locale } from "@/i18n/routing";

/** Copy for the team page form and careers block, per locale. */
export const teamCopy = {
  sl: {
    requestTitle: "Povejte nam, kakšno ekipo potrebujete",
    requestText: "Izberite industrijo, število ljudi in trajanje projekta.",
    industry: "Industrija",
    people: "Koliko ljudi potrebujete?",
    duration: "Trajanje",
    message: "Kratek opis projekta",
    submit: "Pošlji zahtevo za ekipo",
    industries: ["Cement", "Apno", "Kemija", "Energetika", "Lesna predelava", "Drugo"],
    durations: ["1-2 meseca", "3-6 mesecev", "6-12 mesecev ali več"],
    recruitTitle: "Ste monter ali varilec za industrijske projekte?",
    recruitText:
      "Iščemo nove montažne ljudi za evropske projekte, delo na višini, jeklene konstrukcije, HVAC in shutdown okolja.",
    recruitCta: "Prijava za montažno ekipo",
  },
  de: {
    requestTitle: "Sagen Sie uns, welches Team Sie brauchen",
    requestText: "Wählen Sie Branche, Teamgröße und Projektdauer.",
    industry: "Branche",
    people: "Wie viele Personen benötigen Sie?",
    duration: "Dauer",
    message: "Kurze Projektbeschreibung",
    submit: "Teamanfrage senden",
    industries: ["Zement", "Kalk", "Chemie", "Energie", "Holzverarbeitung", "Andere"],
    durations: ["1-2 Monate", "3-6 Monate", "6-12 Monate oder mehr"],
    recruitTitle: "Sind Sie Monteur oder Schweißer für Industrieprojekte?",
    recruitText:
      "Wir suchen neue Montagekräfte für europäische Projekte, Höhenarbeit, Stahlbau, HVAC und Shutdown-Umgebungen.",
    recruitCta: "Für Montageteam bewerben",
  },
  en: {
    requestTitle: "Tell us what team you need",
    requestText: "Select your industry, required headcount and project duration.",
    industry: "Industry",
    people: "How many people do you need?",
    duration: "Duration",
    message: "Short project description",
    submit: "Send team request",
    industries: ["Cement", "Lime", "Chemical", "Energy", "Wood processing", "Other"],
    durations: ["1-2 months", "3-6 months", "6-12 months or more"],
    recruitTitle: "Are you a fitter or welder for industrial projects?",
    recruitText:
      "We are looking for new assembly people for European projects, work at height, steel structures, HVAC and shutdown environments.",
    recruitCta: "Apply for montage team",
  },
  sr: {
    requestTitle: "Recite nam kakav tim vam treba",
    requestText: "Izaberite industriju, broj ljudi i trajanje projekta.",
    industry: "Industrija",
    people: "Koliko ljudi vam treba?",
    duration: "Trajanje",
    message: "Kratak opis projekta",
    submit: "Pošalji zahtev za tim",
    industries: ["Cement", "Kreč", "Hemija", "Energetika", "Prerada drveta", "Drugo"],
    durations: ["1-2 meseca", "3-6 meseci", "6-12 meseci ili više"],
    recruitTitle: "Da li ste monter ili zavarivač za industrijske projekte?",
    recruitText:
      "Tražimo nove montažne ljude za evropske projekte, rad na visini, čelične konstrukcije, HVAC i shutdown okruženja.",
    recruitCta: "Prijava za montažni tim",
  },
  nl: {
    requestTitle: "Vertel ons welke ploeg u nodig heeft",
    requestText: "Kies sector, aantal mensen en projectduur.",
    industry: "Sector",
    people: "Hoeveel mensen heeft u nodig?",
    duration: "Duur",
    message: "Korte projectomschrijving",
    submit: "Ploegaanvraag versturen",
    industries: ["Cement", "Kalk", "Chemie", "Energie", "Houtverwerking", "Overig"],
    durations: ["1-2 maanden", "3-6 maanden", "6-12 maanden of langer"],
    recruitTitle: "Bent u monteur of lasser voor industriële projecten?",
    recruitText:
      "Wij zoeken nieuwe monteurs voor Europese projecten, werken op hoogte, staalconstructies, HVAC en stops.",
    recruitCta: "Solliciteren voor de montageploeg",
  },
} satisfies Record<Locale, { industries: string[]; durations: string[] } & Record<string, string | string[]>>;

export type TeamCopy = (typeof teamCopy)[Locale];
