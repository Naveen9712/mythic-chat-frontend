const DEFAULT_RENDER_BACKEND = "https://mythic-chat-backend.onrender.com";

function normalizeBase(base) {
  if (!base) return "";
  return base.endsWith("/") ? base.slice(0, -1) : base;
}

// Dev: use Vite proxy (/api -> localhost:3001)
// Prod: set VITE_API_BASE=https://mythic-chat-backend.onrender.com
const API_BASE =
  normalizeBase(import.meta.env.VITE_API_BASE) ||
  (import.meta.env.DEV ? "" : DEFAULT_RENDER_BACKEND);

const BASE = `${API_BASE}/api`;

export async function fetchCharacters() {
  const res = await fetch(`${BASE}/characters`);
  return res.json();
}

export async function sendMessage(characterId, message, sessionId) {
  const res = await fetch(`${BASE}/chat`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ characterId, message, sessionId })
  });
  return res.json();
}

export async function resetChat(sessionId) {
  await fetch(`${BASE}/chat/reset`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId })
  });
}
