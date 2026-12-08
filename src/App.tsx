import { useState } from "react";

const moods = [
  {
    word: "Calm",
    note: "Quiet mind, steady heart.",
    color: "#DCE9E2",
    accent: "#1F4A3B",
  },
  {
    word: "Bright",
    note: "Open to all that is possible.",
    color: "#F7E5A6",
    accent: "#684F00",
  },
  {
    word: "Bold",
    note: "Ready to take up space.",
    color: "#F2A68F",
    accent: "#642716",
  },
  {
    word: "Dreamy",
    note: "Letting the edges soften.",
    color: "#CFC7E8",
    accent: "#403268",
  },
  {
    word: "Alive",
    note: "Here for every vivid moment.",
    color: "#B8DDF0",
    accent: "#16495F",
  },
] as const;

export default function App() {
  const [moodIndex, setMoodIndex] = useState(0);
  const mood = moods[moodIndex];

  const nextMood = () => {
    setMoodIndex((current) => (current + 1) % moods.length);
  };

  return (
    <main
      className="mood-page"
      style={
        {
          "--mood-color": mood.color,
          "--mood-accent": mood.accent,
        } as React.CSSProperties
      }
    >
      <section className="mood-card" aria-live="polite">
        <div className="card-topline">
          <span>Current mood</span>
          <span>
            {String(moodIndex + 1).padStart(2, "0")} /{" "}
            {String(moods.length).padStart(2, "0")}
          </span>
        </div>

        <div className="mood-content">
          <p className="mood-note">{mood.note}</p>
          <h1 key={mood.word} className="mood-word">
            {mood.word}
          </h1>
        </div>

        <button className="mood-button" type="button" onClick={nextMood}>
          <span>Change the mood</span>
          <span className="button-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </section>

      <p className="page-note">A small shift can change everything.</p>
    </main>
  );
}
