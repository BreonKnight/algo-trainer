// @vitest-environment jsdom
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { ThemeProvider } from "@/components/common/ThemeProvider";
import { AudioPlayer } from "@/components/features/audio/AudioPlayer";
import {
  PLAYLIST,
  PLAYLIST_COMMENTS,
  addCustomTrack,
  loadCustomTracks,
  nextSongIndex,
  parseYouTubeId,
  playerEvent,
  removeCustomTrack,
} from "@/components/features/audio/playlist";

const renderPlayer = () =>
  render(
    <ThemeProvider>
      <AudioPlayer />
    </ThemeProvider>
  );

const fromYouTube = (data: unknown) =>
  act(() => {
    window.dispatchEvent(
      new MessageEvent("message", { data: JSON.stringify(data), origin: "https://www.youtube.com" })
    );
  });

const iframe = () => screen.getByTitle("YouTube music player") as HTMLIFrameElement;

describe("playlist", () => {
  it("names every song", () => {
    for (const id of PLAYLIST) expect(PLAYLIST_COMMENTS[id]).toBeTruthy();
  });

  it("never picks the song that is already playing", () => {
    expect(nextSongIndex(3, 10, () => 0.35)).not.toBe(3);
    expect(nextSongIndex(0, 10, () => 0)).toBe(1);
    expect(nextSongIndex(9, 10, () => 0.99)).toBe(8);
  });

  it("reads when YouTube says a song ended or cannot play", () => {
    expect(playerEvent('{"event":"onStateChange","info":0}')).toBe("ended");
    expect(playerEvent('{"event":"infoDelivery","info":{"playerState":0}}')).toBe("ended");
    expect(playerEvent('{"event":"onError","info":150}')).toBe("error");
    expect(playerEvent('{"event":"infoDelivery","info":{"playerState":1}}')).toBeNull();
    expect(playerEvent("not json")).toBeNull();
    expect(playerEvent({ event: "onStateChange", info: 0 })).toBe("ended");
  });
});

describe("AudioPlayer", () => {
  beforeEach(() => {
    vi.spyOn(Math, "random").mockReturnValue(0);
  });

  afterEach(() => vi.restoreAllMocks());

  it("asks YouTube to report back once the player loads", () => {
    renderPlayer();
    const post = vi.fn();
    Object.defineProperty(iframe(), "contentWindow", { value: { postMessage: post } });
    fireEvent.load(iframe());
    const sent = post.mock.calls.map(([message]) => JSON.parse(message));
    expect(sent).toContainEqual(expect.objectContaining({ event: "listening" }));
  });

  it("plays the next song when one finishes", () => {
    renderPlayer();
    fireEvent.click(screen.getByRole("button", { name: "Play background music" }));
    const first = screen.getByTitle(PLAYLIST_COMMENTS[PLAYLIST[0]]);
    expect(first).toBeTruthy();
    fromYouTube({ event: "infoDelivery", info: { playerState: 0 } });
    expect(screen.getByTitle(PLAYLIST_COMMENTS[PLAYLIST[1]])).toBeTruthy();
    expect(iframe().src).toContain(`/embed/${PLAYLIST[1]}`);
    expect(iframe().src).toContain("autoplay=1");
    expect(screen.getByRole("button", { name: "Pause background music" })).toBeTruthy();
  });

  it("skips a song YouTube cannot play", () => {
    renderPlayer();
    fireEvent.click(screen.getByRole("button", { name: "Play background music" }));
    fromYouTube({ event: "onError", info: 150 });
    expect(iframe().src).toContain(`/embed/${PLAYLIST[1]}`);
  });

  it("stops skipping after every song in a row fails to play", () => {
    renderPlayer();
    fireEvent.click(screen.getByRole("button", { name: "Play background music" }));
    for (let i = 0; i < PLAYLIST.length + 5; i += 1) fromYouTube({ event: "onError", info: 150 });
    expect(screen.getByRole("button", { name: "Play background music" })).toBeTruthy();
    expect(screen.getByText("Music is unavailable right now.")).toBeTruthy();
  });

  it("never starts music on its own before you press play", () => {
    renderPlayer();
    fromYouTube({ event: "onError", info: 150 });
    expect(iframe().src).toContain(`/embed/${PLAYLIST[1]}`);
    expect(iframe().src).toContain("autoplay=0");
    expect(screen.getByRole("button", { name: "Play background music" })).toBeTruthy();
    fromYouTube({ event: "onStateChange", info: 0 });
    expect(iframe().src).toContain("autoplay=0");
  });

  it("stays paused after you pause, even when the song changes", () => {
    renderPlayer();
    fireEvent.click(screen.getByRole("button", { name: "Play background music" }));
    fromYouTube({ event: "onStateChange", info: 0 });
    fireEvent.click(screen.getByRole("button", { name: "Pause background music" }));
    fromYouTube({ event: "onError", info: 150 });
    expect(iframe().src).toContain("autoplay=0");
    expect(screen.getByRole("button", { name: "Play background music" })).toBeTruthy();
  });

  it("ignores messages from other sites", () => {
    renderPlayer();
    act(() => {
      window.dispatchEvent(
        new MessageEvent("message", {
          data: JSON.stringify({ event: "onStateChange", info: 0 }),
          origin: "https://example.com",
        })
      );
    });
    expect(iframe().src).toContain(`/embed/${PLAYLIST[0]}`);
  });
});

describe("your own tracks", () => {
  beforeEach(() => localStorage.clear());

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
    expect(parseYouTubeId("not a link")).toBeNull();
  });

  it("saves tracks, refuses bad links and repeats, and removes them", () => {
    expect(addCustomTrack("https://youtu.be/dQw4w9WgXcQ", "  My song ")).toEqual({
      track: { id: "dQw4w9WgXcQ", title: "My song" },
    });
    expect(loadCustomTracks()).toEqual([{ id: "dQw4w9WgXcQ", title: "My song" }]);
    expect(addCustomTrack("dQw4w9WgXcQ", "Again")).toEqual({
      error: "That track is already in the playlist.",
    });
    expect(addCustomTrack(PLAYLIST[0], "Built in")).toEqual({
      error: "That track is already in the playlist.",
    });
    expect(addCustomTrack("https://vimeo.com/1", "Nope")).toEqual({
      error: "Paste a YouTube link or video ID.",
    });
    expect(addCustomTrack("aaaaaaaaaaa", "")).toEqual({
      track: { id: "aaaaaaaaaaa", title: "Untitled track" },
    });
    removeCustomTrack("dQw4w9WgXcQ");
    expect(loadCustomTracks().map((t) => t.id)).toEqual(["aaaaaaaaaaa"]);
  });
});

describe("the playlist panel", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.spyOn(Math, "random").mockReturnValue(0);
  });

  afterEach(() => vi.restoreAllMocks());

  const openPanel = () => {
    fireEvent.click(screen.getByRole("button", { name: "Playlist" }));
    return screen.getByRole("dialog", { name: "Playlist" });
  };

  it("adds a track from a link and lists it", () => {
    renderPlayer();
    const panel = openPanel();
    fireEvent.change(within(panel).getByLabelText("YouTube link"), {
      target: { value: "https://youtu.be/dQw4w9WgXcQ" },
    });
    fireEvent.change(within(panel).getByLabelText("Name"), { target: { value: "My song" } });
    fireEvent.click(within(panel).getByRole("button", { name: "Add track" }));
    expect(within(panel).getByRole("listitem", { name: "My song" })).toBeTruthy();
    expect(loadCustomTracks()).toEqual([{ id: "dQw4w9WgXcQ", title: "My song" }]);
    expect((within(panel).getByLabelText("YouTube link") as HTMLInputElement).value).toBe("");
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

  it("plays one of your tracks now and removes another", () => {
    addCustomTrack("dQw4w9WgXcQ", "My song");
    addCustomTrack("aaaaaaaaaaa", "Other song");
    renderPlayer();
    const panel = openPanel();
    const mine = within(panel).getByRole("listitem", { name: "My song" });
    fireEvent.click(within(mine).getByRole("button", { name: "Play My song" }));
    expect(iframe().src).toContain("/embed/dQw4w9WgXcQ");
    expect(iframe().src).toContain("autoplay=1");
    const other = within(panel).getByRole("listitem", { name: "Other song" });
    fireEvent.click(within(other).getByRole("button", { name: "Remove Other song" }));
    expect(within(panel).queryByRole("listitem", { name: "Other song" })).toBeNull();
    expect(loadCustomTracks().map((t) => t.id)).toEqual(["dQw4w9WgXcQ"]);
  });

  it("keeps long names inside the panel on any screen", () => {
    addCustomTrack(
      "dQw4w9WgXcQ",
      "Three 6 Mafia | Neighborhood Hoe (Instrumental) extended version"
    );
    renderPlayer();
    const panel = openPanel();
    expect(panel.className).toContain("grid-cols-[minmax(0,1fr)]");
    expect(panel.className).toContain("w-[calc(100%-2rem)]");
    expect(panel.className).toContain("overflow-y-auto");
    const row = within(panel).getByRole("listitem", { name: /Three 6 Mafia/ });
    expect(row.className).toContain("min-w-0");
  });

  it("lists every song, marks the one playing and plays the one you pick", () => {
    renderPlayer();
    const panel = openPanel();
    const list = within(panel).getByRole("list", { name: "Songs" });
    expect(within(list).getAllByRole("listitem")).toHaveLength(PLAYLIST.length);
    const current = within(list).getByRole("listitem", { name: PLAYLIST_COMMENTS[PLAYLIST[0]] });
    expect(current.getAttribute("aria-current")).toBe("true");
    const pick = PLAYLIST_COMMENTS[PLAYLIST[5]];
    const row = within(list).getByRole("listitem", { name: pick });
    expect(within(row).queryByRole("button", { name: `Remove ${pick}` })).toBeNull();
    fireEvent.click(within(row).getByRole("button", { name: `Play ${pick}` }));
    expect(iframe().src).toContain(`/embed/${PLAYLIST[5]}`);
    expect(iframe().src).toContain("autoplay=1");
    expect(row.getAttribute("aria-current")).toBe("true");
    expect(
      screen.getByRole("button", { name: "Pause background music", hidden: true })
    ).toBeTruthy();
  });

  it("filters the songs by name", () => {
    addCustomTrack("dQw4w9WgXcQ", "My song");
    renderPlayer();
    const panel = openPanel();
    fireEvent.change(within(panel).getByLabelText("Find a song"), {
      target: { value: "madvillain" },
    });
    const names = within(within(panel).getByRole("list", { name: "Songs" }))
      .getAllByRole("listitem")
      .map((li) => li.getAttribute("aria-label"));
    expect(names.length).toBeGreaterThan(0);
    expect(names.every((n) => n?.toLowerCase().includes("madvillain"))).toBe(true);
    fireEvent.change(within(panel).getByLabelText("Find a song"), { target: { value: "zzzz" } });
    expect(within(panel).getByText("No songs match.")).toBeTruthy();
  });

  it("shuffles your tracks in with the built in ones", () => {
    addCustomTrack("dQw4w9WgXcQ", "My song");
    vi.spyOn(Math, "random").mockReturnValue(0.9999);
    renderPlayer();
    expect(iframe().src).toContain("/embed/dQw4w9WgXcQ");
  });
});
