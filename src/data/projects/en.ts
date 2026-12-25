import type { Project } from "./types";

export const projectsEn: Project[] = [
  {
    id: "lumcroft",
    logo: "assets/logos/lumcroft.png",
    role: "Creator and Maker",
    company: "Lumcroft",
    companyUrl: "https://lumcroft.pages.dev/",
    period: "2026 — Present",
    summary:
      "My own open-source reading app. It runs as a desktop app on macOS, Windows and Linux, and as a web reader in the browser.",
    highlights: [
      "I am the creator and maker of Lumcroft. It is my own project, and the code is open source.",
      "The desktop app has a leather desk look, two-page spreads and many fonts. It can read aloud.",
      "It has a shelf for your books and a store with free and paid books.",
    ],
    links: [
      { label: "Source code", url: "https://github.com/NanoGraf31415926535/pagefold" },
      { label: "Live site", url: "https://lumcroft.pages.dev/" },
    ],
    tags: ["Rust", "Tauri", "TypeScript", "Open Source", "Desktop App", "Web Reader"],
  },
  {
    id: "code-registry",
    logo: "assets/logos/the-code-registry.svg",
    role: "Full-Stack Web Developer",
    company: "The Code Registry",
    companyUrl: "https://thecoderegistry.com/",
    period: "Jun 2025 — Oct 2025",
    summary:
      "An AI code-intelligence platform. It reads a company's code and explains it in plain language to business leaders.",
    highlights: [
      "Built and maintained Django and Angular features for a platform with more than 10,000 concurrent users.",
      "Added CI/CD pipelines and cut deployment time by 50%.",
      "Hardened the security protocols and reduced vulnerabilities by 60%.",
    ],
    tags: ["Django", "Angular", "PostgreSQL", "CI/CD", "Docker"],
    ceo: { name: "Stephen Gray", role: "CEO and Co-Founder" },
  },
  {
    id: "educational-platform",
    logo: "assets/logos/ruth-miskin-training.svg",
    role: "Full-Stack Software Developer",
    company: "Ruth Miskin Training",
    companyUrl: "https://ruthmiskin.com/",
    period: "Oct 2025 — Present",
    summary:
      "The company behind Read Write Inc. phonics. It trains teachers to teach every child to read. I work on the online platform that schools use, and I automate the office tools the team uses every day.",
    highlights: [
      "Build features in Flask and React for teachers and school leaders.",
      "Connect third-party APIs so courses and assessment data live in one place.",
      "Automate Microsoft 365, Outlook and BambooHR workflows with the Microsoft Graph API.",
      "Built an AI receipt analyser and AI data automation for admin and finance work.",
      "Set up AI data storage and protection, cyber security controls and data retention policies.",
      "Work in Agile sprints with education experts to ship features on time.",
    ],
    tags: ["Flask", "React", "PostgreSQL", "Microsoft Graph API", "BambooHR", "AI Automation", "Cyber Security"],
    ceo: { name: "Dame Ruth Miskin", role: "Founder and CEO" },
  },
  {
    id: "ai-interviewer",
    logo: "assets/logos/goethe-university.svg",
    role: "Full-Stack Developer (AI Interviewer System)",
    company: "Goethe University Frankfurt",
    companyUrl: "https://www.goethe-university-frankfurt.de/",
    period: "Jun 2024 — Jun 2025",
    summary:
      "A university research project. An AI agent interviews candidates and scores the answers as they come in.",
    highlights: [
      "Led the build of the interviewer system with Python and the OpenAI API.",
      "Designed the database and solved the hard AI integration problems.",
      "Reached 90% client satisfaction across candidate assessments.",
    ],
    tags: ["Python", "OpenAI API", "React", "Database Design", "Team Lead"],
  },
  {
    id: "genomic-tool",
    logo: "assets/logos/genomic-tool.svg",
    role: "Python Developer (Capstone Project)",
    company: "Genomic Data Visualisation Tool",
    period: "Oct 2022 — Aug 2023",
    summary:
      "My capstone project. It turns large genomic data sets into interactive charts that researchers can read.",
    highlights: [
      "Wrote the data-processing code that handles large genomic files.",
      "Built interactive visualisations with Python and Flask.",
      "Made complex biological data easy to explore and compare.",
    ],
    tags: ["Python", "Flask", "Data Visualisation", "Bioinformatics", "Machine Learning"],
  },
];
