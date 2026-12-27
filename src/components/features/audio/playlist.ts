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
  if (custom.some((t) => t.id === id)) {
    return { error: "That track is already in the playlist." };
  }
  const track = { id, title: title.trim() || "Untitled track" };
  saveCustomTracks([...custom, track]);
  return { track };
}

export function removeCustomTrack(id: string) {
  saveCustomTracks(loadCustomTracks().filter((t) => t.id !== id));
}

export interface PlayerLayout {
  size: "small" | "large";
  side: "left" | "right";
}

const LAYOUT_KEY = "music.player";

export function loadPlayerLayout(): PlayerLayout {
  try {
    const saved = JSON.parse(localStorage.getItem(LAYOUT_KEY) ?? "{}");
    return {
      size: saved?.size === "large" ? "large" : "small",
      side: saved?.side === "left" ? "left" : "right",
    };
  } catch {
    return { size: "small", side: "right" };
  }
}

export const savePlayerLayout = (layout: PlayerLayout) =>
  localStorage.setItem(LAYOUT_KEY, JSON.stringify(layout));
