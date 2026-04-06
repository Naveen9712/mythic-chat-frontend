import React from "react";

const EMOJI_MAP = {
  krishna: "🙏",
  arjuna: "🏹",
  karna: "☀️",
  bhishma: "🛡️",
  draupadi: "🔥",
  duryodhana: "👑"
};

export default function CharacterSelect({ characters, onSelect }) {
  return (
    <div className="character-grid">
      {characters.map((char) => (
        <button
          key={char.id}
          className="character-card"
          onClick={() => onSelect(char)}
          aria-label={`Chat with ${char.name}`}
        >
          <span className="character-emoji">{EMOJI_MAP[char.id] || "📜"}</span>
          <h2 className="character-name">{char.name}</h2>
          <p className="character-title">{char.title}</p>
          <p className="character-desc">{char.description}</p>
          <p className="character-quote">"{char.sampleQuote}"</p>
        </button>
      ))}
    </div>
  );
}
