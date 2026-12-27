import * as Slider from "@radix-ui/react-slider";
import {
  ArrowLeftRight,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  SkipForward,
  Volume2,
  X,
} from "lucide-react";
import { memo, useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import {
  type PlayerLayout,
  type Track,
  YOUTUBE_ORIGIN,
  addCustomTrack,
  loadCustomTracks,
  loadPlayerLayout,
  nextSongIndex,
  playerEvent,
  removeCustomTrack,
  savePlayerLayout,
} from "@/components/features/audio/playlist";
import { PlaylistDialog } from "@/components/features/audio/PlaylistDialog";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const embedUrl = (id: string) =>
  `https://www.youtube.com/embed/${id}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&origin=${encodeURIComponent(
    window.location.origin
  )}`;

const controlClass =
  "h-8 w-8 min-w-[32px] p-0 rounded-md flex-shrink-0 border border-border disabled:opacity-40";

interface AudioPlayerProps {
  onPlayStateChange?: (isPlaying: boolean) => void;
}

export const AudioPlayer = memo(function AudioPlayer({ onPlayStateChange }: AudioPlayerProps) {
  const [tracks, setTracks] = useState<Track[]>(loadCustomTracks);
  const [currentId, setCurrentId] = useState<string | null>(() =>
    tracks.length ? tracks[Math.floor(Math.random() * tracks.length)].id : null
  );
  const [open, setOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [loads, setLoads] = useState(0);
  const [volume, setVolume] = useState(50);
  const [unavailable, setUnavailable] = useState(false);
  const [layout, setLayout] = useState<PlayerLayout>(loadPlayerLayout);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const failures = useRef(0);
  const live = useRef({ tracks, currentId, open, isPlaying });
  live.current = { tracks, currentId, open, isPlaying };

  const current = tracks.find((t) => t.id === currentId) ?? null;

  const sendCommand = useCallback((func: string, value?: number) => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args: value === undefined ? [] : [value] }),
      "*"
    );
  }, []);

  const load = useCallback((id: string) => {
    setUnavailable(false);
    setCurrentId(id);
    setLoads((n) => n + 1);
    setOpen(true);
    setIsPlaying(true);
  }, []);

  const nextId = useCallback((fromId: string | null) => {
    const list = live.current.tracks;
    if (!list.length) return null;
    const index = Math.max(
      list.findIndex((t) => t.id === fromId),
      0
    );
    return list[nextSongIndex(index, list.length)].id;
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    setIsPlaying(false);
  }, []);

  useEffect(() => {
    onPlayStateChange?.(isPlaying);
  }, [isPlaying, onPlayStateChange]);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== YOUTUBE_ORIGIN) return;
      const kind = playerEvent(event.data);
      const { open, isPlaying, tracks, currentId } = live.current;
      if (!kind || !open || !isPlaying) return;
      failures.current = kind === "error" ? failures.current + 1 : 0;
      if (failures.current >= tracks.length) {
        failures.current = 0;
        close();
        setUnavailable(true);
        return;
      }
      const id = nextId(currentId);
      if (id) load(id);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [close, load, nextId]);

  const togglePlay = () => {
    if (!current) return;
    if (!open) {
      failures.current = 0;
      load(current.id);
    } else if (isPlaying) {
      sendCommand("pauseVideo");
      setIsPlaying(false);
    } else {
      sendCommand("playVideo");
      setIsPlaying(true);
    }
  };

  const skip = () => {
    const id = nextId(currentId);
    if (!id) return;
    failures.current = 0;
    if (open) load(id);
    else setCurrentId(id);
  };

  const playTrack = (id: string) => {
    failures.current = 0;
    load(id);
  };

  const addTrack = (link: string, name: string) => {
    const result = addCustomTrack(link, name);
    if ("error" in result) return result.error;
    setTracks(loadCustomTracks());
    setUnavailable(false);
    if (!currentId) setCurrentId(result.track.id);
    return undefined;
  };

  const removeTrack = (id: string) => {
    const index = tracks.findIndex((t) => t.id === id);
    removeCustomTrack(id);
    const list = loadCustomTracks();
    setTracks(list);
    live.current.tracks = list;
    if (id !== currentId) return;
    if (!list.length) {
      setCurrentId(null);
      close();
      return;
    }
    const next = list[Math.min(Math.max(index, 0), list.length - 1)].id;
    if (open) load(next);
    else setCurrentId(next);
  };

  const changeLayout = (change: Partial<PlayerLayout>) => {
    const next = { ...layout, ...change };
    setLayout(next);
    savePlayerLayout(next);
  };

  const onVideoLoad = () => {
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "listening", id: "algo-trainer-music", channel: "widget" }),
      "*"
    );
    sendCommand("setVolume", volume);
  };

  const changeVolume = (value: number[]) => {
    setVolume(value[0]);
    sendCommand("setVolume", value[0]);
  };

  const large = layout.size === "large";
  const playLabel = isPlaying ? "Pause background music" : "Play background music";
  const PlayIcon = isPlaying ? Pause : Play;

  return (
    <div className="flex flex-row items-center gap-3">
      <div className="flex flex-row gap-2">
        <Button
          onClick={togglePlay}
          disabled={!current}
          variant="ghost"
          size="sm"
          className={controlClass}
          title={isPlaying ? "Pause" : "Play"}
          aria-label={playLabel}
        >
          <PlayIcon size={16} />
        </Button>
        <Button
          onClick={skip}
          disabled={tracks.length < 2}
          variant="ghost"
          size="sm"
          className={controlClass}
          title="Skip to next song"
          aria-label="Skip to next song"
        >
          <SkipForward size={16} />
        </Button>
        <PlaylistDialog
          tracks={tracks}
          currentId={currentId}
          onAdd={addTrack}
          onPlay={playTrack}
          onRemove={removeTrack}
        />
      </div>
      <div className="flex items-center gap-1">
        <Volume2 size={12} className="text-accent flex-shrink-0" />
        <Slider.Root
          className="relative flex items-center select-none touch-none w-[80px] h-4 flex-shrink-0"
          value={[volume]}
          onValueChange={changeVolume}
          max={100}
          step={1}
          aria-label="Volume"
        >
          <Slider.Track className="bg-secondary/70 relative grow rounded-full h-[3px]">
            <Slider.Range className="absolute bg-accent rounded-full h-full" />
          </Slider.Track>
          <Slider.Thumb className="block w-3 h-3 bg-accent rounded-full focus:outline-none shadow-md ring-2 ring-accent/50" />
        </Slider.Root>
      </div>
      <p className="w-40 truncate text-left text-xs text-muted-foreground" title={current?.title}>
        {unavailable
          ? "Music is unavailable right now."
          : (current?.title ?? "Add a song to play music")}
      </p>
      {open &&
        current &&
        createPortal(
          <section
            aria-label="Now playing"
            className={cn(
              "fixed z-[10000] flex overflow-hidden rounded-lg border border-border bg-card text-foreground shadow-xl",
              layout.side === "left" ? "left-4 bottom-20" : "right-4 bottom-4",
              large ? "flex-col" : "flex-row"
            )}
          >
            <iframe
              key={`${current.id}-${loads}`}
              ref={iframeRef}
              src={embedUrl(current.id)}
              onLoad={onVideoLoad}
              title="YouTube music player"
              className={cn("block h-[200px] w-[200px] shrink-0", large && "sm:w-[356px]")}
              allow="autoplay; encrypted-media; picture-in-picture"
            />
            <div
              className={cn(
                "flex items-center gap-1 p-1",
                large ? "flex-row pl-3" : "flex-col justify-center"
              )}
            >
              {large && (
                <p className="min-w-0 flex-1 truncate text-sm" title={current.title}>
                  {current.title}
                </p>
              )}
              <Button
                onClick={togglePlay}
                variant="ghost"
                size="sm"
                className={cn(controlClass, "border-none")}
                aria-label={playLabel}
                title={current.title}
              >
                <PlayIcon size={16} />
              </Button>
              <Button
                onClick={skip}
                disabled={tracks.length < 2}
                variant="ghost"
                size="sm"
                className={cn(controlClass, "border-none")}
                aria-label="Skip to next song"
              >
                <SkipForward size={16} />
              </Button>
              <Button
                onClick={() => changeLayout({ size: large ? "small" : "large" })}
                variant="ghost"
                size="sm"
                className={cn(controlClass, "border-none hidden sm:inline-flex")}
                aria-label={large ? "Make the video smaller" : "Make the video bigger"}
                title={large ? "Smaller" : "Bigger"}
              >
                {large ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
              </Button>
              <Button
                onClick={() => changeLayout({ side: layout.side === "left" ? "right" : "left" })}
                variant="ghost"
                size="sm"
                className={cn(controlClass, "border-none")}
                aria-label={
                  layout.side === "left"
                    ? "Move the player to the right"
                    : "Move the player to the left"
                }
                title="Move to the other side"
              >
                <ArrowLeftRight size={16} />
              </Button>
              <Button
                onClick={close}
                variant="ghost"
                size="sm"
                className={cn(controlClass, "border-none")}
                aria-label="Close player"
                title="Close player (stops the music)"
              >
                <X size={16} />
              </Button>
            </div>
          </section>,
          document.body
        )}
    </div>
  );
});
