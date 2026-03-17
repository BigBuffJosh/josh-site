import { useState } from "react";
import "./App.css";

export default function App() {
  const [tab, setTab] = useState("music");

  return (
    <div className="app">
      <header className="header">
        <h1>Josh Site</h1>
        <p>Simple music, connections, and cryptic puzzles</p>
      </header>

      <nav className="tabs">
        <button onClick={() => setTab("music")}>Music</button>
        <button onClick={() => setTab("connections")}>Connections</button>
        <button onClick={() => setTab("cryptics")}>Minute Cryptics</button>
      </nav>

      <main className="main">
        {tab === "music" && (
          <section className="panel-grid">
            <div className="panel">
              <h2>Add Song</h2>
              <input placeholder="Song title" />
              <input placeholder="Artist" />
              <input placeholder="Audio URL" />
              <button>Add Song</button>
            </div>

            <div className="panel">
              <h2>Song Queue</h2>
              <p>Your songs will show here.</p>
            </div>
          </section>
        )}

        {tab === "connections" && (
          <section className="panel-grid">
            <div className="panel">
              <h2>Add Connection</h2>
              <input placeholder="Left item" />
              <input placeholder="Right item" />
              <input placeholder="Category" />
              <button>Save Connection</button>
            </div>

            <div className="panel">
              <h2>Saved Connections</h2>
              <p>Your connection entries will show here.</p>
            </div>
          </section>
        )}

        {tab === "cryptics" && (
          <section className="panel-grid">
            <div className="panel">
              <h2>Add Puzzle</h2>
              <textarea placeholder="Clue" />
              <input placeholder="Answer" />
              <textarea placeholder="Notes" />
              <button>Save Puzzle</button>
            </div>

            <div className="panel">
              <h2>Saved Puzzles</h2>
              <p>Your custom minute cryptics will show here.</p>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}