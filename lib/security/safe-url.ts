const DEFAULT_ALLOWED_PROTOCOLS = new Set(["https:", "http:"]);
const CONTACT_ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:", "tel:"]);

export interface SafeUrlOptions {
  allowContactProtocols?: boolean;
  allowRelative?: boolean;
  requireHttps?: boolean;
  allowedHostnames?: ReadonlySet<string>;
}

/**
 * Memvalidasi URL agar bebas dari skema berbahaya (javascript:, data:, vbscript:, file:)
 * maupun open-redirect relatif protokol (//example.com).
 */
export function sanitizeUrl(
  rawUrl: string | null | undefined,
  options: SafeUrlOptions = {},
): string | null {
  if (!rawUrl) return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  const {
    allowContactProtocols = false,
    allowRelative = true,
    requireHttps = false,
    allowedHostnames,
  } = options;

  // Tolak karakter kontrol ASCII tersembunyi
  if (/[\u0000-\u001F\u007F]/.test(trimmed)) {
    return null;
  }

  // Izinkan path relatif internal (/berita, #konten) tetapi tolak //host-luar
  if (trimmed.startsWith("/") || trimmed.startsWith("#")) {
    if (!allowRelative || trimmed.startsWith("//") || trimmed.startsWith("/\\")) {
      return null;
    }
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    const protocol = parsed.protocol.toLowerCase();
    const allowed = allowContactProtocols
      ? CONTACT_ALLOWED_PROTOCOLS
      : DEFAULT_ALLOWED_PROTOCOLS;

    if (!allowed.has(protocol)) {
      return null;
    }

    if (requireHttps && protocol !== "https:") {
      return null;
    }

    if (
      allowedHostnames &&
      (protocol === "https:" || protocol === "http:") &&
      !allowedHostnames.has(parsed.hostname.toLowerCase())
    ) {
      return null;
    }

    return parsed.toString();
  } catch {
    return null;
  }
}
