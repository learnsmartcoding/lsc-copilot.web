export function getOrCreateAnonUserId(): string {
  const key = 'lsc_copilot_user_id';
  let id = localStorage.getItem(key);
  if (id && id.length > 5) return id;

  id = crypto.randomUUID();
  localStorage.setItem(key, id);
  return id;
}
