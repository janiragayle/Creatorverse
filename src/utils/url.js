export function toSafeUrl(value) {
    if (!value || typeof value !== 'string') return null;       // optional
    const trimmed = value.trim();
    if (!trimmed) return null;                                  // optional
    const withProto = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    try { return new URL(withProto).href; } catch { return null; }
  }
  
  
  export function hostnameFrom(value) {
    const href = toSafeUrl(value);
    if (!href) return null;
    try {
      return new URL(href).hostname;
    } catch {
      return null;
    }
  }
  