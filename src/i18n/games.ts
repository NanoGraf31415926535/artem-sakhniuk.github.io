import type { Locale } from "./index";
import { localeData } from "./index";

export interface GamesText {
  nav: string;
  title: string;
  subtitle: string;
  era: string;
  snake: string;
  snakeHint: string;
  tetris: string;
  tetrisHint: string;
  pairs: string;
  pairsHint: string;
  start: string;
  restart: string;
  score: string;
  best: string;
  moves: string;
  gameOver: string;
  youWin: string;
  keys: string;
}

export const gamesText: Record<Locale, GamesText> = {
  en: {
    nav: "Games",
    title: "Time Wasters",
    subtitle:
      "Small phone games from 2004 to 2007. Three of the ones everybody had on their phone back then: Snake, Tetris and Pairs. No install and no account. Use the arrow keys or the buttons under each screen.",
    era: "2004 — 2007",
    snake: "Snake",
    snakeHint: "Eat the dots. Do not hit the wall or your own tail.",
    tetris: "Tetris",
    tetrisHint: "Fill a full row to clear it. Do not reach the top.",
    pairs: "Pairs",
    pairsHint: "Turn two cards and find the same sign.",
    start: "Start",
    restart: "Play again",
    score: "Score",
    best: "Best",
    moves: "Moves",
    gameOver: "Game over",
    youWin: "You found every pair.",
    keys: "Arrow keys work too.",
  },
  uk: {
    nav: "Ігри",
    title: "Марна трата часу",
    subtitle:
      "Маленькі ігри з телефонів 2004–2007 років. Три з тих, що були майже в кожного: Змійка, Тетріс і Пари. Без встановлення й акаунта. Керуйте стрілками або кнопками під екраном.",
    era: "2004 — 2007",
    snake: "Змійка",
    snakeHint: "З'їдайте точки. Не врізайтесь у стіну чи власний хвіст.",
    tetris: "Тетріс",
    tetrisHint: "Заповніть рядок, щоб його прибрати. Не дійдіть до верху.",
    pairs: "Пари",
    pairsHint: "Відкрийте дві картки й знайдіть однаковий знак.",
    start: "Почати",
    restart: "Грати знову",
    score: "Очки",
    best: "Рекорд",
    moves: "Ходи",
    gameOver: "Гра закінчена",
    youWin: "Ви знайшли всі пари.",
    keys: "Стрілки теж працюють.",
  },
  de: {
    nav: "Spiele",
    title: "Zeitvertreib",
    subtitle:
      "Kleine Handyspiele von 2004 bis 2007. Drei, die damals fast jeder auf dem Handy hatte: Snake, Tetris und Pairs. Ohne Installation und Konto. Mit Pfeiltasten oder den Tasten unter dem Bildschirm.",
    era: "2004 — 2007",
    snake: "Snake",
    snakeHint: "Iss die Punkte. Triff nicht die Wand oder deinen Schwanz.",
    tetris: "Tetris",
    tetrisHint: "Fülle eine volle Reihe. Erreiche nicht die Decke.",
    pairs: "Pairs",
    pairsHint: "Dreh zwei Karten um und finde das gleiche Zeichen.",
    start: "Start",
    restart: "Nochmal",
    score: "Punkte",
    best: "Rekord",
    moves: "Züge",
    gameOver: "Spiel vorbei",
    youWin: "Du hast alle Paare gefunden.",
    keys: "Pfeiltasten gehen auch.",
  },
};

export function gamesTextFor(locale: string): GamesText {
  return localeData(gamesText, locale);
}
