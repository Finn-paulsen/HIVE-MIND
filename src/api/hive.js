const BASE_URL = '/api'; // ggf. anpassen
const TIMEOUT_MS = 10000;

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS),
    ...options,
  });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }
  return res.json();
}

// Beispiel: Standorte abrufen
export async function fetchLocations() {
  return request('/locations');
}

// Beispiel: Standort steuern
export async function controlLocation(id, action) {
  return request(`/locations/${id}/control`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ action }),
  });
}
