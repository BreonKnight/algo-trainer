export const PLAYLIST = [
  "gB2qoy9FnVA", // At the Park
  "WLMsWtjo93o", // J Dilla - Two Can Win
  "luKBAq16UZE", // Madlib - Please Set Me At Ease
  "7M1UJmfQ-Kk", // Madlib - Stepping Into Tomorrow
  "mXNxbvJlSc4", // J Dilla - Mash
  "rcbd-r1xC2o", // J Dilla - Last Donut of the Night
  "aTbp_5fSWRM", // J Dilla - Workinonit
  "8OlhqJDlkN4", // J Dilla - Time: The Donut of the Heart
  "3G7GBYbxf8E", // J Dilla - Lightworks
  "Q3GajjH6Ix8", // Madvillain - Raid
  "uWHsvv0oJPM", // Mobb Deep - Give Up The Goods (Just Step) (Instrumental)
  "0gcO25U1GbE", // Madvillain - Rhinestone Cowboy
  "e8YQl9h8L0g", // Madvillain - Fancy Clown
  "uSxlZQUqVPY", // Madvillain - Strange Ways
  "dHcvGqk3Lak", // Madlib - Dillalade Ride
  "SP741TiUI84", // Madlib - Piano Garden
  "RZY9Y5iwIZ8", // Jaylib - Strapped
  "JJ1-UAtn5ho", // J Dilla - Dillatronic #4
  "rZAiviiEuPk", // Nas - Nas Is Like
  "Boa9758vADA", // J Dilla - King
  "uXiwyd4WXLs", // J Dilla - Track 05
  "yAiuBi14_5k", // J Dilla - Dillatronic 36
  "TwqvjtbDZ70", //J Dilla - Signs (Motor City 8)
  "uNenFKeaAow", // Madlib - The Payback (Gotta)
  "WuIdGt0vGnA", //Madlib - Episode XX (second beat extended)
  "1y7C8cSgLMU", // Madlib - The Comeup (Come Down)
  "UrOI3yHKIPU", // Madlib - Two Timer (The Pimp)
  "jznuomjJFyQ", // Jay Dee (aka J.Dilla) Flyyyyyyy
  "tQOjNA6zLRY", // MNDSGN - Travvlin (Feels)
  "5GhqNAy6aUc", //•ŢỤẮMÌÈ• - Ketchup
  "0q6yZeVpwD8", // SNK∆ - Tchalamatcha
  "APOAWb0mgwk", // mndsgn-bananacase
];

export const PLAYLIST_COMMENTS: Record<string, string> = {
  gB2qoy9FnVA: "At the Park",
  WLMsWtjo93o: "J Dilla - Two Can Win",
  luKBAq16UZE: "Madlib - Please Set Me At Ease",
  "7M1UJmfQ-Kk": "Madlib - Stepping Into Tomorrow",
  mXNxbvJlSc4: "J Dilla - Mash",
  "rcbd-r1xC2o": "J Dilla - Last Donut of the Night",
  aTbp_5fSWRM: "J Dilla - Workinonit",
  "8OlhqJDlkN4": "J Dilla - Time: The Donut of the Heart",
  "3G7GBYbxf8E": "J Dilla - Lightworks",
  Q3GajjH6Ix8: "Madvillain - Raid",
  uWHsvv0oJPM: "Mobb Deep - Give Up The Goods (Just Step) (Instrumental)",
  "0gcO25U1GbE": "Madvillain - Rhinestone Cowboy",
  e8YQl9h8L0g: "Madvillain - Fancy Clown",
  uSxlZQUqVPY: "Madvillain - Strange Ways",
  dHcvGqk3Lak: "Madlib - Dillalade Ride",
  SP741TiUI84: "Madlib - Piano Garden",
  RZY9Y5iwIZ8: "Jaylib - Strapped",
  "JJ1-UAtn5ho": "J Dilla - Dillatronic #4",
  rZAiviiEuPk: "Nas - Nas Is Like",
  Boa9758vADA: "J Dilla - King",
  uXiwyd4WXLs: "J Dilla - Track 05",
  yAiuBi14_5k: "J Dilla - Dillatronic 36",
  TwqvjtbDZ70: "J Dilla - Signs (Motor City 8)",
  uNenFKeaAow: "Madlib - The Payback (Gotta)",
  WuIdGt0vGnA: "Madlib - Episode XX (second beat extended)",
  "1y7C8cSgLMU": "Madlib - The Comeup (Come Down)",
  UrOI3yHKIPU: "Madlib - Two Timer (The Pimp)",
  jznuomjJFyQ: "Jay Dee (aka J.Dilla) Flyyyyyyy",
  tQOjNA6zLRY: "MNDSGN - Travvlin (Feels)",
  "5GhqNAy6aUc": "•ŢỤẮMÌÈ• - Ketchup",
  "0q6yZeVpwD8": "SNK∆ - Tchalamatcha",
  APOAWb0mgwk: "mndsgn-bananacase",
};

export const YOUTUBE_ORIGIN = "https://www.youtube.com";

export function nextSongIndex(current: number, length: number, random: () => number = Math.random) {
  if (length < 2) return 0;
  const pick = Math.floor(random() * (length - 1));
  return pick >= current ? pick + 1 : pick;
}

export function playerEvent(data: unknown): "ended" | "error" | null {
  let message: unknown = data;
  if (typeof data === "string") {
    try {
      message = JSON.parse(data);
    } catch {
      return null;
    }
  }
  if (!message || typeof message !== "object") return null;
  const { event, info } = message as { event?: string; info?: unknown };
  if (event === "onError") return "error";
  if (event === "onStateChange" && info === 0) return "ended";
  if (event === "infoDelivery" && (info as { playerState?: number } | null)?.playerState === 0) {
    return "ended";
  }
  return null;
}

export interface Track {
  id: string;
  title: string;
}

export const BUILT_IN_TRACKS: Track[] = PLAYLIST.map((id) => ({
  id,
  title: PLAYLIST_COMMENTS[id] ?? "Unknown Song",
}));

const TRACKS_KEY = "music.tracks";
const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = ["youtube.com", "www.youtube.com", "m.youtube.com", "music.youtube.com"];

export function parseYouTubeId(input: string): string | null {
  const text = input.trim();
  if (VIDEO_ID.test(text)) return text;
  let url: URL;
  try {
    url = new URL(text);
  } catch {
    return null;
  }
  let id: string | null = null;
  if (url.hostname === "youtu.be") id = url.pathname.slice(1).split("/")[0];
  else if (YOUTUBE_HOSTS.includes(url.hostname)) {
    const [, kind, value] = url.pathname.split("/");
    id =
      kind === "watch"
        ? url.searchParams.get("v")
        : ["embed", "shorts", "live"].includes(kind)
          ? value
          : null;
  }
  return id && VIDEO_ID.test(id) ? id : null;
}

export function loadCustomTracks(): Track[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(TRACKS_KEY) ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter(
          (t): t is Track =>
            typeof t?.id === "string" && VIDEO_ID.test(t.id) && typeof t.title === "string"
        )
      : [];
  } catch {
    return [];
  }
}

const saveCustomTracks = (tracks: Track[]) =>
  localStorage.setItem(TRACKS_KEY, JSON.stringify(tracks));

export function addCustomTrack(link: string, title: string): { track: Track } | { error: string } {
  const id = parseYouTubeId(link);
  if (!id) return { error: "Paste a YouTube link or video ID." };
  const custom = loadCustomTracks();
  if (PLAYLIST.includes(id) || custom.some((t) => t.id === id)) {
    return { error: "That track is already in the playlist." };
  }
  const track = { id, title: title.trim() || "Untitled track" };
  saveCustomTracks([...custom, track]);
  return { track };
}

export function removeCustomTrack(id: string) {
  saveCustomTracks(loadCustomTracks().filter((t) => t.id !== id));
}
