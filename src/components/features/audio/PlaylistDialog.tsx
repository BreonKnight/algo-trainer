import { ListMusic, Play, Trash2 } from "lucide-react";
import { useCallback, useState } from "react";

import type { Track } from "@/components/features/audio/playlist";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface PlaylistDialogProps {
  builtIn: Track[];
  custom: Track[];
  currentId: string;
  onAdd: (link: string, name: string) => string | undefined;
  onPlay: (id: string) => void;
  onRemove: (id: string) => void;
}

export function PlaylistDialog({
  builtIn,
  custom,
  currentId,
  onAdd,
  onPlay,
  onRemove,
}: PlaylistDialogProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [link, setLink] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const customIds = new Set(custom.map((t) => t.id));
  const needle = query.trim().toLowerCase();
  const songs = [...custom, ...builtIn].filter((t) => t.title.toLowerCase().includes(needle));

  const currentRow = useCallback((row: HTMLLIElement | null) => {
    row?.scrollIntoView?.({ block: "nearest" });
  }, []);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    const problem = onAdd(link, name);
    if (problem) {
      setError(problem);
      return;
    }
    setError("");
    setLink("");
    setName("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 w-8 min-w-[32px] p-0 rounded-md flex-shrink-0 border border-border"
          aria-label="Playlist"
          title="Playlist"
        >
          <ListMusic size={16} />
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] grid-cols-[minmax(0,1fr)] overflow-y-auto rounded-lg border-border bg-card p-5 text-foreground sm:p-6">
        <DialogHeader className="text-left">
          <DialogTitle>Playlist</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Pick a song to play it now. Songs you add are saved in this browser and included when
            you export your progress.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2">
          <Label htmlFor="song-filter" className="sr-only">
            Find a song
          </Label>
          <Input
            id="song-filter"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a song"
            autoComplete="off"
          />
          {songs.length === 0 ? (
            <p className="px-1 py-2 text-sm text-muted-foreground">No songs match.</p>
          ) : (
            <ul
              aria-label="Songs"
              className="max-h-72 divide-y divide-border overflow-y-auto rounded-lg border border-border"
            >
              {songs.map((track) => {
                const current = track.id === currentId;
                const mine = customIds.has(track.id);
                return (
                  <li
                    key={track.id}
                    ref={current ? currentRow : undefined}
                    aria-label={track.title}
                    aria-current={current ? "true" : undefined}
                    className={cn(
                      "flex min-w-0 items-center gap-1 pr-1 text-sm",
                      current && "bg-primary/15"
                    )}
                  >
                    <button
                      type="button"
                      onClick={() => onPlay(track.id)}
                      aria-label={`Play ${track.title}`}
                      className="flex min-w-0 flex-1 items-center gap-2 px-3 py-2 text-left hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
                    >
                      <Play
                        size={14}
                        className={cn(
                          "shrink-0",
                          current ? "text-primary" : "text-muted-foreground"
                        )}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate" title={track.title}>
                          {track.title}
                        </span>
                        {(current || mine) && (
                          <span className="block text-xs text-muted-foreground">
                            {[current && "Now playing", mine && "Added by you"]
                              .filter(Boolean)
                              .join(" · ")}
                          </span>
                        )}
                      </span>
                    </button>
                    {mine && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-8 w-8 shrink-0 p-0 hover:text-destructive"
                        aria-label={`Remove ${track.title}`}
                        onClick={() => onRemove(track.id)}
                      >
                        <Trash2 size={14} />
                      </Button>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <form onSubmit={submit} className="space-y-3 border-t border-border pt-4">
          <h3 className="text-sm font-semibold">Add a song</h3>
          <div className="space-y-1">
            <Label htmlFor="track-link">YouTube link</Label>
            <Input
              id="track-link"
              value={link}
              onChange={(e) => setLink(e.target.value)}
              placeholder="https://www.youtube.com/watch?v=..."
              autoComplete="off"
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="track-name">Name</Label>
            <Input
              id="track-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Artist - Song"
              autoComplete="off"
            />
          </div>
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <Button type="submit" size="sm">
            Add track
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
