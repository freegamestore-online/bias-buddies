/** The real artists behind the mystery chats. Nothing here is shown before the player has guessed or given up. */
export type Scene = "kpop" | "world";

export interface Photo {
  /** File name on Wikimedia Commons. */
  file: string;
  author: string;
  license: string;
  /** Where the faces are, so crops keep them. */
  focus?: string;
}

export interface Star {
  id: string;
  name: string;
  scene: Scene;
  /** Wikipedia article the facts were checked against. */
  wiki: string;
  photo?: Photo;
}

const K = "K-POPIT 케이팝잇";

export const STARS: Star[] = [
  { id: "blackpink", name: "BLACKPINK", scene: "kpop", wiki: "Blackpink", photo: { file: "20240809 Blackpink Pink Carpet 09.png", author: K, license: "CC BY 3.0", focus: "72% 10%" } },
  { id: "jisoo", name: "Jisoo", scene: "kpop", wiki: "Jisoo" },
  { id: "rose", name: "Rosé", scene: "kpop", wiki: "Rosé_(singer)" },
  { id: "twice", name: "TWICE", scene: "kpop", wiki: "Twice", photo: { file: "Twice 260618.jpg", author: K, license: "CC BY 4.0" } },
  { id: "aespa", name: "aespa", scene: "kpop", wiki: "Aespa", photo: { file: "Aespa Love Your W 2025 1.jpg", author: "티비텐 TV10", license: "CC BY 3.0", focus: "70% 10%" } },
  { id: "ive", name: "IVE", scene: "kpop", wiki: "Ive_(group)", photo: { file: "Ive at the 40th Golden Disc Awards, January 10, 2026 (2).png", author: K, license: "CC BY 4.0" } },
  { id: "lesserafim", name: "LE SSERAFIM", scene: "kpop", wiki: "Le_Sserafim", photo: { file: "Le Sserafim at 2026 Golden Disc awards.png", author: "TV10", license: "CC BY 4.0" } },
  { id: "iu", name: "IU", scene: "kpop", wiki: "IU_(entertainer)", photo: { file: "IU at the Estée Lauder launch event, 26 February 2026 (10).png", author: "티비텐", license: "CC BY 4.0", focus: "50% 15%" } },
  { id: "gg", name: "Girls' Generation", scene: "kpop", wiki: "Girls'_Generation", photo: { file: "220728 GG poleposition 266 (53595169645).jpg", author: "Spes Sublimitas", license: "CC BY-SA 2.0" } },

  { id: "bts", name: "BTS", scene: "kpop", wiki: "BTS", photo: { file: "BTS during a White House press conference May 31, 2022 (cropped).jpg", author: "The White House", license: "Public domain" } },
  { id: "seventeen", name: "SEVENTEEN", scene: "kpop", wiki: "Seventeen_(South_Korean_band)", photo: { file: "Seventeen Carat Land 24.jpg", author: "Seventeen", license: "CC BY 3.0" } },
  { id: "straykids", name: "Stray Kids", scene: "kpop", wiki: "Stray_Kids", photo: { file: "Stray Kids at the 40th Golden Disc Awards, January 10, 2026 (1).png", author: K, license: "CC BY 4.0" } },
  { id: "exo", name: "EXO", scene: "kpop", wiki: "Exo", photo: { file: "Exo monster 160618 suwon.png", author: "mang2goon", license: "CC BY 3.0" } },
  { id: "shinee", name: "SHINee", scene: "kpop", wiki: "Shinee", photo: { file: "Shinee for Marie Claire Magazine August Issue 2021 07.jpg", author: "Marie Claire Korea", license: "CC BY 3.0" } },
  { id: "txt", name: "TOMORROW X TOGETHER", scene: "kpop", wiki: "Tomorrow_X_Together", photo: { file: "Tomorrow X Together at a Dior event, April 18, 2025.png", author: K, license: "CC BY 3.0", focus: "50% 8%" } },
  { id: "ateez", name: "ATEEZ", scene: "kpop", wiki: "Ateez", photo: { file: "ATEEZ in August 2024 (cropped).jpg", author: "pinkllamanade", license: "CC BY-SA 2.0" } },
  { id: "enhypen", name: "ENHYPEN", scene: "kpop", wiki: "Enhypen", photo: { file: "Enhypen, June 2026.jpg", author: K, license: "CC BY 4.0" } },

  { id: "taylor", name: "Taylor Swift", scene: "world", wiki: "Taylor_Swift", photo: { file: "Taylor Swift Eras Tour - Arlington TX 20230331 - Karma (cropped).jpg", author: "Ronald Woan", license: "CC BY-SA 2.0", focus: "50% 18%" } },
  { id: "billie", name: "Billie Eilish", scene: "world", wiki: "Billie_Eilish", photo: { file: "Billie Eilish at Pukkelpop Festival - 18 AUGUST 2019 (01) (cropped).jpg", author: "crommelincklars", license: "CC BY 2.0", focus: "48% 12%" } },
  { id: "ariana", name: "Ariana Grande", scene: "world", wiki: "Ariana_Grande" },
  { id: "gaga", name: "Lady Gaga", scene: "world", wiki: "Lady_Gaga" },
  { id: "olivia", name: "Olivia Rodrigo", scene: "world", wiki: "Olivia_Rodrigo" },
  { id: "dua", name: "Dua Lipa", scene: "world", wiki: "Dua_Lipa" },
  { id: "sabrina", name: "Sabrina Carpenter", scene: "world", wiki: "Sabrina_Carpenter", photo: { file: "Sabrina Carpenter - O2 Arena 2025 - 086 (cropped).jpg", author: "Raph_PH", license: "CC BY 2.0", focus: "46% 30%" } },
  { id: "beyonce", name: "Beyoncé", scene: "world", wiki: "Beyoncé", photo: { file: "Beyoncé - Tottenham Hotspur Stadium - 1st June 2023 (47 of 118) (52946286530) (cropped).jpg", author: "Raph_PH", license: "CC BY 2.0", focus: "46% 32%" } },

  { id: "psy", name: "PSY", scene: "kpop", wiki: "Psy", photo: { file: "PSY EMTV logo 27 (8198008711).jpg", author: "Korea.net (Jeon Han)", license: "CC BY-SA 2.0", focus: "50% 0%" } },
  { id: "boa", name: "BoA", scene: "kpop", wiki: "BoA", photo: { file: "180417 보아 03 (cropped) 02.png", author: "dispatchsns", license: "CC BY 3.0", focus: "50% 15%" } },
  { id: "coldplay", name: "Coldplay", scene: "world", wiki: "Coldplay", photo: { file: "ColdplayWembley120925 (cropped).jpg", author: "Raph_PH", license: "CC BY 4.0" } },
  { id: "bruno", name: "Bruno Mars", scene: "world", wiki: "Bruno_Mars", photo: { file: "BrunoMars24KMagicWorldTourLive (cropped).jpg", author: "slgckgc", license: "CC BY 4.0", focus: "50% 22%" } },
  { id: "ed", name: "Ed Sheeran", scene: "world", wiki: "Ed_Sheeran", photo: { file: "Ed Sheeran-6886.jpg", author: "Harald Krichel", license: "CC BY-SA 3.0", focus: "47% 30%" } },
  { id: "harry", name: "Harry Styles", scene: "world", wiki: "Harry_Styles" },
  { id: "adele", name: "Adele", scene: "world", wiki: "Adele", photo: { file: "Adele 2016.jpg", author: "marcen27 (Marc E.)", license: "CC BY 2.0", focus: "55% 28%" } },
];

export const starById = new Map(STARS.map((s) => [s.id, s]));
export const starsOf = (scene: Scene) => STARS.filter((s) => s.scene === scene);
export const wikiUrl = (title: string) => `https://en.wikipedia.org/wiki/${encodeURI(title)}`;

/** Commons file name → the file's own page, for the credits. */
export const commonsPage = (file: string) =>
  `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`;
/** Commons' address for the photo at a small size. The build copies it from there. */
export const commonsImage = (file: string) =>
  `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=500`;

const LICENSES: Record<string, string> = {
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
};
export const licenseUrl = (license: string) => LICENSES[license];
