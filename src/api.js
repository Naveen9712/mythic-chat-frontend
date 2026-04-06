const BASE = "/api";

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
