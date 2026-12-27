// @vitest-environment jsdom
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { AudioPlayer } from "@/components/features/audio/AudioPlayer";
import {
  addCustomTrack,
  loadCustomTracks,
  nextSongIndex,
  parseYouTubeId,
  playerEvent,
  removeCustomTrack,
} from "@/components/features/audio/playlist";

const A = { id: "aaaaaaaaaaa", title: "First song" };
const B = { id: "bbbbbbbbbbb", title: "Second song" };
const C = { id: "ccccccccccc", title: "Third song" };

const renderPlayer = () =>
  render(
    <ThemeProvider>
      <AudioPlayer />
    </ThemeProvider>
  );

const fromYouTube = (data: unknown, origin = "https://www.youtube.com") =>
  act(() => {
    window.dispatchEvent(new MessageEvent("message", { data: JSON.stringify(data), origin }));
  });

const video = () => screen.queryByTitle("YouTube music player") as HTMLIFrameElement | null;
const card = () => screen.queryByRole("region", { name: "Now playing" });
const press = (name: string) =>
  fireEvent.click(screen.getAllByRole("button", { name, hidden: true })[0]);
const ended = () => fromYouTube({ event: "infoDelivery", info: { playerState: 0 } });

const seed = (...tracks: { id: string; title: string }[]) =>
  tracks.forEach((t) => addCustomTrack(t.id, t.title));

describe("playlist helpers", () => {
  beforeEach(() => localStorage.clear());

  it("never picks the song that is already playing", () => {
    expect(nextSongIndex(3, 10, () => 0.35)).not.toBe(3);
    expect(nextSongIndex(0, 10, () => 0)).toBe(1);
    expect(nextSongIndex(9, 10, () => 0.99)).toBe(8);
    expect(nextSongIndex(0, 1)).toBe(0);
  });

  it("reads when YouTube says a song ended or cannot play", () => {
    expect(playerEvent('{"event":"onStateChange","info":0}')).toBe("ended");
    expect(playerEvent('{"event":"infoDelivery","info":{"playerState":0}}')).toBe("ended");
    expect(playerEvent('{"event":"onError","info":150}')).toBe("error");
    expect(playerEvent('{"event":"infoDelivery","info":{"playerState":1}}')).toBeNull();
    expect(playerEvent("not json")).toBeNull();
  });

  it("reads the video ID from any kind of YouTube link", () => {
    for (const link of [
      "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      "https://youtube.com/watch?list=x&v=dQw4w9WgXcQ&t=10",
      "https://youtu.be/dQw4w9WgXcQ?si=abc",
      "https://www.youtube.com/embed/dQw4w9WgXcQ",
      "https://www.youtube.com/shorts/dQw4w9WgXcQ",
      "https://music.youtube.com/watch?v=dQw4w9WgXcQ",
      "  dQw4w9WgXcQ  ",
    ]) {
      expect(parseYouTubeId(link)).toBe("dQw4w9WgXcQ");
    }
    expect(parseYouTubeId("https://vimeo.com/123")).toBeNull();
    expect(parseYouTubeId("https://www.youtube.com/watch?v=short")).toBeNull();
  });

  it("saves songs, refuses bad links and repeats, and removes them", () => {
    expect(addCustomTrack("https://youtu.be/dQw4w9WgXcQ", "  My song ")).toEqual({
      track: { id: "dQw4w9WgXcQ", title: "My song" },
    });
    expect(addCustomTrack("dQw4w9WgXcQ", "Again")).toEqual({
      error: "That track is already in the playlist.",
    });
    expect(addCustomTrack("https://vimeo.com/1", "Nope")).toEqual({
      error: "Paste a YouTube link or video ID.",
    });
    expect(addCustomTrack(A.id, "")).toEqual({ track: { id: A.id, title: "Untitled track" } });
    removeCustomTrack("dQw4w9WgXcQ");
    expect(loadCustomTracks().map((t) => t.id)).toEqual([A.id]);
  });
});

describe("AudioPlayer", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Math, "random").mockReturnValue(0);
  });

  afterEach(() => vi.restoreAllMocks());

  it("ships no songs and asks you to add one", () => {
    renderPlayer();
    expect(screen.getByRole("button", { name: "Play background music" })).toHaveProperty(
      "disabled",
      true
    );
    expect(screen.getByText("Add a song to play music")).toBeTruthy();
    expect(video()).toBeNull();
  });

  it("loads no player until you press play", () => {
    seed(A, B);
    renderPlayer();
    expect(screen.getByText(A.title)).toBeTruthy();
    expect(video()).toBeNull();
    expect(card()).toBeNull();
  });

  it("plays in a card that shows the video on screen", () => {
    seed(A, B);
    renderPlayer();
    press("Play background music");
    const region = card();
    expect(region).toBeTruthy();
    const frame = within(region as HTMLElement).getByTitle("YouTube music player");
    expect(frame.getAttribute("src")).toContain(`/embed/${A.id}`);
    expect(frame.getAttribute("src")).toContain("autoplay=1");
    expect(frame.getAttribute("style") ?? "").not.toMatch(/-9999|opacity: 0/);
    expect(frame.className).toContain("h-[200px]");
    expect(frame.className).toContain("w-[200px]");
    expect((region as HTMLElement).className).toContain("right-4");
  });

  it("switches between the smallest allowed video and a wide one, and remembers it", () => {
    seed(A);
    const { unmount } = renderPlayer();
    press("Play background music");
    press("Make the video bigger");
    expect(video()?.className).toContain("w-[356px]");
    expect(video()?.className).toContain("h-[200px]");
    expect(JSON.parse(localStorage.getItem("music.player") ?? "{}")).toMatchObject({
      size: "large",
    });
    press("Make the video smaller");
    expect(video()?.className).toContain("w-[200px]");
    press("Make the video bigger");
    unmount();
    renderPlayer();
    press("Play background music");
    expect(video()?.className).toContain("w-[356px]");
  });

  it("moves to the other side of the screen and remembers it", () => {
    seed(A);
    const { unmount } = renderPlayer();
    press("Play background music");
    press("Move the player to the left");
    expect(card()?.className).toMatch(/\bleft-4\b/);
    expect(card()?.className).not.toMatch(/\bright-4\b/);
    expect(JSON.parse(localStorage.getItem("music.player") ?? "{}")).toMatchObject({
      side: "left",
    });
    unmount();
    renderPlayer();
    press("Play background music");
    expect(card()?.className).toMatch(/\bleft-4\b/);
    press("Move the player to the right");
    expect(card()?.className).toMatch(/\bright-4\b/);
  });

  it("keeps the video at least 200 by 200 at either size", () => {
    seed(A);
    renderPlayer();
    press("Play background music");
    for (const label of ["Make the video bigger", "Make the video smaller"]) {
      const cls = video()?.className ?? "";
      const w = Number(cls.match(/\bw-\[(\d+)px\]/)?.[1]);
      const h = Number(cls.match(/\bh-\[(\d+)px\]/)?.[1]);
      expect(w).toBeGreaterThanOrEqual(200);
      expect(h).toBeGreaterThanOrEqual(200);
      expect(cls).not.toMatch(/max-w-/);
      press(label);
    }
  });

  it("asks YouTube to report back once the video loads", () => {
    seed(A);
    renderPlayer();
    press("Play background music");
    const post = vi.fn();
    Object.defineProperty(video(), "contentWindow", { value: { postMessage: post } });
    fireEvent.load(video() as HTMLIFrameElement);
    const sent = post.mock.calls.map(([message]) => JSON.parse(message));
    expect(sent).toContainEqual(expect.objectContaining({ event: "listening" }));
  });

  it("plays the next song when one finishes", () => {
    seed(A, B);
    renderPlayer();
    press("Play background music");
    ended();
    expect(video()?.getAttribute("src")).toContain(`/embed/${B.id}`);
    expect(video()?.getAttribute("src")).toContain("autoplay=1");
  });

  it("starts a lone song again when it finishes", () => {
    seed(A);
    renderPlayer();
    press("Play background music");
    const first = video();
    ended();
    expect(video()).not.toBe(first);
    expect(video()?.getAttribute("src")).toContain(`/embed/${A.id}`);
  });

  it("skips a song YouTube cannot play, and stops after a full round of failures", () => {
    seed(A, B, C);
    renderPlayer();
    press("Play background music");
    fromYouTube({ event: "onError", info: 150 });
    expect(video()?.getAttribute("src")).toContain(`/embed/${B.id}`);
    fromYouTube({ event: "onError", info: 150 });
    fromYouTube({ event: "onError", info: 150 });
    expect(card()).toBeNull();
    expect(screen.getByText("Music is unavailable right now.")).toBeTruthy();
  });

  it("keeps the card while paused and ignores song endings until you play again", () => {
    seed(A, B);
    renderPlayer();
    press("Play background music");
    press("Pause background music");
    expect(card()).toBeTruthy();
    ended();
    expect(video()?.getAttribute("src")).toContain(`/embed/${A.id}`);
  });

  it("stops the music when you close the card", () => {
    seed(A);
    renderPlayer();
    press("Play background music");
    press("Close player");
    expect(card()).toBeNull();
    expect(video()).toBeNull();
    expect(screen.getByRole("button", { name: "Play background music" })).toBeTruthy();
  });

  it("ignores messages from other sites", () => {
    seed(A, B);
    renderPlayer();
    press("Play background music");
    fromYouTube({ event: "onStateChange", info: 0 }, "https://example.com");
    expect(video()?.getAttribute("src")).toContain(`/embed/${A.id}`);
  });
});

describe("the playlist panel", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Math, "random").mockReturnValue(0);
  });

  afterEach(() => vi.restoreAllMocks());

  const openPanel = () => {
    press("Playlist");
    return screen.getByRole("dialog", { name: "Playlist" });
  };

  it("starts empty and adds a song from a link", () => {
    renderPlayer();
    const panel = openPanel();
    expect(
      within(panel).getByText("Your playlist is empty. Add a YouTube link below.")
    ).toBeTruthy();
    fireEvent.change(within(panel).getByLabelText("YouTube link"), {
      target: { value: "https://youtu.be/dQw4w9WgXcQ" },
    });
    fireEvent.change(within(panel).getByLabelText("Name"), { target: { value: "My song" } });
    fireEvent.click(within(panel).getByRole("button", { name: "Add track" }));
    expect(within(panel).getByRole("listitem", { name: "My song" })).toBeTruthy();
    expect(loadCustomTracks()).toEqual([{ id: "dQw4w9WgXcQ", title: "My song" }]);
    expect(
      screen.getByRole("button", { name: "Play background music", hidden: true })
    ).toHaveProperty("disabled", false);
  });

  it("explains a link it cannot use", () => {
    renderPlayer();
    const panel = openPanel();
    fireEvent.change(within(panel).getByLabelText("YouTube link"), {
      target: { value: "https://vimeo.com/1" },
    });
    fireEvent.click(within(panel).getByRole("button", { name: "Add track" }));
    expect(within(panel).getByRole("alert").textContent).toBe("Paste a YouTube link or video ID.");
  });

  it("lists your songs, marks the current one and plays the one you pick", () => {
    seed(A, B, C);
    renderPlayer();
    const panel = openPanel();
    const list = within(panel).getByRole("list", { name: "Songs" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(3);
    expect(within(list).getByRole("listitem", { name: A.title }).getAttribute("aria-current")).toBe(
      "true"
    );
    const row = within(list).getByRole("listitem", { name: C.title });
    fireEvent.click(within(row).getByRole("button", { name: `Play ${C.title}` }));
    expect(row.getAttribute("aria-current")).toBe("true");
    expect(video()?.getAttribute("src")).toContain(`/embed/${C.id}`);
    expect(card()).toBeTruthy();
  });

  it("filters songs by name", () => {
    seed(A, B);
    renderPlayer();
    const panel = openPanel();
    fireEvent.change(within(panel).getByLabelText("Find a song"), { target: { value: "second" } });
    const names = within(within(panel).getByRole("list", { name: "Songs" }))
      .getAllByRole("listitem")
      .map((li) => li.getAttribute("aria-label"));
    expect(names).toEqual([B.title]);
    fireEvent.change(within(panel).getByLabelText("Find a song"), { target: { value: "zzzz" } });
    expect(within(panel).getByText("No songs match.")).toBeTruthy();
  });

  it("removes songs, moving on when the playing one goes and closing when none are left", () => {
    seed(A, B);
    renderPlayer();
    press("Play background music");
    const panel = openPanel();
    fireEvent.click(within(panel).getByRole("button", { name: `Remove ${A.title}` }));
    expect(video()?.getAttribute("src")).toContain(`/embed/${B.id}`);
    fireEvent.click(within(panel).getByRole("button", { name: `Remove ${B.title}` }));
    expect(card()).toBeNull();
    expect(loadCustomTracks()).toEqual([]);
  });

  it("keeps long names inside the panel on any screen", () => {
    seed({ id: A.id, title: "Three 6 Mafia | Neighborhood Hoe (Instrumental) extended version" });
    renderPlayer();
    const panel = openPanel();
    expect(panel.className).toContain("grid-cols-[minmax(0,1fr)]");
    expect(panel.className).toContain("w-[calc(100%-2rem)]");
    expect(within(panel).getByRole("listitem", { name: /Three 6 Mafia/ }).className).toContain(
      "min-w-0"
    );
  });
});
