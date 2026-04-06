import React, { useState, useEffect } from "react";
import CharacterSelect from "./components/CharacterSelect.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import { fetchCharacters } from "./api.js";

export default function App() {
  const [characters, setCharacters] = useState([]);
  const [selected, setSelected] = useState(null);
  const [sessionId, setSessionId] = useState(null);

  useEffect(() => {
    fetchCharacters().then(setCharacters).catch(console.error);
  }, []);

  function handleSelect(char) {
    setSelected(char);
    setSessionId(null);
  }

  function handleBack() {
    setSelected(null);
    setSessionId(null);
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Mythic Chat</h1>
        <p className="subtitle">Converse with the legends of the Mahabharata</p>
      </header>

      <main className="app-main">
        {!selected ? (
          <CharacterSelect characters={characters} onSelect={handleSelect} />
        ) : (
          <ChatWindow
            character={selected}
            sessionId={sessionId}
            onSessionId={setSessionId}
            onBack={handleBack}
          />
        )}
      </main>

      <footer className="app-footer">
        <p>
          This is a cultural learning platform. Responses are AI-generated and
          may not perfectly represent the original texts. Please refer to
          authentic scriptures for authoritative knowledge.
        </p>
      </footer>
    </div>
  );
}
