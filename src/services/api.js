// src/services/api.js
const BASE_URL = import.meta.env.VITE_SUPABASE_URL + '/rest/v1';
const API_KEY  = import.meta.env.VITE_SUPABASE_ANON_KEY;

export async function apiFetch(path, options = {}) {
  const res = await fetch(BASE_URL + path, {
    ...options,
    headers: {
      apikey: API_KEY,
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...options.headers,
    },
  });

  if (!res.ok) {
    const msg = await res.text().catch(() => '');
    throw new Error(msg || `Request failed (${res.status})`);
  }

  // ✅ Handle empty responses (DELETE often returns 204 No Content)
  if (res.status === 204) return null;
  const text = await res.text();
  if (!text) return null;

  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
