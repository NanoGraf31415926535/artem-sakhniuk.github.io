import type { Skill } from "./types";

export const skillsUk: Skill[] = [
  {
    id: "core-languages",
    icon: "lucide:terminal",
    title: "Основні мови програмування",
    description: "Python (90%), JavaScript/ES6+ (88%), Rust (85%), C/C++ (85%), C# (82%), Java (80%), PHP (75%)",
    percentage: 88,
    details:
      "Артем володіє широким спектром мов програмування. Python — його найсильніша мова, яку він використовує для бекенд-розробки, аналізу даних та інтеграції ШІ. Він також має високий рівень навичок у JavaScript та TypeScript для full-stack розробки, а також додатковий досвід роботи з C, C++, C#, Java та PHP. Він також створює десктопні та веб-застосунки на Rust, зокрема власну читалку Lumcroft.",
  },
  {
    id: "rust",
    icon: "lucide:boxes",
    title: "Rust і бібліотеки",
    description: "Tauri, serde, tokio, reqwest, sqlx, clap, wasm-bindgen, Cargo",
    percentage: 85,
    details:
      "Артем використовує Rust для десктопного та веб-читача Lumcroft. Застосунок побудований на Tauri і Cargo, з serde для даних, tokio та reqwest для асинхронної роботи й HTTP, sqlx для Postgres, clap для командного рядка та wasm-bindgen для збірки WebAssembly.",
  },
  {
    id: "frontend",
    icon: "lucide:palette",
    title: "Фронтенд розробка",
    description: "React, Vue.js, Next.js, Angular, HTML5, CSS3, Tailwind CSS, Modern JavaScript",
    percentage: 88,
    details:
      "Артем має значний досвід у фронтенд-розробці з React, Vue.js та Next.js для створення динамічних інтерфейсів користувача. Він вміє створювати адаптивні, доступні дизайни, використовуючи сучасний CSS, включаючи Tailwind CSS та Flexbox. Його фронтенд-робота охоплює освітні платформи, веб-додатки та клієнтські сайти.",
  },
  {
    id: "backend",
    icon: "lucide:server",
    title: "Бекенд розробка",
    description: "Node.js, Django, Flask, FastAPI, Laravel, розробка REST API",
    percentage: 85,
    details:
      "Артем створює надійні бекенд-системи, використовуючи Django, Flask, Node.js та Laravel. Він має досвід проєктування та реалізації RESTful API, інтеграції сторонніх сервісів та оптимізації продуктивності сервера. Його бекенд-робота підтримує додатки, що обслуговують тисячі користувачів.",
  },
  {
    id: "database",
    icon: "lucide:database",
    title: "Бази даних та управління даними",
    description: "PostgreSQL, SQL, NoSQL, Redis, SQLAlchemy ORM, проєктування БД, аналіз даних",
    percentage: 85,
    details:
      "Артем проєктує та керує реляційними й NoSQL базами даних, використовуючи PostgreSQL, SQL, Redis та документні сховища. Він використовує SQLAlchemy для ORM-доступу до даних та має досвід оптимізації запитів до бази даних для підвищення продуктивності додатків до 40%.",
  },
  {
    id: "data-science",
    icon: "lucide:dna",
    title: "Data Science та біоінформатика",
    description: "NumPy, Pandas, Matplotlib, аналіз геномних даних, машинне навчання",
    percentage: 85,
    details:
      "Маючи досвід у біоінформатиці, Артем використовує NumPy, Pandas та Matplotlib для аналізу та візуалізації даних. Він застосовував алгоритми машинного навчання для підвищення точності прогнозування генетичних маркерів на 25% у дослідницьких застосунках.",
  },
  {
    id: "ai",
    icon: "lucide:brain",
    title: "Інтеграція ШІ",
    description: "OpenAI API, LLM, AI для трейдингу, AI-аналіз чеків, AI-автоматизація даних",
    percentage: 78,
    details:
      "Артем має практичний досвід інтеграції можливостей ШІ у веб-додатки. Він керував розробкою системи інтерв'юера на основі ChatGPT в Університеті Гете та створював функції персоналізації на основі ШІ з використанням алгоритмів машинного навчання. Також він навчає AI-моделі для трейдингу, створив AI-аналізатор чеків і автоматизує роботу з даними за допомогою ШІ в Ruth Miskin Training.",
  },
  {
    id: "tools",
    icon: "lucide:wrench",
    title: "Інструменти розробки",
    description: "Git, GitHub, Docker, CI/CD, Microsoft Azure, Microsoft 365, Outlook, Microsoft Office, автоматизації Graph API, автоматизації BambooHR, тестування, Agile",
    percentage: 90,
    details:
      "Артем використовує Git та GitHub для контролю версій, Docker для контейнеризації та впроваджує CI/CD конвеєри для автоматизованого розгортання. У Ruth Miskin Training він працює з Microsoft Azure, Microsoft 365, Outlook та Microsoft Office, а також створює автоматизації через Microsoft Graph API та BambooHR. Він дотримується методологій Agile та тестує з Pytest і Unittest.",
  },
  {
    id: "security",
    icon: "lucide:shield",
    title: "Безпека та захист даних",
    description: "Кібербезпека, політики зберігання даних, зберігання та захист даних ШІ",
    percentage: 80,
    details:
      "У Ruth Miskin Training Артем працює над кібербезпекою та пише політики зберігання даних. Він також налаштовує безпечне зберігання та захист даних, з якими працюють AI-інструменти.",
  },
  {
    id: "management",
    icon: "lucide:briefcase",
    title: "Управління проєктами",
    description: "Лідерство в команді, Agile методології, технічне планування, міжфункціональна співпраця",
    percentage: 85,
    details:
      "Артем керував командами розробників та наставляв молодших розробників. Він має досвід в управлінні проєктами за методологією Scrum/Agile, міжфункціональній співпраці та технічному плануванні. Він навчав молодших розробників та наставляв стажерів у найкращих практиках full-stack розробки.",
  },
];
