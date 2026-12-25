import type { Skill } from "./types";

export const skillsEn: Skill[] = [
  {
    id: "core-languages",
    icon: "lucide:terminal",
    title: "Core Languages",
    description: "Python (90%), JavaScript/ES6+ (88%), Rust (85%), C/C++ (85%), C# (82%), Java (80%), PHP (75%)",
    percentage: 88,
    details:
      "Artem is proficient in a wide range of programming languages. Python is his strongest language, which he uses for backend development, data analysis, and AI integration. He is also highly skilled in JavaScript and TypeScript for full-stack development, with additional experience in C, C++, C#, Java, and PHP. He also builds desktop and web apps in Rust, including his own Lumcroft reader.",
  },
  {
    id: "rust",
    icon: "lucide:boxes",
    title: "Rust Libraries & Tools",
    description: "Tauri, serde, tokio, reqwest, sqlx, clap, wasm-bindgen, Cargo",
    percentage: 85,
    details:
      "Artem uses Rust for the Lumcroft desktop and web reader. The app is built with Tauri and Cargo, with serde for data, tokio and reqwest for async work and HTTP, sqlx for Postgres, clap for the command line, and wasm-bindgen for the WebAssembly build.",
  },
  {
    id: "frontend",
    icon: "lucide:palette",
    title: "Frontend Development",
    description: "React, Vue.js, Next.js, Angular, HTML5, CSS3, Tailwind CSS, Modern JavaScript",
    percentage: 88,
    details:
      "Artem has extensive frontend experience with React, Vue.js, and Next.js for building dynamic user interfaces. He is skilled in creating responsive, accessible designs using modern CSS including Tailwind CSS and Flexbox. His frontend work spans educational platforms, web applications, and client-facing websites.",
  },
  {
    id: "backend",
    icon: "lucide:server",
    title: "Backend Development",
    description: "Node.js, Django, Flask, FastAPI, Laravel, REST API Development",
    percentage: 85,
    details:
      "Artem builds robust backend systems using Django, Flask, Node.js, and Laravel. He has experience designing and implementing RESTful APIs, integrating third-party services, and optimizing server performance. His backend work supports applications serving thousands of users.",
  },
  {
    id: "database",
    icon: "lucide:database",
    title: "Database & Data Management",
    description: "PostgreSQL, SQL, NoSQL, Redis, SQLAlchemy ORM, Database Design, Data Analysis",
    percentage: 85,
    details:
      "Artem designs and manages relational and NoSQL databases using PostgreSQL, SQL, Redis and document stores. He uses SQLAlchemy for ORM-based data access and has experience optimizing database queries to improve application performance by up to 40%.",
  },
  {
    id: "data-science",
    icon: "lucide:dna",
    title: "Data Science & Bioinformatics",
    description: "NumPy, Pandas, Matplotlib, Genomics Data Analysis, Machine Learning",
    percentage: 85,
    details:
      "With a background in Bioinformatics, Artem leverages NumPy, Pandas, and Matplotlib for data analysis and visualization. He has applied machine learning algorithms to improve prediction accuracy of genetic markers by 25% in research applications.",
  },
  {
    id: "ai",
    icon: "lucide:brain",
    title: "AI Integration",
    description: "OpenAI APIs, LLMs, AI training for trading, AI receipt analyser, AI data automation",
    percentage: 78,
    details:
      "Artem has hands-on experience integrating AI capabilities into web applications. He led development of a ChatGPT-based interviewer system at Goethe University and has built AI-driven personalization features using machine learning algorithms. He also trains AI models for trading, built an AI receipt analyser and automates data work with AI at Ruth Miskin Training.",
  },
  {
    id: "tools",
    icon: "lucide:wrench",
    title: "Development Tools",
    description: "Git, GitHub, Docker, CI/CD, Microsoft Azure, Microsoft 365, Outlook, Microsoft Office, Graph API automations, BambooHR automations, Unit Testing, Agile",
    percentage: 90,
    details:
      "Artem uses Git and GitHub for version control, Docker for containerization, and implements CI/CD pipelines for automated deployment. At Ruth Miskin Training he works with Microsoft Azure, Microsoft 365, Outlook and Microsoft Office, and he builds automation with the Microsoft Graph API and BambooHR. He follows Agile methodologies and tests with Pytest and Unittest.",
  },
  {
    id: "security",
    icon: "lucide:shield",
    title: "Security & Data Protection",
    description: "Cyber security, Data Retention Policies, AI Data Storage and Protection",
    percentage: 80,
    details:
      "At Ruth Miskin Training Artem works on cyber security and writes data retention policies. He also sets up safe storage and protection for the data that AI tools read and write.",
  },
  {
    id: "management",
    icon: "lucide:briefcase",
    title: "Project Management",
    description: "Team Leadership, Agile Methodologies, Technical Planning, Cross-functional Collaboration",
    percentage: 85,
    details:
      "Artem has led development teams and mentored junior developers. He has experience in Scrum/Agile project management, cross-functional collaboration, and technical planning. He trained junior developers and mentored interns in full-stack development best practices.",
  },
];
