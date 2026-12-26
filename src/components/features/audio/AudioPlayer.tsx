import * as Slider from "@radix-ui/react-slider";
import { Play, Pause, Volume2, SkipForward } from "lucide-react";
import { useState, useRef, useEffect, useCallback, memo } from "react";
import React from "react";

import {
  BUILT_IN_TRACKS,
  type Track,
  YOUTUBE_ORIGIN,
  addCustomTrack,
  loadCustomTracks,
  nextSongIndex,
  playerEvent,
  removeCustomTrack,
} from "@/components/features/audio/playlist";
import { PlaylistDialog } from "@/components/features/audio/PlaylistDialog";
import { useTheme } from "@/components/theme/use-theme";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface YouTubePlayer {
  playVideo: () => void;
  pauseVideo: () => void;
  setVolume: (volume: number) => void;
  loadVideoById: (videoId: string) => void;
  unMute: () => void;
  destroy: () => void;
}

interface YouTubeEvent {
  target: YouTubePlayer;
  data: number;
}

declare global {
  interface Window {
    YT: {
      Player: new (
        elementId: string,
        config: {
          height: string | number;
          width: string | number;
          videoId: string;
          playerVars: {
            autoplay: number;
            controls: number;
            modestbranding: number;
            rel: number;
            showinfo: number;
            enablejsapi?: number;
            origin?: string;
            playsinline?: number;
            fs?: number;
            iv_load_policy?: number;
          };
          events: {
            onReady: (event: YouTubeEvent) => void;
            onStateChange: (event: YouTubeEvent) => void;
            onError: (event: YouTubeEvent) => void;
          };
        }
      ) => YouTubePlayer;
      PlayerState: {
        ENDED: number;
      };
      ready: (callback: () => void) => void;
    };
    onYouTubeIframeAPIReady: () => void;
  }
}

// Error boundary component for the AudioPlayer
class AudioPlayerErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; error: Error | null }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("AudioPlayer error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center gap-1 w-full max-w-[300px] md:max-w-full">
          <div className="text-xs text-secondary font-medium mb-1">Background Music</div>
          <div className="flex flex-col items-center justify-center gap-2 p-4 bg-secondary/20 rounded-lg border border-secondary/40">
            <p className="text-sm text-error">Audio player encountered an error</p>
            <Button
              onClick={() => this.setState({ hasError: false, error: null })}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              Try Again
            </Button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Function to create YouTube embed URL
const createYouTubeEmbedURL = (videoId: string, shouldAutoplay: boolean = false) => {
  return `https://www.youtube.com/embed/${videoId}?enablejsapi=1&autoplay=${
    shouldAutoplay ? 1 : 0
  }&controls=0&modestbranding=1&rel=0&showinfo=0&origin=${window.location.origin}`;
};

// Add prop type for onPlayStateChange
interface AudioPlayerProps {
  onPlayStateChange?: (isPlaying: boolean) => void;
  compact?: boolean;
}

const getThemeGradient = (theme: string) => {
  switch (theme) {
    case "snes":
      return "linear-gradient(45deg, #ff0000 0%, #ffa500 25%, #ffff00 50%, #00ff00 75%, #008000 100%)";
    case "ps2":
      return "linear-gradient(45deg, #000000 0%, #1a1a1a 25%, #333333 50%, #4d4d4d 75%, #666666 100%)";
    case "re2":
      return "linear-gradient(45deg, #8b0000 0%, #a52a2a 25%, #b22222 50%, #dc143c 75%, #ff0000 100%)";
    case "mh":
      return "linear-gradient(45deg, #2c3e50 0%, #34495e 25%, #3498db 50%, #2980b9 75%, #1abc9c 100%)";
    case "kingdom-hearts":
      return "linear-gradient(45deg, #1e90ff 0%, #4169e1 25%, #0000cd 50%, #000080 75%, #00008b 100%)";
    case "fortnite":
      return "linear-gradient(45deg, #ffd700 0%, #ffa500 25%, #ff8c00 50%, #ff4500 75%, #ff0000 100%)";
    case "nord":
      return "linear-gradient(45deg, #2e3440 0%, #3b4252 25%, #434c5e 50%, #4c566a 75%, #5e81ac 100%)";
    case "dracula":
      return "linear-gradient(45deg, #ff79c6 0%, #bd93f9 25%, #6272a4 50%, #44475a 75%, #282a36 100%)";
    case "solarized":
      return "linear-gradient(45deg, #fdf6e3 0%, #eee8d5 25%, #93a1a1 50%, #586e75 75%, #073642 100%)";
    default: // light theme
      return "linear-gradient(45deg, #ffffff 0%, #f0f0f0 25%, #e0e0e0 50%, #d0d0d0 75%, #c0c0c0 100%)";
  }
};

// Memoized AudioPlayer component
export const AudioPlayer = memo(function AudioPlayer({
  onPlayStateChange,
  compact = false,
}: AudioPlayerProps) {
  const { theme } = useTheme();
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(50);
  const [customTracks, setCustomTracks] = useState<Track[]>(loadCustomTracks);
  const tracks = [...BUILT_IN_TRACKS, ...customTracks];
  const tracksRef = useRef(tracks);
  tracksRef.current = tracks;
  const [currentVideoId, setCurrentVideoId] = useState(
    () => tracks[Math.floor(Math.random() * tracks.length)].id
  );
  const [autoplay, setAutoplay] = useState(false);
  const currentSongName = tracks.find((t) => t.id === currentVideoId)?.title ?? "Unknown Song";
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const failures = useRef(0);
  const playing = useRef(false);
  playing.current = isPlaying;
  const [unavailable, setUnavailable] = useState(false);

  // Function to send commands to YouTube iframe
  const sendCommand = useCallback((command: string, value?: number) => {
    if (iframeRef.current && iframeRef.current.contentWindow) {
      const message = {
        event: "command",
        func: command,
        args: value !== undefined ? [value] : [],
      };
      iframeRef.current.contentWindow.postMessage(JSON.stringify(message), "*");
    }
  }, []);

  // Handle volume changes
  const handleVolumeChange = useCallback(
    (newVolume: number[]) => {
      const volumeValue = newVolume[0];
      setVolume(volumeValue);
      sendCommand("setVolume", volumeValue);
    },
    [sendCommand]
  );

  // Set initial volume when iframe loads
  useEffect(() => {
    const iframe = iframeRef.current;
    const handleIframeLoad = () => {
      iframe?.contentWindow?.postMessage(
        JSON.stringify({ event: "listening", id: "algo-trainer-music", channel: "widget" }),
        "*"
      );
      sendCommand("setVolume", volume);
    };

    if (iframe) {
      iframe.addEventListener("load", handleIframeLoad);
    }

    return () => {
      if (iframe) {
        iframe.removeEventListener("load", handleIframeLoad);
      }
    };
  }, [sendCommand, volume]);

  // Notify parent when play state changes
  useEffect(() => {
    if (onPlayStateChange) onPlayStateChange(isPlaying);
  }, [isPlaying, onPlayStateChange]);

  const togglePlay = () => {
    console.log("Play button clicked, current state:", isPlaying);
    if (iframeRef.current) {
      try {
        if (isPlaying) {
          // Pause by sending pause command
          sendCommand("pauseVideo");
          setIsPlaying(false);
          setAutoplay(false);
        } else {
          failures.current = 0;
          setUnavailable(false);
          sendCommand("playVideo");
          setIsPlaying(true);
        }
      } catch (error) {
        console.error("Error toggling play state:", error);
        setIsPlaying(false);
      }
    }
  };

  const skipSong = useCallback(() => {
    setCurrentVideoId((id) => {
      const list = tracksRef.current;
      const index = Math.max(
        list.findIndex((t) => t.id === id),
        0
      );
      return list[nextSongIndex(index, list.length)].id;
    });
  }, []);

  const playNextVideo = useCallback(() => {
    setUnavailable(false);
    skipSong();
    setAutoplay(true);
    setIsPlaying(true);
  }, [skipSong]);

  const playTrack = (id: string) => {
    failures.current = 0;
    setUnavailable(false);
    setCurrentVideoId(id);
    setAutoplay(true);
    setIsPlaying(true);
  };

  const addTrack = (link: string, name: string) => {
    const result = addCustomTrack(link, name);
    if ("error" in result) return result.error;
    setCustomTracks(loadCustomTracks());
    return undefined;
  };

  const removeTrack = (id: string) => {
    removeCustomTrack(id);
    setCustomTracks(loadCustomTracks());
    if (id === currentVideoId) {
      if (!isPlaying) setAutoplay(false);
      skipSong();
    }
  };

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== YOUTUBE_ORIGIN) return;
      const kind = playerEvent(event.data);
      if (!kind) return;
      if (!playing.current) {
        if (kind === "error") {
          setAutoplay(false);
          skipSong();
        }
        return;
      }
      failures.current = kind === "error" ? failures.current + 1 : 0;
      if (failures.current >= tracksRef.current.length) {
        sendCommand("pauseVideo");
        setIsPlaying(false);
        setAutoplay(false);
        setUnavailable(true);
        return;
      }
      playNextVideo();
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [playNextVideo, sendCommand, skipSong]);

  return (
    <AudioPlayerErrorBoundary>
      <div
        className={cn("relative", !compact && "p-[2px] rounded-2xl shadow-2xl")}
        style={
          compact
            ? undefined
            : {
                background:
                  theme === "snes"
                    ? "rgb(212, 212, 212)"
                    : theme === "light" || theme === "solarized"
                      ? "linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(56,189,248,0.08) 100%)"
                      : "linear-gradient(135deg, var(--background) 0%, rgba(56,189,248,0.08) 100%)",
              }
        }
      >
        {!compact && (
          <div
            className="absolute inset-0 rounded-2xl p-[2px]"
            style={{
              background: getThemeGradient(theme),
              WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
              WebkitMaskComposite: "xor",
              maskComposite: "exclude",
            }}
          />
        )}
        <div
          className={cn(
            "mx-auto flex items-center w-full",
            compact
              ? "flex-row gap-3"
              : "bg-white/90 dark:bg-background rounded-2xl shadow-xl flex-col p-4 max-w-xs"
          )}
          style={
            compact
              ? undefined
              : {
                  background:
                    theme === "snes"
                      ? "rgb(212, 212, 212)"
                      : theme === "light" || theme === "solarized"
                        ? "linear-gradient(135deg, rgba(255,255,255,0.95) 60%, rgba(56,189,248,0.08) 100%)"
                        : "linear-gradient(135deg, var(--background) 60%, rgba(56,189,248,0.08) 100%)",
                }
          }
        >
          <div className={cn("text-[10px] text-secondary font-medium mb-0.5", compact && "hidden")}>
            Background Music
          </div>
          <div
            className={cn("flex flex-row justify-center", compact ? "gap-2" : "gap-4 mb-1 mt-2")}
          >
            <div className="relative flex flex-col items-center">
              <Button
                onClick={togglePlay}
                variant="ghost"
                size="sm"
                className={cn(
                  "h-8 w-8 min-w-[32px] min-h-[32px] p-0 rounded-md flex-shrink-0 transition-transform duration-200 group border",
                  theme === "light" || theme === "solarized"
                    ? "bg-white border-accent text-accent shadow hover:bg-accent/10"
                    : "bg-secondary text-main hover:bg-accent2 hover:scale-105 active:scale-95 focus:ring-2 focus:ring-accent2/50 border-none"
                )}
                title={isPlaying ? "Pause" : "Play"}
                aria-label={isPlaying ? "Pause background music" : "Play background music"}
              >
                <span className="transition-transform duration-200 ease-in-out transform group-hover:scale-110">
                  {isPlaying ? (
                    <Pause size={16} className="transition-all duration-200" />
                  ) : (
                    <Play size={16} className="transition-all duration-200" />
                  )}
                </span>
              </Button>
              {isPlaying && !compact && (
                <span className="mt-1 flex items-center gap-1 text-accent2 text-[10px] font-normal bg-[rgba(40,42,54,0.95)] px-1 py-0.5 rounded-full shadow-md pointer-events-none whitespace-nowrap border border-secondary/20">
                  <span className="text-[12px] leading-none text-accent">•</span>
                  Playing
                </span>
              )}
            </div>
            <div className="relative flex flex-col items-center">
              <Button
                onClick={playNextVideo}
                variant="ghost"
                size="sm"
                className={cn(
                  "h-8 w-8 min-w-[32px] min-h-[32px] p-0 rounded-md flex-shrink-0 transition-transform duration-200 border",
                  theme === "light" || theme === "solarized"
                    ? "bg-white border-accent text-accent shadow hover:bg-accent/10"
                    : "bg-secondary text-main hover:bg-accent2 hover:scale-105 active:scale-95 focus:ring-2 focus:ring-accent2/50 border-none"
                )}
                title="Skip to next song"
                aria-label="Skip to next song"
              >
                <SkipForward size={16} />
              </Button>
            </div>
            <PlaylistDialog
              builtIn={BUILT_IN_TRACKS}
              custom={customTracks}
              currentId={currentVideoId}
              onAdd={addTrack}
              onPlay={playTrack}
              onRemove={removeTrack}
            />
          </div>
          <div className={cn("flex flex-row gap-4 justify-center mb-4", compact && "hidden")}>
            <span className="text-xs text-secondary text-center w-12">Play</span>
            <span className="text-xs text-secondary text-center w-12">Skip</span>
          </div>
          {/* Volume and song info below */}
          <div className={cn("flex items-center gap-2", compact ? "flex-row" : "flex-col w-full")}>
            <div className={cn("flex items-center gap-1 justify-center", !compact && "w-full")}>
              <Volume2 size={12} className="text-accent flex-shrink-0" />
              <Slider.Root
                className="relative flex items-center select-none touch-none w-[80px] h-4 flex-shrink-0"
                value={[volume]}
                onValueChange={handleVolumeChange}
                max={100}
                step={1}
                aria-label="Volume"
              >
                <Slider.Track className="bg-secondary/70 relative grow rounded-full h-[3px]">
                  <Slider.Range className="absolute bg-accent rounded-full h-full" />
                </Slider.Track>
                <Slider.Thumb className="block w-3 h-3 bg-accent rounded-full hover:bg-accent2 focus:outline-none shadow-md ring-2 ring-accent/50 transition-all duration-200 hover:scale-110 active:scale-95" />
              </Slider.Root>
            </div>
            <div
              className={cn(
                "truncate text-center",
                compact
                  ? "w-40 text-left text-xs text-muted-foreground"
                  : "w-full text-[10px] text-secondary"
              )}
            >
              <span
                tabIndex={0}
                className="focus:outline-none focus:ring-2 focus:ring-accent2/50 px-1 py-0.5 rounded-md inline-block truncate w-full"
                title={currentSongName}
              >
                {unavailable ? "Music is unavailable right now." : currentSongName}
              </span>
            </div>
          </div>
          <iframe
            ref={iframeRef}
            src={createYouTubeEmbedURL(currentVideoId, autoplay)}
            width="1"
            height="1"
            style={{
              position: "absolute",
              left: -9999,
              top: "auto",
              opacity: 0,
              pointerEvents: "none",
            }}
            title="YouTube music player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>
    </AudioPlayerErrorBoundary>
  );
});
