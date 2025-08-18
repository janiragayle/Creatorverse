import { apiFetch } from './api';

function asInt(id) {
  const n = Number(id);
  return Number.isFinite(n) ? n : null;
}

export async function listCreators() {
    return apiFetch('/creators?select=*&order=created_at.desc');
  }

export async function getCreator(id) {
  const n = asInt(id);
  if (n == null) return null; // don't hit the server with undefined
  const rows = await apiFetch(`/creators?id=eq.${n}&select=*`);
  return rows?.[0] ?? null;
}

export async function updateCreator(id, values) {
  const n = asInt(id);
  if (n == null) throw new Error('updateCreator: id is required');
  const rows = await apiFetch(`/creators?id=eq.${n}`, {
    method: 'PATCH',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify(values),
  });
  return rows?.[0];
}

export async function deleteCreator(id) {
  const n = asInt(id);
  if (n == null) throw new Error('deleteCreator: id is required');
  await apiFetch(`/creators?id=eq.${n}`, { method: 'DELETE' });
  return true;
}

export async function createCreator(values) {
  const rows = await apiFetch('/creators', {
    method: 'POST',
    headers: { Prefer: 'return=representation' },
    body: JSON.stringify(values),
  });
  return rows?.[0];
}
