import type { Project } from "./types";

export const projectsUk: Project[] = [
  {
    id: "code-registry",
    logo: "assets/logos/the-code-registry.svg",
    role: "Full-Stack веб-розробник",
    company: "The Code Registry",
    companyUrl: "https://thecoderegistry.com/",
    period: "Червень 2025 — Жовтень 2026",
    summary:
      "Платформа аналізу коду зі штучним інтелектом. Вона читає код компанії та пояснює його бізнес-керівникам простою мовою.",
    highlights: [
      "Розробляв і підтримував функції на Django та Angular для платформи з понад 10 000 одночасних користувачів.",
      "Впровадив CI/CD конвеєри та скоротив час розгортання на 50%.",
      "Посилив протоколи безпеки та зменшив кількість вразливостей на 60%.",
    ],
    tags: ["Django", "Angular", "PostgreSQL", "CI/CD", "Docker"],
    ceo: { name: "Стівен Грей", role: "CEO і співзасновник" },
  },
  {
    id: "educational-platform",
    logo: "assets/logos/ruth-miskin-training.svg",
    role: "Full-Stack розробник",
    company: "Ruth Miskin Training",
    companyUrl: "https://ruthmiskin.com/",
    period: "Жовтень 2025 — досі",
    summary:
      "Компанія, що створила програму Read Write Inc. Вона навчає вчителів учити дітей читати. Я працюю над онлайн-платформою для шкіл.",
    highlights: [
      "Розробляю функції на Flask та React для вчителів і керівників шкіл.",
      "Інтегрую сторонні API, щоб курси й дані оцінювання були в одному місці.",
      "Працюю в Agile-спринтах з освітніми експертами, щоб вчасно випускати функції.",
    ],
    tags: ["Flask", "React", "PostgreSQL", "REST API", "Agile"],
    ceo: { name: "Дейм Рут Міскін", role: "засновниця і CEO" },
  },
  {
    id: "ai-interviewer",
    logo: "assets/logos/goethe-university.svg",
    role: "Full-Stack розробник (система AI-співбесід)",
    company: "Франкфуртський університет Гете",
    companyUrl: "https://www.goethe-university-frankfurt.de/",
    period: "Червень 2024 — Червень 2025",
    summary:
      "Університетський дослідницький проєкт. AI-агент проводить співбесіду з кандидатом і оцінює відповіді одразу.",
    highlights: [
      "Очолив розробку системи співбесід на Python та OpenAI API.",
      "Спроєктував базу даних і розв'язав складні задачі інтеграції ШІ.",
      "Досяг 90% задоволеності клієнтів під час оцінювання кандидатів.",
    ],
    tags: ["Python", "OpenAI API", "React", "Проєктування БД", "Team Lead"],
  },
  {
    id: "genomic-tool",
    logo: "assets/logos/genomic-tool.svg",
    role: "Python-розробник (дипломний проєкт)",
    company: "Інструмент візуалізації геномних даних",
    period: "Жовтень 2022 — Серпень 2023",
    summary:
      "Мій дипломний проєкт. Він перетворює великі набори геномних даних на інтерактивні графіки, зрозумілі дослідникам.",
    highlights: [
      "Написав код обробки даних для великих геномних файлів.",
      "Створив інтерактивні візуалізації на Python та Flask.",
      "Зробив складні біологічні дані простими для дослідження й порівняння.",
    ],
    tags: ["Python", "Flask", "Візуалізація даних", "Біоінформатика", "Машинне навчання"],
  },
];
