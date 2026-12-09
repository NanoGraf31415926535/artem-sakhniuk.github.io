import type { Locale } from "./index";
import { localeData } from "./index";

export interface ReposText {
  nav: string;
  title: string;
  subtitle: string;
  updated: string;
  loading: string;
  failed: string;
  all: string;
}

export const reposText: Record<Locale, ReposText> = {
  en: {
    nav: "Repos",
    title: "Recently Worked On",
    subtitle: "The public repositories I pushed to most recently. The list comes live from GitHub.",
    updated: "pushed",
    loading: "Loading the list from GitHub...",
    failed: "GitHub did not answer. Open the profile to see the repositories.",
    all: "All repositories on GitHub",
  },
  uk: {
    nav: "Репозиторії",
    title: "Нещодавно в роботі",
    subtitle: "Публічні репозиторії, куди я останнім часом робив пуші. Список надходить напряму з GitHub.",
    updated: "пуш",
    loading: "Завантажую список з GitHub...",
    failed: "GitHub не відповів. Відкрийте профіль, щоб побачити репозиторії.",
    all: "Усі репозиторії на GitHub",
  },
  de: {
    nav: "Repos",
    title: "Zuletzt bearbeitet",
    subtitle: "Meine öffentlichen Repositories mit den letzten Pushes. Die Liste kommt live von GitHub.",
    updated: "Push",
    loading: "Liste wird von GitHub geladen...",
    failed: "GitHub hat nicht geantwortet. Öffne das Profil, um die Repositories zu sehen.",
    all: "Alle Repositories auf GitHub",
  },
};

export function reposTextFor(locale: string): ReposText {
  return localeData(reposText, locale);
}
