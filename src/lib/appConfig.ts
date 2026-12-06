export const themes = {
  "paper-light": "Paper Light",
  "terminal-dark": "Terminal Dark",
  "tactile-pop": "Tactile Pop",
  "editorial-warm": "Editorial Warm",
  "midnight-indigo": "Midnight Indigo",
} as const;

export type Theme = keyof typeof themes;

export const APP_CONFIG = {
  APP_ID: "98",
  APP_SLUG: "quotecard",
  APP_NAME: "Book & Podcast Quote Card Studio",
  APP_SHORT_NAME: "QuoteCard",
  APP_TAGLINE: "Turn favorite book passages, podcast insights, and Kindle highlights into clean typographic share cards.",
  CATEGORY: "lifestyle",
  DEFAULT_THEME: "editorial-warm" as Theme,
};
