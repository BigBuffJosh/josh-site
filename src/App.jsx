import React, { useEffect, useMemo, useState } from "react";
import { Music, Link2, Puzzle, Plus, Trash2, Play, Pause, SkipForward, Save } from "lucide-react";

const demoSongs = [
  { id: 1, title: "Velvet Hall", artist: "Nocturne Static", url: "https://example.com/audio1.mp3", duration: "2:41" },
  { id: 2, title: "Glass Theater", artist: "Paper Choir", url: "https://example.com/audio2.mp3", duration: "3:12" },
  { id: 3, title: "Ash Elevator", artist: "Saint Rue", url: "https://example.com/audio3.mp3", duration: "1:58" },
];

const demoConnections = [
  { id: 1, left: "Mime", right: "Mask", type: "symbolic" },
  { id: 2, left: "Choir", right: "Ritual", type: "theme" },
  { id: 3, left: "Elevator", right: "Basement", type: "location" },
];

const demoPuzzles = [
  {
    id: 1,
    clue: "Return line seen at sea (7)",
    answer: "HORIZON",
    notes: "Example custom cryptic entry.",
  },
  {
    id: 2,
    clue: "Dash in a sentence (6)",
    answer: "HYPHEN",
    notes: "Keep notes private for your own solving logic.",
  },
];

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium transition ${
        active ? "bg-black text-white" : "bg-white text-black border border-zinc-200"
      }`}
    >
      <Icon className="h-4 w-4" />
      {label}
    </button>
  );
}

function SectionCard({ title, subtitle, children, right }) {
  return (
    <div className="rounded-3xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex items-start justify-between gap-4 border-b border-zinc-100 px-5 py-4">
        <div>
          <h2 className="text-lg font-semibold text-zinc-900">{title}</h2>
          {subtitle && <p className="mt-1 text-sm text-zinc-500">{subtitle}</p>}
        </div>
        {right}
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

export default function LightweightMusicPuzzleSite() {
  const [tab, setTab] = useState("music");
  const [songs, setSongs] = useState(() => load("mini_songs", demoSongs));
  const [queue, setQueue] = useState(() => load("mini_queue", [demoSongs[0], demoSongs[1]]));
  const [connections, setConnections] = useState(() => load("mini_connections", demoConnections));
  const [puzzles, setPuzzles] = useState(() => load("mini_puzzles", demoPuzzles));
  const [nowPlaying, setNowPlaying] = useState(() => load("mini_now_playing", demoSongs[0]));
  const [isPlaying, setIsPlaying] = useState(false);

  const [songForm, setSongForm] = useState({ title: "", artist: "", url: "", duration: "" });
  const [connectionForm, setConnectionForm] = useState({ left: "", right: "", type: "" });
  const [puzzleForm, setPuzzleForm] = useState({ clue: "", answer: "", notes: "" });
  const [search, setSearch] = useState("");

  useEffect(() => localStorage.setItem("mini_songs", JSON.stringify(songs)), [songs]);
  useEffect(() => localStorage.setItem("mini_queue", JSON.stringify(queue)), [queue]);
  useEffect(() => localStorage.setItem("mini_connections", JSON.stringify(connections)), [connections]);
  useEffect(() => localStorage.setItem("mini_puzzles", JSON.stringify(puzzles)), [puzzles]);
  useEffect(() => localStorage.setItem("mini_now_playing", JSON.stringify(nowPlaying)), [nowPlaying]);

  const filteredSongs = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return songs;
    return songs.filter(
      (s) => s.title.toLowerCase().includes(q) || s.artist.toLowerCase().includes(q)
    );
  }, [songs, search]);

  function addSong(e) {
    e.preventDefault();
    if (!songForm.title.trim()) return;
    const newSong = { id: Date.now(), ...songForm };
    setSongs((prev) => [newSong, ...prev]);
    setSongForm({ title: "", artist: "", url: "", duration: "" });
  }

  function addToQueue(song) {
    setQueue((prev) => [...prev, song]);
  }

  function playSong(song) {
    setNowPlaying(song);
    setIsPlaying(true);
  }

  function skipQueue() {
    if (!queue.length) return;
    const [next, ...rest] = queue;
    setNowPlaying(next);
    setQueue(rest);
    setIsPlaying(true);
  }

  function removeSong(id) {
    setSongs((prev) => prev.filter((s) => s.id !== id));
    setQueue((prev) => prev.filter((s) => s.id !== id));
    if (nowPlaying?.id === id) {
      setNowPlaying(null);
      setIsPlaying(false);
    }
  }

  function removeQueued(index) {
    setQueue((prev) => prev.filter((_, i) => i !== index));
  }

  function addConnection(e) {
    e.preventDefault();
    if (!connectionForm.left.trim() || !connectionForm.right.trim()) return;
    setConnections((prev) => [{ id: Date.now(), ...connectionForm }, ...prev]);
    setConnectionForm({ left: "", right: "", type: "" });
  }

  function deleteConnection(id) {
    setConnections((prev) => prev.filter((c) => c.id !== id));
  }

  function addPuzzle(e) {
    e.preventDefault();
    if (!puzzleForm.clue.trim() || !puzzleForm.answer.trim()) return;
    setPuzzles((prev) => [{ id: Date.now(), ...puzzleForm }, ...prev]);
    setPuzzleForm({ clue: "", answer: "", notes: "" });
  }

  function deletePuzzle(id) {
    setPuzzles((prev) => prev.filter((p) => p.id !== id));
  }

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Simple Audio + Connections + Minute Cryptics</h1>
            <p className="mt-2 max-w-2xl text-sm text-zinc-600">
              A lightweight single-page site with a basic queueable music library, a connections board,
              and a custom puzzle builder. Everything saves locally in the browser.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <TabButton active={tab === "music"} onClick={() => setTab("music")} icon={Music} label="Music" />
            <TabButton active={tab === "connections"} onClick={() => setTab("connections")} icon={Link2} label="Connections" />
            <TabButton active={tab === "cryptics"} onClick={() => setTab("cryptics")} icon={Puzzle} label="Minute Cryptics" />
          </div>
        </div>

        {tab === "music" && (
          <div className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
            <SectionCard
              title="Music library"
              subtitle="Add simple song entries and queue them. No artwork, just metadata."
              right={
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search title or artist"
                  className="w-52 rounded-xl border border-zinc-200 px-3 py-2 text-sm outline-none"
                />
              }
            >
              <form onSubmit={addSong} className="mb-5 grid gap-3 md:grid-cols-4">
                <input className="rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Song title" value={songForm.title} onChange={(e) => setSongForm({ ...songForm, title: e.target.value })} />
                <input className="rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Artist" value={songForm.artist} onChange={(e) => setSongForm({ ...songForm, artist: e.target.value })} />
                <input className="rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Audio URL / file path" value={songForm.url} onChange={(e) => setSongForm({ ...songForm, url: e.target.value })} />
                <div className="flex gap-2">
                  <input className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="2:34" value={songForm.duration} onChange={(e) => setSongForm({ ...songForm, duration: e.target.value })} />
                  <button className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white">
                    <Plus className="h-4 w-4" /> Add
                  </button>
                </div>
              </form>

              <div className="space-y-3">
                {filteredSongs.map((song) => (
                  <div key={song.id} className="flex flex-col gap-3 rounded-2xl border border-zinc-200 p-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <div className="font-medium">{song.title}</div>
                      <div className="text-sm text-zinc-500">{song.artist || "Unknown artist"}</div>
                      <div className="mt-1 text-xs text-zinc-400">{song.duration || "--:--"}</div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button onClick={() => playSong(song)} className="rounded-xl border border-zinc-200 px-3 py-2 text-sm">Play</button>
                      <button onClick={() => addToQueue(song)} className="rounded-xl border border-zinc-200 px-3 py-2 text-sm">Queue</button>
                      <button onClick={() => removeSong(song.id)} className="rounded-xl border border-red-200 px-3 py-2 text-sm text-red-600">Delete</button>
                    </div>
                  </div>
                ))}
              </div>
            </SectionCard>

            <div className="space-y-6">
              <SectionCard title="Now playing" subtitle="Simple mock player state for your own hosted tracks.">
                <div className="rounded-2xl bg-zinc-50 p-4">
                  <div className="text-xs uppercase tracking-wide text-zinc-500">Current</div>
                  <div className="mt-2 text-lg font-semibold">{nowPlaying?.title || "Nothing selected"}</div>
                  <div className="text-sm text-zinc-500">{nowPlaying?.artist || "Pick a song from your library"}</div>
                  <div className="mt-4 flex gap-2">
                    <button onClick={() => setIsPlaying((v) => !v)} className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white">
                      {isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {isPlaying ? "Pause" : "Play"}
                    </button>
                    <button onClick={skipQueue} className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2 text-sm">
                      <SkipForward className="h-4 w-4" /> Next
                    </button>
                  </div>
                  {nowPlaying?.url && (
                    <div className="mt-4 rounded-xl border border-dashed border-zinc-300 p-3 text-xs text-zinc-500 break-all">
                      Audio source: {nowPlaying.url}
                    </div>
                  )}
                </div>
              </SectionCard>

              <SectionCard title="Queue" subtitle="Upcoming songs in order.">
                <div className="space-y-3">
                  {queue.length === 0 && <div className="text-sm text-zinc-500">Queue is empty.</div>}
                  {queue.map((song, index) => (
                    <div key={`${song.id}-${index}`} className="flex items-center justify-between rounded-2xl border border-zinc-200 px-4 py-3">
                      <div>
                        <div className="font-medium">{index + 1}. {song.title}</div>
                        <div className="text-sm text-zinc-500">{song.artist || "Unknown artist"}</div>
                      </div>
                      <button onClick={() => removeQueued(index)} className="rounded-xl border border-zinc-200 px-3 py-2 text-sm">Remove</button>
                    </div>
                  ))}
                </div>
              </SectionCard>
            </div>
          </div>
        )}

        {tab === "connections" && (
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <SectionCard title="Create connection" subtitle="Add your own custom pairs or related concepts.">
              <form onSubmit={addConnection} className="space-y-3">
                <input className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Left item" value={connectionForm.left} onChange={(e) => setConnectionForm({ ...connectionForm, left: e.target.value })} />
                <input className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Right item" value={connectionForm.right} onChange={(e) => setConnectionForm({ ...connectionForm, right: e.target.value })} />
                <input className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Type / category" value={connectionForm.type} onChange={(e) => setConnectionForm({ ...connectionForm, type: e.target.value })} />
                <button className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white">
                  <Save className="h-4 w-4" /> Save connection
                </button>
              </form>
            </SectionCard>

            <SectionCard title="Connections board" subtitle="A simple list-based version you can later upgrade into groups or a puzzle game.">
              <div className="grid gap-3 sm:grid-cols-2">
                {connections.map((item) => (
                  <div key={item.id} className="rounded-2xl border border-zinc-200 p-4">
                    <div className="text-xs uppercase tracking-wide text-zinc-500">{item.type || "connection"}</div>
                    <div className="mt-2 text-base font-semibold">{item.left}</div>
                    <div className="my-2 text-zinc-400">↔</div>
                    <div className="text-base font-semibold">{item.right}</div>
                    <button onClick={() => deleteConnection(item.id)} className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm text-red-600">
                      <Trash2 className="h-4 w-4" /> Delete
                    </button>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        )}

        {tab === "cryptics" && (
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <SectionCard title="New minute cryptic" subtitle="Store your own clue, answer, and notes.">
              <form onSubmit={addPuzzle} className="space-y-3">
                <textarea className="min-h-[100px] w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Clue" value={puzzleForm.clue} onChange={(e) => setPuzzleForm({ ...puzzleForm, clue: e.target.value })} />
                <input className="w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Answer" value={puzzleForm.answer} onChange={(e) => setPuzzleForm({ ...puzzleForm, answer: e.target.value.toUpperCase() })} />
                <textarea className="min-h-[100px] w-full rounded-xl border border-zinc-200 px-3 py-2 text-sm" placeholder="Notes / wordplay breakdown" value={puzzleForm.notes} onChange={(e) => setPuzzleForm({ ...puzzleForm, notes: e.target.value })} />
                <button className="inline-flex items-center gap-2 rounded-xl bg-black px-4 py-2 text-sm font-medium text-white">
                  <Plus className="h-4 w-4" /> Add puzzle
                </button>
              </form>
            </SectionCard>

            <SectionCard title="Saved cryptics" subtitle="Use this as your own lightweight clue bank.">
              <div className="space-y-3">
                {puzzles.map((puzzle) => (
                  <div key={puzzle.id} className="rounded-2xl border border-zinc-200 p-4">
                    <div className="text-sm font-medium text-zinc-500">Clue</div>
                    <div className="mt-1 text-base">{puzzle.clue}</div>
                    <div className="mt-4 text-sm font-medium text-zinc-500">Answer</div>
                    <div className="mt-1 text-lg font-semibold tracking-wide">{puzzle.answer}</div>
                    {puzzle.notes && (
                      <>
                        <div className="mt-4 text-sm font-medium text-zinc-500">Notes</div>
                        <div className="mt-1 text-sm text-zinc-700">{puzzle.notes}</div>
                      </>
                    )}
                    <button onClick={() => deletePuzzle(puzzle.id)} className="mt-4 inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-sm text-red-600">
                      <Trash2 className="h-4 w-4" /> Delete
                    </button>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>
        )}
      </div>
    </div>
  );
}
