import React, { useState, useRef, useEffect } from "react";
import ReactMarkdown from "react-markdown";
import { sendMessage, resetChat } from "../api.js";

export default function ChatWindow({ character, sessionId, onSessionId, onBack }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  async function handleSend(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    setInput("");
    setMessages((prev) => [...prev, { role: "user", text }]);
    setLoading(true);

    try {
      const data = await sendMessage(character.id, text, sessionId);
      if (data.error) {
        setMessages((prev) => [...prev, { role: "error", text: data.error }]);
      } else {
        if (data.sessionId) onSessionId(data.sessionId);
        setMessages((prev) => [
          ...prev,
          { role: "character", text: data.reply, sources: data.sources }
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { role: "error", text: "Something went wrong. Please try again." }
      ]);
    } finally {
      setLoading(false);
    }
  }

  async function handleReset() {
    if (sessionId) await resetChat(sessionId);
    setMessages([]);
    onSessionId(null);
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <button className="back-btn" onClick={onBack} aria-label="Go back">
          ← Back
        </button>
        <div className="chat-header-info">
          <h2>{character.name}</h2>
          <span className="chat-header-title">{character.title}</span>
        </div>
        <button className="reset-btn" onClick={handleReset} aria-label="Reset conversation">
          New Chat
        </button>
      </div>

      <div className="chat-messages" role="log" aria-live="polite">
        {messages.length === 0 && (
          <div className="chat-welcome">
            <p>
              You are now speaking with <strong>{character.name}</strong>.
            </p>
            <p>Ask about their life, the great war, dharma, or seek their counsel.</p>
          </div>
        )}

        {messages.map((msg, i) => (
          <div key={i} className={`chat-bubble ${msg.role}`}>
            {msg.role === "character" && (
              <span className="bubble-name">{character.name}</span>
            )}
            <div className="bubble-text">
              <ReactMarkdown>{msg.text}</ReactMarkdown>
            </div>
            {msg.sources && (
              <div className="bubble-sources">
                Sources: {msg.sources.join(", ")}
              </div>
            )}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble character loading-bubble">
            <span className="bubble-name">{character.name}</span>
            <div className="typing-indicator">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <form className="chat-input-form" onSubmit={handleSend}>
        <input
          type="text"
          className="chat-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={`Ask ${character.name} something...`}
          disabled={loading}
          aria-label="Type your message"
        />
        <button type="submit" className="send-btn" disabled={loading || !input.trim()}>
          Send
        </button>
      </form>
    </div>
  );
}
