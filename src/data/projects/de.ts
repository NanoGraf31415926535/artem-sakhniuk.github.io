import type { Project } from "./types";

export const projectsDe: Project[] = [
  {
    id: "lumcroft",
    logo: "assets/logos/lumcroft.png",
    role: "Gründer und Entwickler",
    company: "Lumcroft",
    companyUrl: "https://lumcroft.pages.dev/",
    period: "2026 — heute",
    summary:
      "Meine eigene Open-Source-Leseapp. Sie läuft als Desktop-App auf macOS, Windows und Linux und auch als Web-Reader im Browser.",
    highlights: [
      "Ich bin der Gründer und Entwickler von Lumcroft. Es ist mein eigenes Projekt, und der Code ist Open Source.",
      "Die Desktop-App sieht aus wie ein Lederschreibtisch, hat zweiseitige Aufschläge und viele Schriftarten. Sie kann auch vorlesen.",
      "Sie hat ein Bücherregal für deine Bücher und einen Store mit kostenlosen und kostenpflichtigen Büchern.",
    ],
    links: [
      { label: "Quellcode", url: "https://github.com/NanoGraf31415926535/lumcroft" },
      { label: "Live-Website", url: "https://lumcroft.pages.dev/" },
    ],
    tags: ["Rust", "Tauri", "TypeScript", "Open Source", "Desktop-App", "Web-Reader"],
  },
  {
    id: "code-registry",
    logo: "assets/logos/the-code-registry.svg",
    role: "Full-Stack-Webentwickler",
    company: "The Code Registry",
    companyUrl: "https://thecoderegistry.com/",
    period: "Juni 2025 — Okt 2025",
    summary:
      "Eine KI-Plattform für Code-Analyse. Sie liest den Code eines Unternehmens und erklärt ihn Führungskräften in klarer Sprache.",
    highlights: [
      "Entwickelte und pflegte Django- und Angular-Funktionen für eine Plattform mit über 10.000 gleichzeitigen Nutzern.",
      "Führte CI/CD-Pipelines ein und reduzierte die Bereitstellungszeit um 50%.",
      "Verbesserte die Sicherheitsprotokolle und senkte die Zahl der Sicherheitslücken um 60%.",
    ],
    tags: ["Django", "Angular", "PostgreSQL", "CI/CD", "Docker"],
    ceo: { name: "Stephen Gray", role: "CEO und Mitgründer" },
  },
  {
    id: "educational-platform",
    logo: "assets/logos/ruth-miskin-training.svg",
    role: "Full-Stack-Softwareentwickler",
    company: "Ruth Miskin Training",
    companyUrl: "https://ruthmiskin.com/",
    period: "Okt 2025 — heute",
    summary:
      "Das Unternehmen hinter Read Write Inc. Phonics. Es bildet Lehrkräfte aus, damit jedes Kind lesen lernt. Ich arbeite an der Online-Plattform für Schulen und automatisiere die Office-Werkzeuge, die das Team täglich nutzt.",
    highlights: [
      "Entwickle Funktionen mit Flask und React für Lehrkräfte und Schulleitungen.",
      "Binde Drittanbieter-APIs an, damit Kurse und Bewertungsdaten an einem Ort liegen.",
      "Automatisiere Workflows in Microsoft 365, Outlook und BambooHR mit der Microsoft Graph API.",
      "Baute einen KI-Belegprüfer und KI-Datenautomatisierung für Verwaltung und Finanzen.",
      "Richtete KI-Datenspeicherung und -schutz, Cybersicherheitsmaßnahmen und Aufbewahrungsrichtlinien ein.",
      "Arbeite in Agile-Sprints mit Bildungsexperten, um Funktionen pünktlich zu liefern.",
    ],
    tags: ["Flask", "React", "PostgreSQL", "Microsoft Graph API", "BambooHR", "KI-Automatisierung", "Cybersicherheit"],
    ceo: { name: "Dame Ruth Miskin", role: "Gründerin und CEO" },
  },
  {
    id: "ai-interviewer",
    logo: "assets/logos/goethe-university.svg",
    role: "Full-Stack-Entwickler (KI-Interviewsystem)",
    company: "Goethe-Universität Frankfurt",
    companyUrl: "https://www.goethe-university-frankfurt.de/",
    period: "Juni 2024 — Juni 2025",
    summary:
      "Ein Forschungsprojekt der Universität. Ein KI-Agent führt Interviews mit Kandidaten und bewertet die Antworten sofort.",
    highlights: [
      "Leitete den Aufbau des Interviewsystems mit Python und der OpenAI-API.",
      "Entwarf die Datenbank und löste die komplexen Aufgaben der KI-Integration.",
      "Erreichte 90% Kundenzufriedenheit bei den Kandidatenbewertungen.",
    ],
    tags: ["Python", "OpenAI API", "React", "Datenbankdesign", "Team Lead"],
  },
  {
    id: "genomic-tool",
    logo: "assets/logos/genomic-tool.svg",
    role: "Python-Entwickler (Abschlussprojekt)",
    company: "Genom-Datenvisualisierungstool",
    period: "Okt 2022 — Aug 2023",
    summary:
      "Mein Abschlussprojekt. Es verwandelt große Genomdatensätze in interaktive Diagramme, die Forscher gut lesen können.",
    highlights: [
      "Schrieb den Code zur Datenverarbeitung großer Genomdateien.",
      "Baute interaktive Visualisierungen mit Python und Flask.",
      "Machte komplexe biologische Daten leicht erforschbar und vergleichbar.",
    ],
    tags: ["Python", "Flask", "Datenvisualisierung", "Bioinformatik", "Maschinelles Lernen"],
  },
];
