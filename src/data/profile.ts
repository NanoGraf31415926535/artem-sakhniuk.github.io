import type { Locale } from "@/i18n";
import { experienceLabel } from "@/data/experience";

export const profile = {
  name: "Artem Sakhniuk",
  nameUk: "Артем Сахнюк",
  title: {
    en: "Full-Stack Web Developer",
    uk: "Full-Stack веб-розробник",
    de: "Full-Stack Webentwickler",
  } as Record<Locale, string>,
  location: {
    en: "London, UK",
    uk: "Лондон, Велика Британія",
    de: "London, Großbritannien",
  } as Record<Locale, string>,
  email: "artemsakhnyuk33@gmail.com",
  phone: "+447846481665",
  linkedin: "https://www.linkedin.com/in/artem-sakhniuk-0851b4231/",
  github: "https://github.com/NanoGraf31415926535",
  repo: "https://github.com/NanoGraf31415926535/artem-sakhniuk.github.io",
  base: "/artem-sakhniuk.github.io",
  cvPath: "assets/Artem_Sakhniuk_CV.pdf",
  headshotPath: "assets/headshot-2026.webp",
  summary: {
    en: `Detail-oriented Python Developer with ${experienceLabel("en")} of experience in full-stack development and bioinformatics applications. Proficient in leveraging frameworks like Django and Flask to create scalable web applications, while driving digital transformation initiatives. Adept at collaborating with cross-functional teams to deliver innovative software solutions that enhance operational efficiency and user experience.`,
    uk: `Уважний до деталей Python-розробник: маю ${experienceLabel("uk")} досвіду у full-stack розробці та біоінформатичних застосунках. Досвідчений у використанні фреймворків Django та Flask для створення масштабованих веб-додатків, одночасно впроваджуючи ініціативи цифрової трансформації. Вмію ефективно співпрацювати з міжфункціональними командами для створення інноваційних програмних рішень, що підвищують операційну ефективність та покращують досвід користувачів.`,
    de: `Detailorientierter Python-Entwickler: ${experienceLabel("de")} Erfahrung in der Full-Stack-Entwicklung und in Bioinformatik-Anwendungen. Erfahren im Einsatz von Frameworks wie Django und Flask zur Erstellung skalierbarer Webanwendungen bei gleichzeitiger Förderung digitaler Transformationsinitiativen. Geschickt in der Zusammenarbeit mit funktionsübergreifenden Teams, um innovative Softwarelösungen zu liefern, die die Betriebseffizienz und das Benutzererlebnis verbessern.`,
  } as Record<Locale, string>,
  about: {
    en: [
      "I'm Artem Sakhniuk, a passionate and detail-oriented Full-Stack Web Developer based in the UK. I hold a Bachelor's degree in Biology with a specialization in Bioinformatics from Taras Shevchenko National University in Kyiv, which provided me with a robust foundation in analytical thinking and complex data analysis.",
      "My journey into web development began with a natural curiosity to apply my problem-solving skills to build practical and innovative solutions. I now work as a Full-Stack Software Developer at Ruth Miskin Training. Before that, I was a Full-Stack Web Developer at The Code Registry until October 2025. I am a UK resident with full rights to work here.",
      "Beyond coding, I enjoy hiking, sketching in my notebook, and playing D&D. These hobbies reinforce my creative approach to challenges and my appreciation for collaborative environments, qualities I bring to every development project.",
    ],
    uk: [
      "Я Артем Сахнюк, захоплений та уважний до деталей Full-Stack веб-розробник із Великої Британії. Я маю ступінь бакалавра біології зі спеціалізацією в біоінформатиці в Київському національному університеті імені Тараса Шевченка, що забезпечило мені міцну основу в аналітичному мисленні та складному аналізі даних.",
      "Мій шлях у веб-розробці почався з природної цікавості застосовувати свої навички вирішення проблем для створення практичних та інноваційних рішень. Зараз я працюю Full-Stack розробником у Ruth Miskin Training. До того я був Full-Stack веб-розробником у The Code Registry до жовтня 2025 року. Я резидент Великої Британії з повними правами на роботу тут.",
      "Окрім програмування, я люблю піші прогулянки, малювання в блокноті та гру в D&D. Ці хобі підсилюють мій творчий підхід до вирішення завдань і цінування колаборативного середовища — якості, які я привношу в кожен проєкт розробки.",
    ],
    de: [
      "Ich bin Artem Sakhniuk, ein leidenschaftlicher und detailorientierter Full-Stack-Webentwickler mit Sitz in Großbritannien. Ich habe einen Bachelor-Abschluss in Biologie mit Spezialisierung auf Bioinformatik an der Taras-Schewtschenko-Nationaluniversität in Kiew erworben, der mir eine solide Grundlage in analytischem Denken und komplexer Datenanalyse gegeben hat.",
      "Meine Reise in die Webentwicklung begann aus natürlicher Neugier, meine Problemlösungsfähigkeiten einzusetzen, um praktische und innovative Lösungen zu entwickeln. Ich arbeite jetzt als Full-Stack-Softwareentwickler bei Ruth Miskin Training. Davor war ich bis Oktober 2025 als Full-Stack-Webentwickler bei The Code Registry tätig. Ich bin in Großbritannien ansässig und habe das uneingeschränkte Recht, hier zu arbeiten.",
      "Neben dem Programmieren genieße ich Wandern, Skizzieren in meinem Notizbuch und D&D-Spielen. Diese Hobbys verstärken meinen kreativen Ansatz bei Herausforderungen und meine Wertschätzung für kollaborative Umgebungen – Eigenschaften, die ich in jedes Entwicklungsprojekt einbringe.",
    ],
  } as Record<Locale, string[]>,
};
